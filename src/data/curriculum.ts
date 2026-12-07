export interface ModuleMeta {
  id: number;
  slug: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  readTime: string;
  topics: string[];
}

export const MODULES: ModuleMeta[] = [
  {
    id: 1,
    slug: 'blockchain-basics',
    shortTitle: '1. Blockchain Basics',
    title: 'What is Cryptocurrency & Blockchain?',
    subtitle: 'How digital money works like a shared receipt book, with no single bank in charge.',
    readTime: '4 min',
    topics: [
      'Digital Money Explained',
      'Decentralisation Without a Bank',
      'Shared Receipt Book Demo',
      '3-Question Understanding Check',
    ],
  },
  {
    id: 2,
    slug: 'wallets-and-keys',
    shortTitle: '2. Wallets & Keys',
    title: 'Wallets, Keys & Staying Safe',
    subtitle: 'Your public letterbox, your private brass key, and simple habits to keep your access safe.',
    readTime: '4 min',
    topics: [
      'Letterbox & Brass Key Analogy',
      'Hot Wallets vs. Cold Storage',
      '12-Word Recovery Phrase Safety',
      'Safe or Risky Habit Practice',
    ],
  },
  {
    id: 3,
    slug: 'types-of-crypto',
    shortTitle: '3. Types & Sandbox',
    title: 'Exploring Types of Cryptocurrency & Price Sandbox',
    subtitle: 'Why different coins exist by purpose, plus a 12-month GBP (£) historical chart viewer.',
    readTime: '6 min',
    topics: [
      'Payment Coins & Stablecoins',
      'Smart Contract Platforms',
      '20 Coin One-Sentence Summaries',
      '12-Month GBP Price Sandbox',
    ],
  },
  {
    id: 4,
    slug: 'transfers-fees-hmrc',
    shortTitle: '4. Transfers, Fees & HMRC',
    title: 'Everyday Transfers, Fees & UK Record-Keeping',
    subtitle: 'How transfers and GBP network fees work, plus straightforward HMRC rules for UK residents.',
    readTime: '5 min',
    topics: [
      'Matching Networks Before Sending',
      'How GBP Network Fees Work',
      'Reading a Public Receipt',
      'HMRC Basics & Record-Keeping',
    ],
  },
  {
    id: 5,
    slug: 'volatility-market-data',
    shortTitle: '5. Prices & Market Cap',
    title: 'Understanding Volatility & Market Data',
    subtitle: 'Why prices swing, what market cap means versus coin price, and how to read charts calmly.',
    readTime: '4 min',
    topics: [
      'Why Crypto Prices Fluctuate',
      'Coin Price vs. Market Cap',
      'Reading Charts Responsibly',
      'Avoiding Hype & FOMO',
    ],
  },
  {
    id: 6,
    slug: 'risks-ai-uk-safety',
    shortTitle: '6. Risks, AI & Safety',
    title: 'Current Risks, Cybersecurity & The Future with AI',
    subtitle: 'Real-world UK risks, AI-driven scams, myth-busting facts, and official UK help.',
    readTime: '6 min',
    topics: [
      'Irreversible Transfers & No FSCS',
      'AI Deepfakes & Myth Fact-Checker',
      'Spot the AI Scam Mini-Game',
      'FCA, Action Fraud & NCSC Links',
    ],
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MODULE_1_QUIZ: QuizQuestion[] = [
  {
    id: 'm1-q1',
    question: 'What is a blockchain?',
    options: [
      'A physical metal coin kept inside a bank vault',
      'A shared digital receipt book copied across many computers so no single person can quietly alter past entries',
      'A UK government savings account backed by the Bank of England',
    ],
    correctIndex: 1,
    explanation:
      'A blockchain works like a shared, tamper-evident digital ledger. Because thousands of computers hold matching copies, changing an old entry without anyone noticing is practically impossible.',
  },
  {
    id: 'm1-q2',
    question: 'What does "decentralised" mean for cryptocurrency?',
    options: [
      'No single bank, company, or individual controls the whole network',
      'It can only be spent in central London',
      'Your password is automatically backed up by customer service',
    ],
    correctIndex: 0,
    explanation:
      'Decentralised means responsibility is spread across a network of independent computers rather than sitting with one central bank or company.',
  },
  {
    id: 'm1-q3',
    question: 'Why are transactions grouped into linked "blocks"?',
    options: [
      'So they look tidy in a mobile app',
      'To hide transactions from everyone forever',
      'Because each new batch seals a digital fingerprint of the previous batch, locking the history in order',
    ],
    correctIndex: 2,
    explanation:
      'Each block carries a unique mathematical summary (a hash) of the block before it. If someone tries to change an older receipt, every block after it no longer matches.',
  },
];

export const MODULE_2_QUIZ: QuizQuestion[] = [
  {
    id: 'm2-q1',
    question: 'Using the letterbox and brass key comparison, what is your public wallet address?',
    options: [
      'The secret phrase you should lock in a home safe',
      'The letterbox slot you can safely share so someone can send coins to you',
      'A temporary PIN sent by your mobile network',
    ],
    correctIndex: 1,
    explanation:
      'A public address only lets people send funds in—never take them out—just like dropping post through a letterbox.',
  },
  {
    id: 'm2-q2',
    question: 'What makes "cold storage" different from a "hot wallet" app on your phone?',
    options: [
      'Cold storage keeps your private keys completely offline, away from remote hackers',
      'Cold storage earns guaranteed interest from the Bank of England',
      'Cold storage works without a recovery backup',
    ],
    correctIndex: 0,
    explanation:
      'Offline hardware devices or paper backups never expose your private key to the internet, reducing remote hacking and phishing risks.',
  },
  {
    id: 'm2-q3',
    question: 'What happens if you lose the 12-word recovery phrase for a self-custody wallet and your phone breaks?',
    options: [
      'Customer support emails a replacement copy within 48 hours',
      'Your UK bank automatically restores the balance',
      'You permanently lose access to the wallet because no company holds a spare key',
    ],
    correctIndex: 2,
    explanation:
      'With self-custody wallets, nobody holds a backup copy for you—which is why safe offline storage of your recovery words matters so much.',
  },
];

export const MODULE_3_QUIZ: QuizQuestion[] = [
  {
    id: 'm3-q1',
    question: 'Why is it helpful to group cryptocurrencies by purpose rather than price?',
    options: [
      'Because every coin works identically apart from its GBP price tag',
      'Because different blockchains are designed for very different tasks, such as payments, apps, or holding steady value',
      'Because cheaper coins always rise faster than expensive ones',
    ],
    correctIndex: 1,
    explanation:
      'Payment coins, smart contract platforms, stablecoins, infrastructure tokens, and meme coins serve very different roles and carry different risks.',
  },
  {
    id: 'm3-q2',
    question: 'What do smart contract platforms such as Ethereum or Solana allow developers to do?',
    options: [
      'Run automated programs and digital agreements directly on a shared blockchain',
      'Print physical £20 notes at home',
      'Bypass all internet connections completely',
    ],
    correctIndex: 0,
    explanation:
      'Smart contract platforms act like shared computers that execute software rules automatically when conditions are met.',
  },
  {
    id: 'm3-q3',
    question: 'Which risk still affects a UK learner holding a US Dollar-pegged stablecoin?',
    options: [
      'It is insured by the UK Financial Services Compensation Scheme',
      'Reserve reliability and GBP-to-USD exchange-rate movements still affect what it is worth in pounds',
      'Its value automatically doubles every year',
    ],
    correctIndex: 1,
    explanation:
      'A stablecoin depends on the reserves behind it holding up, and any shift between the pound and US dollar changes its GBP value.',
  },
];

export const MODULE_4_QUIZ: QuizQuestion[] = [
  {
    id: 'm4-q1',
    question: 'Before sending cryptocurrency to another wallet, what is essential to double-check?',
    options: [
      'That the sender and recipient are using the exact same blockchain network',
      'That it is a UK bank holiday',
      'That the coin name starts with the same letter as your surname',
    ],
    correctIndex: 0,
    explanation:
      'Sending a coin across the wrong blockchain network can leave the transfer stranded with no helpline able to recover it.',
  },
  {
    id: 'm4-q2',
    question: 'What mainly decides how much a blockchain network ("gas") fee costs in GBP?',
    options: [
      'Your postcode in the UK',
      'How busy the network is at that moment as users compete for space in the next block',
      'Whether you use Wi-Fi or mobile data',
    ],
    correctIndex: 1,
    explanation:
      'Network fees depend on congestion and demand at the time of sending, not on the pound value of the transfer itself.',
  },
  {
    id: 'm4-q3',
    question: 'Why should UK residents keep simple GBP records (date, coin, value in £, and fees)?',
    options: [
      'Because HMRC may require Capital Gains Tax reporting if you sell, swap, or spend crypto above annual allowances',
      'Because your high-street bank asks for them to cover FSCS insurance',
      'Because exchanges delete your coins unless you submit a receipt weekly',
    ],
    correctIndex: 0,
    explanation:
      'HMRC treats cryptoassets like property, and keeping clear DD-MM-YYYY and GBP notes makes it far easier to calculate any gains or losses later.',
  },
];

export const MODULE_5_QUIZ: QuizQuestion[] = [
  {
    id: 'm5-q1',
    question: 'How is a cryptocurrency’s total Market Cap calculated?',
    options: [
      'The price of one coin multiplied by the total number of coins in circulation',
      'The highest GBP price the coin reached last Tuesday',
      'The age of the project in months',
    ],
    correctIndex: 0,
    explanation:
      'A £0.50 coin with 200 million coins has a larger total Market Cap than a £50 coin with 100,000 coins—price alone tells an incomplete story.',
  },
  {
    id: 'm5-q2',
    question: 'Why do crypto prices often move much faster than traditional savings?',
    options: [
      'Because UK banks close crypto markets at 5pm every day',
      'Because global markets trade 24/7 and react immediately to news, rumours, and changing demand',
      'Because every coin’s price is fixed by government committees',
    ],
    correctIndex: 1,
    explanation:
      'Continuous worldwide trading and shifting sentiment mean prices can rise or drop steeply within hours.',
  },
  {
    id: 'm5-q3',
    question: 'When looking at a price chart, what is a calm, responsible habit?',
    options: [
      'Only look at the past 24 hours so small jumps look exciting',
      'Assume an upward line over the past 30 days guarantees future gains',
      'Check the GBP scale, zoom out to a 1-year window, and remember history never predicts tomorrow',
    ],
    correctIndex: 2,
    explanation:
      'Checking the currency, scale, and longer timeframe puts short-term swings into perspective without creating false predictions.',
  },
];

export const MODULE_6_QUIZ: QuizQuestion[] = [
  {
    id: 'm6-q1',
    question: 'Are cryptoassets held on an app or wallet protected up to £85,000 by the UK FSCS?',
    options: [
      'Yes, every crypto app used in Britain has automatic £85,000 FSCS deposit cover',
      'No—the FSCS covers eligible UK bank deposits, not cryptoassets',
      'Only on weekends',
    ],
    correctIndex: 1,
    explanation:
      'Cryptoassets remain largely unregulated in the UK and are not covered by the Financial Services Compensation Scheme if a firm collapses or coins are stolen.',
  },
  {
    id: 'm6-q2',
    question: 'Why can modern AI scams still fool careful readers?',
    options: [
      'AI tools write flawless British English and can clone familiar celebrity voices in fake video ads',
      'AI has permission from the FCA to approve investment funds',
      'AI automatically detects your bank PIN from public blogs',
    ],
    correctIndex: 0,
    explanation:
      'Clean grammar no longer guarantees legitimacy. Look instead for red flags such as countdown urgency, unsolicited DMs, or "guaranteed" weekly returns.',
  },
  {
    id: 'm6-q3',
    question: 'Which official UK service lets you check whether a firm is authorised and view known clone warnings?',
    options: [
      'Random social media comment threads',
      'FCA ScamSmart and the official FCA Warning List',
      'A private direct message from a forum support bot',
    ],
    correctIndex: 1,
    explanation:
      'The Financial Conduct Authority’s ScamSmart hub and Warning List help UK consumers verify firms before sharing money or details.',
  },
];

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'final-q1',
    question: 'How does a public blockchain stop someone from quietly rewriting past transactions?',
    options: [
      'A UK high-street bank manually approves every receipt overnight',
      'Thousands of computers hold matching copies of linked blocks, so altering an old entry breaks the chain and stands out immediately',
      'Transactions are deleted after 24 hours so nobody can view them',
    ],
    correctIndex: 1,
    explanation:
      'A blockchain is a shared, tamper-evident ledger. Each new batch seals a digital fingerprint of the previous batch across many independent computers.',
  },
  {
    id: 'final-q2',
    question: 'Which piece of information must you NEVER type into an email link, website form, or support chat?',
    options: [
      'Your public receiving address ("letterbox")',
      'The name of a coin you are reading about',
      'Your 12- or 24-word recovery phrase ("brass key")',
    ],
    correctIndex: 2,
    explanation:
      'Anyone who obtains your recovery phrase or private key can move funds from that wallet permanently. Genuine companies and regulators never ask for it.',
  },
  {
    id: 'final-q3',
    question: 'What is the main purpose of a stablecoin such as USDC or Tether?',
    options: [
      'To try to keep a steady value tied to a traditional currency (usually $1 US Dollar)',
      'To guarantee high weekly profits using automated AI bots',
      'To replace UK FSCS bank deposit insurance up to £85,000',
    ],
    correctIndex: 0,
    explanation:
      'Stablecoins aim to mirror a traditional currency using reserves held behind the scenes, though they still carry reserve risks and GBP/USD exchange-rate changes for UK holders.',
  },
  {
    id: 'final-q4',
    question: 'Which statement about UK rules and crypto transfers is accurate?',
    options: [
      'Your UK bank can easily reverse a crypto transfer sent to the wrong network or scammer',
      'Selling, swapping, or spending crypto can count as a disposal under HMRC Capital Gains Tax rules, and transfers cannot be reversed by a bank',
      'A coin priced at £0.50 always has a smaller total Market Cap than a coin priced at £50',
    ],
    correctIndex: 1,
    explanation:
      'Blockchain transfers are irreversible once confirmed, and HMRC treats selling, swapping, or spending cryptoassets as potential Capital Gains Tax disposals.',
  },
  {
    id: 'final-q5',
    question: 'If an AI-polished video ad or email promises "guaranteed 15% weekly crypto returns with zero risk", what should you remember?',
    options: [
      'Perfect British English spelling proves the message came from an official UK regulator',
      'Guaranteed crypto returns are a classic scam red flag, and UK cryptoassets are not protected by the FSCS',
      'Registering on a social media link is covered by the Bank of England',
    ],
    correctIndex: 1,
    explanation:
      'No genuine cryptoasset can guarantee returns, modern AI removes spelling errors from scams, and UK crypto holdings are not covered by FSCS deposit protection.',
  },
];

