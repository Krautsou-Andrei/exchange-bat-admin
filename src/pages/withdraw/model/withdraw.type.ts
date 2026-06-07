export interface WithdrawShowProps {
  id: string;
  user: {
    id: string;
    username: string;
  };
  amount: number;
  payoutId: string;
  wallet_to: string;
  type: string;
  status: string;
  txHash: string;
}

export interface WithdrawResponse {
  id: string;
  userId: string;
  amount: number;
  payoutId: string;
  wallet_to: string;
  type: string;
  status: string;
  txHash: string;
}

export const STATE_WITHDRAW = {
  APPROVE: "APPROVE",
  REJECT: "REJECT",
} as const;
