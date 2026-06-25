export type GetConfigResponse = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  supportContactUsername?: string | null;
  aboutUrl?: string | null;
  aboutLabel?: string | null;
  transactionMinCommission?: number | null;
  amlCheckCost?: number | null;
  exchangeWorkStartTime?: string | null;
  exchangeWorkEndTime?: string | null;
  exchangeWorkTimeZone?: string | null;
};
export type UpdateConfigRequest = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  supportContactUsername?: string | null;
  aboutUrl?: string | null;
  aboutLabel?: string | null;
  transactionMinCommission?: number | string | null;
  amlCheckCost?: number | string | null;
  exchangeWorkStartTime?: string | null;
  exchangeWorkEndTime?: string | null;
  exchangeWorkTimeZone?: string | null;
};