export type CryptoCategoryId =
  | 'digital-currencies'
  | 'smart-contracts'
  | 'stablecoins'
  | 'utility-infrastructure'
  | 'community-meme';

export interface CoinItem {
  id: string; // Exact CoinGecko API ID
  name: string;
  symbol: string;
  categoryId: CryptoCategoryId;
  plainDescription: string;
}

export interface CryptoCategory {
  id: CryptoCategoryId;
  title: string;
  purposeTag: string;
  howItWorks: string;
  realWorldUseCase: string;
  keyRisks: string;
}

export const CRYPTO_CATEGORIES: CryptoCategory[] = [
  {
    id: 'digital-currencies',
    title: 'Digital Currencies (Payment Coins)',
    purposeTag: 'Sending and holding digital value',
    howItWorks:
      'These networks focus on doing one job simply: recording who sent digital coins to whom on a public ledger without needing a bank to clear the payment.',
    realWorldUseCase:
      'Sending value directly across borders peer-to-peer, or holding a scarce digital asset outside traditional banking rails.',
    keyRisks:
      'Prices can swing sharply in pounds sterling, transactions cannot be reversed if sent to the wrong address, and busy networks can occasionally take longer or charge higher fees.',
  },
  {
    id: 'smart-contracts',
    title: 'Smart Contract Platforms',
    purposeTag: 'Programmable blockchains that run apps',
    howItWorks:
      'Instead of only tracking balances, these blockchains act like shared world computers. Developers write small automated rules ("smart contracts") that run automatically when conditions are met.',
    realWorldUseCase:
      'Powering decentralised apps, digital collectables, lending pools, and automated agreements where software enforces the rules.',
    keyRisks:
      'Bugs in app code can be exploited by hackers, network fees ("gas") can spike during busy periods, and platforms compete fiercely with one another.',
  },
  {
    id: 'stablecoins',
    title: 'Stablecoins',
    purposeTag: 'Keeping a steady value tied to traditional currency',
    howItWorks:
      'Each token aims to stay equal to a traditional currency—most often $1 US Dollar—usually by holding cash, treasury bills, or other reserves behind the scenes.',
    realWorldUseCase:
      'Moving digital value without experiencing the sharp daily price swings seen in coins like Bitcoin, or settling cross-border invoices.',
    keyRisks:
      'A stablecoin is only as reliable as the reserves and company behind it. If confidence drops, it can lose its peg, and UK users holding USD-pegged coins still face GBP/USD exchange-rate changes.',
  },
  {
    id: 'utility-infrastructure',
    title: 'Utility & Infrastructure Tokens',
    purposeTag: 'Powering specialist network tools and bridges',
    howItWorks:
      'These tokens act like digital fuel or access passes for specific technical services—such as feeding real-world weather or price data onto blockchains, or linking traditional payment providers.',
    realWorldUseCase:
      'Paying for external data feeds, helping financial institutions settle cross-border transfers, or covering transaction fees within a specific exchange ecosystem.',
    keyRisks:
      'Their usefulness depends heavily on whether businesses and developers actually adopt that underlying service, and many are closely tied to specific companies or consortia.',
  },
  {
    id: 'community-meme',
    title: 'Community & Meme Coins',
    purposeTag: 'Driven by internet culture and online communities',
    howItWorks:
      'Often created as light-hearted jokes or social experiments using existing blockchain templates, these tokens rarely introduce new technology and rely instead on shared humour and online momentum.',
    realWorldUseCase:
      'Online tipping, community fundraising, and lighthearted participation in internet fan clubs.',
    keyRisks:
      'Extremely unpredictable and heavily influenced by social media trends or celebrity posts. Prices can rise and collapse very rapidly with little underlying utility.',
  },
];

