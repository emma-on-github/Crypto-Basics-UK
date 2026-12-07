export interface GlossaryTerm {
  term: string;
  category: 'Core Concepts' | 'Wallets & Security' | 'Market Terms' | 'UK & AI Safety';
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Blockchain',
    category: 'Core Concepts',
    definition:
      'A shared digital ledger that groups transactions into linked "blocks" stored across many computers, making past records tamper-evident.',
  },
  {
    term: 'Decentralisation',
    category: 'Core Concepts',
    definition:
      'Spreading control across a network of independent computers rather than relying on one central bank, company, or server.',
  },
  {
    term: 'Smart Contract',
    category: 'Core Concepts',
    definition:
      'A small piece of automated computer code stored on a blockchain that carries out an instruction automatically once pre-set rules are met.',
  },
  {
    term: 'Gas Fees',
    category: 'Core Concepts',
    definition:
      'Small transaction fees paid to network participants to process and record your transfer or app action on a blockchain.',
  },
  {
    term: 'Fiat',
    category: 'Market Terms',
    definition:
      'Traditional government-issued currency—such as Pounds Sterling (£), Euros (€), or US Dollars ($)—not backed by a physical commodity like gold.',
  },
  {
    term: 'Volatility',
    category: 'Market Terms',
    definition:
      'How quickly and unpredictably an asset’s price swings up and down over a short period of time.',
  },
  {
    term: 'Market Cap (Market Capitalisation)',
    category: 'Market Terms',
    definition:
      'The total combined value of all coins currently in circulation, calculated by multiplying the current price of one coin by its circulating supply.',
  },
  {
    term: 'Stablecoin',
    category: 'Market Terms',
    definition:
      'A cryptocurrency designed to track a steady value—usually $1 US Dollar—by holding reserves or automated collateral behind it.',
  },
  {
    term: 'Public Address',
    category: 'Wallets & Security',
    definition:
      'A shareable string of letters and numbers—similar to an email address or letterbox slot—that others use to send cryptocurrency to you.',
  },
  {
    term: 'Private Key',
    category: 'Wallets & Security',
    definition:
      'A secret digital code that proves ownership and authorises spending from your wallet; anyone who sees it can move your funds.',
  },
  {
    term: 'Seed Phrase (Recovery Phrase)',
    category: 'Wallets & Security',
    definition:
      'A human-readable backup list of 12 or 24 random words that generates your private keys if your device is lost or damaged.',
  },
  {
    term: 'Cold Storage',
    category: 'Wallets & Security',
    definition:
      'Keeping your private keys offline—such as on a dedicated hardware device or paper backup—to protect them from internet hackers.',
  },
  {
    term: 'Phishing',
    category: 'UK & AI Safety',
    definition:
      'Deceptive emails, texts, or fake websites designed to look like trusted brands in order to trick you into handing over passwords or recovery phrases.',
  },
  {
    term: 'Deepfake',
    category: 'UK & AI Safety',
    definition:
      'Audio or video generated or altered using artificial intelligence to imitate a real person’s face or voice—often used in fake celebrity ads.',
  },
  {
    term: 'FSCS',
    category: 'UK & AI Safety',
    definition:
      'The Financial Services Compensation Scheme, which protects eligible deposits in UK-authorised banks up to £85,000, but does not cover cryptoassets.',
  },
  {
    term: 'Quantum Encryption',
    category: 'UK & AI Safety',
    definition:
      'Next-generation security methods ("post-quantum cryptography") being designed by researchers so future quantum computers cannot break today’s digital locks.',
  },
];
