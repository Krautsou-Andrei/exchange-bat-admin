export type GetConfigResponse = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  transactionMinCommission?: number | null;
  amlCheckCost?: number | null;
};
export type UpdateConfigRequest = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  transactionMinCommission?: number | string | null;
  amlCheckCost?: number | string | null;
};