export const COINS: CoinItem[] = [
  // Digital Currencies (3)
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    categoryId: 'digital-currencies',
    plainDescription:
      'The first cryptocurrency, created in 2009 as a shared digital payment system with a fixed maximum supply of 21 million coins.',
  },
  {
    id: 'litecoin',
    name: 'Litecoin',
    symbol: 'LTC',
    categoryId: 'digital-currencies',
    plainDescription:
      'An early spin-off of Bitcoin designed to confirm everyday digital payments roughly four times faster.',
  },
  {
    id: 'bitcoin-cash',
    name: 'Bitcoin Cash',
    symbol: 'BCH',
    categoryId: 'digital-currencies',
    plainDescription:
      'A version of Bitcoin that split off in 2017 to fit more transactions into each block for lower-fee everyday transfers.',
  },

  // Smart Contract Platforms (9)
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    categoryId: 'smart-contracts',
    plainDescription:
      'The largest programmable blockchain, allowing developers to build automated apps and digital agreements whose fees are paid in Ether.',
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    categoryId: 'smart-contracts',
    plainDescription:
      'A high-speed blockchain built to process thousands of low-cost app transactions per second.',
  },
  {
    id: 'cardano',
    name: 'Cardano',
    symbol: 'ADA',
    categoryId: 'smart-contracts',
    plainDescription:
      'A smart contract platform developed through peer-reviewed academic research with a focus on energy efficiency.',
  },
  {
    id: 'avalanche-2',
    name: 'Avalanche',
    symbol: 'AVAX',
    categoryId: 'smart-contracts',
    plainDescription:
      'A flexible network that lets organisations launch their own custom mini-blockchains alongside public apps.',
  },
  {
    id: 'sui',
    name: 'Sui',
    symbol: 'SUI',
    categoryId: 'smart-contracts',
    plainDescription:
      'A newer smart contract platform designed to handle simple transfers in parallel so apps feel responsive.',
  },
  {
    id: 'polkadot',
    name: 'Polkadot',
    symbol: 'DOT',
    categoryId: 'smart-contracts',
    plainDescription:
      'A hub network built to help separate, specialised blockchains pass messages and share security with one another.',
  },
  {
    id: 'the-open-network',
    name: 'Toncoin',
    symbol: 'TON',
    categoryId: 'smart-contracts',
    plainDescription:
      'A fast blockchain ecosystem closely integrated with the Telegram messaging app for payments and mini-apps.',
  },
  {
    id: 'tron',
    name: 'TRON',
    symbol: 'TRX',
    categoryId: 'smart-contracts',
    plainDescription:
      'A blockchain widely used for low-fee transfers of digital dollars and entertainment applications.',
  },
  {
    id: 'hedera-hashgraph',
    name: 'Hedera',
    symbol: 'HBAR',
    categoryId: 'smart-contracts',
    plainDescription:
      'A public ledger governed by a council of global organisations that records transactions using an alternative graph structure instead of standard blocks.',
  },

  // Stablecoins (2)
  {
    id: 'tether',
    name: 'Tether',
    symbol: 'USDT',
    categoryId: 'stablecoins',
    plainDescription:
      'The most widely circulated digital token designed to mirror the value of one US Dollar using company-managed reserves.',
  },
  {
    id: 'usd-coin',
    name: 'USDC',
    symbol: 'USDC',
    categoryId: 'stablecoins',
    plainDescription:
      'A digital US Dollar token backed by cash and short-term government bonds with regular public reserve reports.',
  },

  // Utility & Infrastructure Tokens (4)
  {
    id: 'chainlink',
    name: 'Chainlink',
    symbol: 'LINK',
    categoryId: 'utility-infrastructure',
    plainDescription:
      'A data-bridge service whose token pays independent providers to feed real-world facts—like exchange rates or weather—into blockchains.',
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    categoryId: 'utility-infrastructure',
    plainDescription:
      'A fast settlement token built to help banks and payment companies move money across different currencies in seconds.',
  },
  {
    id: 'stellar',
    name: 'Stellar',
    symbol: 'XLM',
    categoryId: 'utility-infrastructure',
    plainDescription:
      'A payment network focused on making low-cost international money transfers accessible between local currencies.',
  },
  {
    id: 'binancecoin',
    name: 'BNB',
    symbol: 'BNB',
    categoryId: 'utility-infrastructure',
    plainDescription:
      'The utility coin used to pay transaction fees on the BNB Smart Chain and within its related app ecosystem.',
  },

  // Community & Meme Coins (2)
  {
    id: 'dogecoin',
    name: 'Dogecoin',
    symbol: 'DOGE',
    categoryId: 'community-meme',
    plainDescription:
      'Started in 2013 as a friendly internet joke featuring a Shiba Inu dog, now used for online tipping and community fun.',
  },
  {
    id: 'shiba-inu',
    name: 'Shiba Inu',
    symbol: 'SHIB',
    categoryId: 'community-meme',
    plainDescription:
      'A community-driven token inspired by Dogecoin that runs on Ethereum and relies heavily on online fan culture.',
  },
];

