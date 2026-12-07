import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_COINGECKO_IDS = new Set([
  'bitcoin',
  'ethereum',
  'tether',
  'ripple',
  'binancecoin',
  'solana',
  'usd-coin',
  'dogecoin',
  'cardano',
  'tron',
  'avalanche-2',
  'chainlink',
  'the-open-network',
  'shiba-inu',
  'stellar',
  'sui',
  'polkadot',
  'hedera-hashgraph',
  'bitcoin-cash',
  'litecoin',
]);

interface CachedPricePoint {
  timestamp: number;
  priceGbp: number;
}

interface CacheEntry {
  fetchedAt: number;
  points: CachedPricePoint[];
}

const CACHE_TTL_MS = 30 * 60 * 1000;
const STALE_FALLBACK_MS = 24 * 60 * 60 * 1000;
const historyCache = new Map<string, CacheEntry>();
const inFlightRequests = new Map<string, Promise<CachedPricePoint[]>>();

// Simple per-IP sliding window limiter to protect CoinGecko's public free tier
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 25;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function getLatestCompletedDayEndUtc(): Date {
  const now = new Date();
  // Latest completed UTC day ends at 23:59:59 yesterday (UTC)
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1, 23, 59, 59));
}

function getEarliestAllowedDayStartUtc(): Date {
  const now = new Date();
  // Strictly within the past 365 days (from 365 days ago at 00:00:00 UTC)
  const earliest = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 365, 0, 0, 0));
  return earliest;
}

function parseIsoDateStrict(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [yearStr, monthStr, dayStr] = dateStr.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const date = new Date(Date.UTC(year, month - 1, day, 0, 0, 0));
  if (
    Number.isNaN(date.getTime()) ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

async function fetchCoinGeckoRange(coinId: string, fromUnix: number, toUnix: number): Promise<CachedPricePoint[]> {
  const url = `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(coinId)}/market_chart/range?vs_currency=gbp&from=${fromUnix}&to=${toUnix}`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'Crypto-Basics-UK-Educational-App/1.0',
    },
  });

  if (response.status === 429) {
    const err = new Error('CoinGecko public rate limit reached. Please wait a moment and try again.');
    (err as Error & { status?: number }).status = 429;
    throw err;
  }

  if (!response.ok) {
    const err = new Error(`CoinGecko returned status ${response.status}.`);
    (err as Error & { status?: number }).status = response.status;
    throw err;
  }

  const payload = (await response.json()) as { prices?: [number, number][] };
  if (!Array.isArray(payload.prices)) {
    throw new Error('Unexpected response format from CoinGecko.');
  }

  // Downsample to at most 180 points for crisp chart rendering while preserving true min/max endpoints
  const rawPoints: CachedPricePoint[] = payload.prices
    .filter((pair) => Array.isArray(pair) && typeof pair[0] === 'number' && typeof pair[1] === 'number')
    .map(([timestamp, priceGbp]) => ({ timestamp, priceGbp }));

  if (rawPoints.length <= 180) {
    return rawPoints;
  }

  const step = Math.ceil(rawPoints.length / 180);
  const sampled: CachedPricePoint[] = [];
  for (let i = 0; i < rawPoints.length; i += step) {
    sampled.push(rawPoints[i]);
  }
  const lastPoint = rawPoints[rawPoints.length - 1];
  if (sampled[sampled.length - 1]?.timestamp !== lastPoint.timestamp) {
    sampled.push(lastPoint);
  }
  return sampled;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);

  app.get('/api/crypto/bounds', (_req, res) => {
    const minDate = getEarliestAllowedDayStartUtc().toISOString().slice(0, 10);
    const maxDate = getLatestCompletedDayEndUtc().toISOString().slice(0, 10);
    res.json({ minDate, maxDate });
  });

  app.get('/api/crypto/history', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many requests in a short time. Please pause for a few seconds before loading another chart.',
      });
      return;
    }

    const coinId = typeof req.query.coinId === 'string' ? req.query.coinId.trim() : '';
    const startStr = typeof req.query.start === 'string' ? req.query.start.trim() : '';
    const endStr = typeof req.query.end === 'string' ? req.query.end.trim() : '';

    if (!ALLOWED_COINGECKO_IDS.has(coinId)) {
      res.status(400).json({ error: 'Selected cryptocurrency is not in the learning guide list.' });
      return;
    }

    const startDate = parseIsoDateStrict(startStr);
    const endDate = parseIsoDateStrict(endStr);
    if (!startDate || !endDate) {
      res.status(400).json({ error: 'Please provide valid start and end dates.' });
      return;
    }

    const minAllowed = getEarliestAllowedDayStartUtc();
    const maxAllowed = getLatestCompletedDayEndUtc();
    const endOfDay = new Date(Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate(), 23, 59, 59));

    if (startDate.getTime() < minAllowed.getTime() || endOfDay.getTime() > maxAllowed.getTime()) {
      res.status(400).json({
        error: 'Dates must fall within the past 365 days up to the latest completed day.',
      });
      return;
    }

    if (startDate.getTime() > endOfDay.getTime()) {
      res.status(400).json({ error: 'The start date must be earlier than or equal to the end date.' });
      return;
    }

    const fromUnix = Math.floor(startDate.getTime() / 1000);
    const toUnix = Math.floor(endOfDay.getTime() / 1000);
    const cacheKey = `${coinId}:${startStr}:${endStr}`;
    const cached = historyCache.get(cacheKey);
    const now = Date.now();

    if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
      res.json({
        coinId,
        currency: 'gbp',
        cached: true,
        points: cached.points,
      });
      return;
    }

    try {
      let pending = inFlightRequests.get(cacheKey);
      if (!pending) {
        pending = fetchCoinGeckoRange(coinId, fromUnix, toUnix);
        inFlightRequests.set(cacheKey, pending);
      }

      const points = await pending;
      inFlightRequests.delete(cacheKey);
      historyCache.set(cacheKey, { fetchedAt: Date.now(), points });

      res.json({
        coinId,
        currency: 'gbp',
        cached: false,
        points,
      });
    } catch (error) {
      inFlightRequests.delete(cacheKey);
      // Serve stale cache if available rather than failing completely during rate limits
      if (cached && now - cached.fetchedAt < STALE_FALLBACK_MS) {
        res.json({
          coinId,
          currency: 'gbp',
          cached: true,
          stale: true,
          points: cached.points,
        });
        return;
      }

      const status = (error as Error & { status?: number }).status === 429 ? 429 : 502;
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to load historical GBP data from CoinGecko right now.';
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Crypto Basics UK server running on http://localhost:${PORT}`);
  });
}

createServer();
