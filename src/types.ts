export interface TokenStat {
  label: string;
  value: string;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
}

export interface DistributionItem {
  name: string;
  percentage: number;
  tokens: string;
  color: string;
  description: string;
}

export interface Trade {
  id: string;
  time: string;
  type: 'buy' | 'sell';
  amountGdc: number;
  amountUsd: number;
  priceUsd: number;
  txHash: string;
}

export interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export type NetworkOption = 'ROBINHOOD';
export type TimeframeOption = '5M' | '15M' | '1H' | '4H' | '1D';