export interface MythRealityCard {
  id: string;
  myth: string;
  realityLabel: string;
  reality: string;
  takeaway: string;
}

export const MYTH_REALITY_CARDS: MythRealityCard[] = [
  {
    id: 'ai-guess-password',
    myth: 'Can AI guess my crypto password or private key right now?',
    realityLabel: 'No — standard encryption remains secure',
    reality:
      'Modern wallet encryption uses combinations so vast that even the fastest AI supercomputers cannot guess a properly generated 12- or 24-word recovery phrase by trial and error.',
    takeaway:
      'Where people actually get caught out is social engineering—being tricked by AI phishing or fake support chats into typing their recovery words voluntarily. Looking further ahead, researchers are actively developing "post-quantum" cryptography to stay ahead of future quantum computers paired with AI.',
  },
  {
    id: 'ai-guaranteed-profits',
    myth: 'Can an "AI trading bot" guarantee steady weekly income from crypto?',
    realityLabel: 'No — guaranteed returns are a classic red flag',
    reality:
      'No algorithm can predict sudden news, regulatory decisions, or human panic. Anyone advertising an AI system with "risk-free" or "guaranteed" daily returns is almost certainly running a scam.',
    takeaway:
      'Legitimate automated software can follow simple rules, but it can just as easily lose money rapidly when markets move unexpectedly.',
  },
  {
    id: 'fscs-covers-uk-exchanges',
    myth: 'If I use a well-known crypto app in the UK, is my money protected up to £85,000 like a bank?',
    realityLabel: 'No — FSCS protection does not cover cryptoassets',
    reality:
      'The UK Financial Services Compensation Scheme (FSCS) protects eligible deposits in UK-authorised banks and building societies, not cryptoassets held on platforms or in wallets.',
    takeaway:
      'Even if a firm is registered with the FCA for anti-money-laundering checks, that does not insure your coins against theft, hacking, or company insolvency.',
  },
  {
    id: 'crypto-completely-anonymous',
    myth: 'Are crypto transactions completely invisible and untraceable?',
    realityLabel: 'No — most public blockchains are permanently visible',
    reality:
      'Transactions on public ledgers like Bitcoin and Ethereum are recorded permanently for anyone to inspect. Although names are not printed next to addresses, investigators routinely trace flows back to real-world exchanges.',
    takeaway:
      'Rather than being anonymous, public blockchains are pseudonymous—like writing under a pen name in a book everyone in town can read.',
  },
];

