import { DistributionItem, CandleData } from '../types';

export const CONTRACT_ADDRESSES = {
  ROBINHOOD: '0x8d075181bbb1455040c558033B62687A35555949',
};

export const INITIAL_PRICE = 0.008421;

export const TOKENOMICS_DISTRIBUTION: DistributionItem[] = [
  {
    name: 'Liquidity Pool (100% Burned)',
    percentage: 88,
    tokens: '880,000,000 $BTCAT',
    color: '#F7931A', // Bitcoin orange
    description: '100% LP tokens permanently burned at launch. Zero rug risk, unruggable Bitcoin cat power.',
  },
  {
    name: 'Bitcoin Crying Rewards & Airdrop',
    percentage: 8,
    tokens: '80,000,000 $BTCAT',
    color: '#EAB308', // Gold yellow
    description: 'Airdropped to early Bitcoin holders, top meme creators & telegram cat lovers.',
  },
  {
    name: 'Tier-1 CEX Listings Vault',
    percentage: 4,
    tokens: '40,000,000 $BTCAT',
    color: '#D97706', // Dark amber
    description: 'Locked in multi-sig vault for major exchange listings and marketing.',
  },
];

export const MOCK_CANDLES: CandleData[] = [
  { time: '00:00', open: 0.0022, high: 0.0028, low: 0.0021, close: 0.0026, volume: 242000 },
  { time: '04:00', open: 0.0026, high: 0.0039, low: 0.0025, close: 0.0035, volume: 498000 },
  { time: '08:00', open: 0.0035, high: 0.0052, low: 0.0033, close: 0.0048, volume: 812000 },
  { time: '12:00', open: 0.0048, high: 0.0065, low: 0.0045, close: 0.0061, volume: 1290000 },
  { time: '16:00', open: 0.0061, high: 0.0078, low: 0.0059, close: 0.0072, volume: 1840000 },
  { time: '20:00', open: 0.0072, high: 0.0089, low: 0.0070, close: 0.008421, volume: 3150000 },
];

