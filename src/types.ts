export type Decision = 'trust' | 'block';

export type Recommendation = 'trust' | 'block';

export interface TransactionLog {
  id: string;
  wallet: string;
  amount: number;
  mlProbability: number;
  recommendation: Recommendation;
  userDecision: Decision;
  timestamp: string;
}

export interface PendingResult {
  wallet: string;
  amount: number;
  osVersion: string;
  phoneModel: string;
  mlProbability: number;
  walletFlagged: boolean;
  recommendation: Recommendation;
}

export interface TransactionLogResponse {
  data: TransactionLog[];
  total: number;
  page: number;
  limit: number;
}

export interface PendingResultResponse {
  data: PendingResult[];
  total: number;
  page: number;
  limit: number;
}