export interface RedFlagHotspot {
  id: string;
  snippet: string;
  label: string;
  explanation: string;
}

export interface ScamScenario {
  id: string;
  channel: string;
  title: string;
  subtitle: string;
  senderOrContext: string;
  introNote: string;
  bodySegments: Array<{
    text: string;
    flagId?: string;
  }>;
  redFlags: RedFlagHotspot[];
}

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: 'deepfake-video-ad',
    channel: 'Social Media Video Ad',
    title: 'Scenario 1: The Celebrity Deepfake Endorsement',
    subtitle: 'Inspect this sponsored video post that appeared in a UK social media feed.',
    senderOrContext: 'Sponsored Post · "UK Wealth Breakthrough"',
    introNote: 'Click on the 3 suspicious clues inside this ad to reveal why scammers use them.',
    bodySegments: [
      { text: '[Video clip shows a familiar UK consumer-finance presenter speaking in a TV studio] "' },
      {
        text: 'His lip movements slightly lag behind the voice, and his tone sounds unusually robotic',
        flagId: 'flag-lip-sync',
      },
      {
        text: ': I am launching a new AI-powered crypto fund for British savers. Deposit just £250 today for ',
      },
      {
        text: 'guaranteed 18% weekly returns with zero risk',
        flagId: 'flag-guaranteed',
      },
      { text: '! Offer closes in 45 minutes — ' },
      {
        text: 'click bit.ly/uk-fast-crypto-claim before spots run out',
        flagId: 'flag-link-urgency',
      },
      { text: '."' },
    ],
    redFlags: [
      {
        id: 'flag-lip-sync',
        snippet: 'Voice cloning & slight lip-sync mismatch',
        label: 'AI Deepfake Sign',
        explanation:
          'Criminals feed old TV interviews into AI voice and video tools to mimic trusted UK presenters. Unnatural mouth movements or flat cadence are classic signs.',
      },
      {
        id: 'flag-guaranteed',
        snippet: 'Guaranteed 18% weekly returns with zero risk',
        label: 'Impossible Promise',
        explanation:
          'No genuine financial product—and certainly no cryptocurrency—can guarantee high weekly returns with zero risk. Under UK FCA rules, crypto promotions must carry clear risk warnings.',
      },
      {
        id: 'flag-link-urgency',
        snippet: '45-minute countdown & shortened third-party link',
        label: 'Artificial Urgency',
        explanation:
          'Scammers manufacture countdown pressure and hide destination web addresses behind link shorteners so you rush without verifying the firm on the FCA Register.',
      },
    ],
  },
  {
    id: 'phishing-email',
    channel: 'Email Inbox',
    title: 'Scenario 2: The AI-Written "Urgent Wallet Verification" Email',
    subtitle: 'This email is written in flawless British English—no spelling mistakes! Spot the 3 hidden traps.',
    senderOrContext: 'From: Security Team <alerts@ledger-uk-verify-portal.com>',
    introNote: 'Modern AI removes the obvious spelling errors criminals used to make. Click the 3 clues below.',
    bodySegments: [
      { text: 'Dear Customer, Our automated compliance monitor detected an ' },
      {
        text: 'unauthorised sign-in from Manchester at 03:14 GMT. Your wallet will be permanently frozen within 2 hours',
        flagId: 'flag-panic',
      },
      { text: ' unless you verify ownership. Please visit ' },
      {
        text: 'alerts@ledger-uk-verify-portal.com',
        flagId: 'flag-domain',
      },
      { text: ' and ' },
      {
        text: 'enter your 12-word recovery phrase in our secure form',
        flagId: 'flag-seed',
      },
      { text: ' to restore full access immediately.' },
    ],
    redFlags: [
      {
        id: 'flag-panic',
        snippet: 'Wallet will be permanently frozen within 2 hours',
        label: 'Manufactured Panic',
        explanation:
          'Self-custody crypto wallets cannot be "frozen" by a company—only you hold the keys. Creating panic about an overnight login is meant to override calm judgement.',
      },
      {
        id: 'flag-domain',
        snippet: 'alerts@ledger-uk-verify-portal.com',
        label: 'Lookalike Domain',
        explanation:
          'Even though the prose is polished by AI, the sender address uses an unofficial hyphenated domain rather than the real manufacturer’s official website.',
      },
      {
        id: 'flag-seed',
        snippet: 'Enter your 12-word recovery phrase in our secure form',
        label: 'Recovery Phrase Theft',
        explanation:
          'No legitimate wallet maker, exchange, or regulator will EVER ask you to type your 12- or 24-word recovery phrase into a website or email form.',
      },
    ],
  },
  {
    id: 'fake-support-bot',
    channel: 'Community Chat DM',
    title: 'Scenario 3: The Helpful Support Bot Direct Message',
    subtitle: 'Seconds after asking a beginner question in a public forum, a private message arrives.',
    senderOrContext: 'Direct Message · "Official_HelpDesk_Bot_09"',
    introNote: 'Click the 3 warning signs in this automated chat message.',
    bodySegments: [
      { text: 'Hello! I am the automated assistant assigned to help with your transfer question. ' },
      {
        text: 'I reached out by private DM because public channels are busy',
        flagId: 'flag-unsolicited-dm',
      },
      { text: '. Your transaction is stuck due to a UK node mismatch. To fix it, open our ' },
      {
        text: 'Web3 Wallet Synchronisation Tool and approve the validation prompt',
        flagId: 'flag-sync-tool',
      },
      { text: ', or ' },
      {
        text: 'send a small 0.05 ETH refundable verification test',
        flagId: 'flag-refundable-test',
      },
      { text: ' to unlock your queue.' },
    ],
    redFlags: [
      {
        id: 'flag-unsolicited-dm',
        snippet: 'Reached out by private DM first',
        label: 'Unsolicited Private DM',
        explanation:
          'Genuine community moderators and support teams almost never message beginners privately first. Bots scrape public questions and auto-DM targets within seconds.',
      },
      {
        id: 'flag-sync-tool',
        snippet: 'Wallet Synchronisation Tool & validation prompt',
        label: 'Fake "Sync" Drainer',
        explanation:
          'There is no such thing as "synchronising" a wallet via a third-party link. Approving an unfamiliar prompt can grant a malicious contract permission to empty your wallet.',
      },
      {
        id: 'flag-refundable-test',
        snippet: 'Send a small 0.05 ETH refundable verification test',
        label: 'Advance-Fee Trick',
        explanation:
          'Because blockchain payments are irreversible, any "refundable test payment" sent to a stranger’s address is gone for good.',
      },
    ],
  },
];

export interface UkResourceItem {
  name: string;
  organisation: string;
  purpose: string;
  url: string;
  linkLabel: string;
}

export const UK_SAFETY_RESOURCES: UkResourceItem[] = [
  {
    name: 'FCA ScamSmart & Warning List',
    organisation: 'Financial Conduct Authority (FCA)',
    purpose:
      'Check whether a firm offering crypto services in the UK is authorised or registered, and search known clone scams on the official FCA Warning List.',
    url: 'https://www.fca.org.uk/scamsmart',
    linkLabel: 'Visit FCA ScamSmart',
  },
  {
    name: 'Action Fraud',
    organisation: 'UK National Reporting Centre for Fraud & Cybercrime',
    purpose:
      'Report suspected cryptocurrency scams, phishing losses, or impersonation fraud in England, Wales, and Northern Ireland (in Scotland, report to Police Scotland via 101).',
    url: 'https://www.actionfraud.police.uk/',
    linkLabel: 'Report at Action Fraud',
  },
  {
    name: 'National Cyber Security Centre (NCSC)',
    organisation: 'UK Government Cyber Guidance',
    purpose:
      'Practical advice on spotting phishing emails, securing personal accounts with two-step verification, and reporting suspicious messages.',
    url: 'https://www.ncsc.gov.uk/collection/phishing-scams',
    linkLabel: 'Read NCSC Guidance',
  },
];
