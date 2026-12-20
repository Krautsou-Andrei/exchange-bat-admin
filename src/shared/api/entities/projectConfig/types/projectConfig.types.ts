export type GetConfigResponse = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  telegramBotUrl?: string | null;
  telegramMiniAppUrl?: string | null;
  whatsappUrl?: string | null;
  diditExportTelegramChatId?: string | null;
  errorLogTelegramChatId?: string | null;
  referralSecondLevelEnabled?: boolean | null;
  defaultReferralExchangeLevel1Percent?: number | null;
  defaultReferralExchangeLevel2Percent?: number | null;
  defaultReferralTransferPercent?: number | null;
  supportContactUsername?: string | null;
  aboutUrl?: string | null;
  aboutLabel?: string | null;
  transactionMinCommission?: number | null;
  amlCheckCost?: number | null;
  exchangeWorkStartTime?: string | null;
  exchangeWorkEndTime?: string | null;
  exchangeWorkTimeZone?: string | null;
  bitazzaRateUpdateTimes?: string[] | null;
  cbrRateUpdateTimes?: string[] | null;
  rapiraRateUpdateTimes?: string[] | null;
  abcexRateUpdateTimes?: string[] | null;
  cbrRateUpdateSchedule?: string | null;
  rapiraRateUpdateSchedule?: string | null;
  abcexRateUpdateSchedule?: string | null;
  binanceRateUpdateSchedule?: string | null;
  rateAutoUpdateAllSourcesTogether?: boolean | null;
  rateAutoUpdateEnabled?: boolean | null;
  rubUsdtRateSource?: "CBR" | "RAPIRA" | "ABCEX" | string | null;
  rubUsdtPairRateSource?: "CBR" | "RAPIRA" | "ABCEX" | string | null;
  rubPaymentProvider?: "CBR" | "RAPIRA" | "ARBIPAY" | "DOVERKAPAY" | string | null;
  adminQrPaymentProvider?:
    | "CBR"
    | "RAPIRA"
    | "ARBIPAY"
    | "TWO_CAN"
    | "MULTIFLOW"
    | "DOVERKAPAY"
    | string
    | null;
  staffQrPaymentProvider?:
    | "CBR"
    | "RAPIRA"
    | "ARBIPAY"
    | "TWO_CAN"
    | "MULTIFLOW"
    | "DOVERKAPAY"
    | string
    | null;
  multiflowTestMode?: boolean | null;
  cbrCostMarkupPercent?: number | null;
  rapiraCostMarkupPercent?: number | null;
  abcexCostMarkupPercent?: number | null;
  cbrMarginPercent?: number | null;
  rapiraMarginPercent?: number | null;
  abcexMarginPercent?: number | null;
  cbrPairCostMarkupPercent?: number | null;
  rapiraPairCostMarkupPercent?: number | null;
  abcexPairCostMarkupPercent?: number | null;
  cbrPairMarginPercent?: number | null;
  rapiraPairMarginPercent?: number | null;
  abcexPairMarginPercent?: number | null;
  binanceCostMarkupPercent?: number | null;
  binanceMarginPercent?: number | null;
  vexoMarginPercent?: number | null;
  reverseDiscountPercent?: number | null;
  rubThbMethodDelta?: number | null;
  usdThbMethodDelta?: number | null;
};
export type UpdateConfigRequest = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
  telegramChannelUrl?: string | null;
  telegramBotUrl?: string | null;
  telegramMiniAppUrl?: string | null;
  whatsappUrl?: string | null;
  diditExportTelegramChatId?: string | null;
  errorLogTelegramChatId?: string | null;
  referralSecondLevelEnabled?: boolean | string | null;
  defaultReferralExchangeLevel1Percent?: number | string | null;
  defaultReferralExchangeLevel2Percent?: number | string | null;
  defaultReferralTransferPercent?: number | string | null;
  supportContactUsername?: string | null;
  aboutUrl?: string | null;
  aboutLabel?: string | null;
  transactionMinCommission?: number | string | null;
  amlCheckCost?: number | string | null;
  exchangeWorkStartTime?: string | null;
  exchangeWorkEndTime?: string | null;
  exchangeWorkTimeZone?: string | null;
  bitazzaRateUpdateTimes?: string[] | null;
  cbrRateUpdateTimes?: string[] | null;
  rapiraRateUpdateTimes?: string[] | null;
  abcexRateUpdateTimes?: string[] | null;
  cbrRateUpdateSchedule?: string | null;
  rapiraRateUpdateSchedule?: string | null;
  abcexRateUpdateSchedule?: string | null;
  binanceRateUpdateSchedule?: string | null;
  rateAutoUpdateAllSourcesTogether?: boolean | string | null;
  rateAutoUpdateEnabled?: boolean | string | null;
  rubUsdtRateSource?: "CBR" | "RAPIRA" | "ABCEX" | string | null;
  rubUsdtPairRateSource?: "CBR" | "RAPIRA" | "ABCEX" | string | null;
  rubPaymentProvider?: "CBR" | "RAPIRA" | "ARBIPAY" | "DOVERKAPAY" | string | null;
  adminQrPaymentProvider?: string | null;
  staffQrPaymentProvider?: string | null;
  multiflowTestMode?: boolean | string | null;
  cbrCostMarkupPercent?: number | string | null;
  rapiraCostMarkupPercent?: number | string | null;
  abcexCostMarkupPercent?: number | string | null;
  cbrMarginPercent?: number | string | null;
  rapiraMarginPercent?: number | string | null;
  abcexMarginPercent?: number | string | null;
  cbrPairCostMarkupPercent?: number | string | null;
  rapiraPairCostMarkupPercent?: number | string | null;
  abcexPairCostMarkupPercent?: number | string | null;
  cbrPairMarginPercent?: number | string | null;
  rapiraPairMarginPercent?: number | string | null;
  abcexPairMarginPercent?: number | string | null;
  binanceCostMarkupPercent?: number | string | null;
  binanceMarginPercent?: number | string | null;
  vexoMarginPercent?: number | string | null;
  reverseDiscountPercent?: number | string | null;
  rubThbMethodDelta?: number | string | null;
  usdThbMethodDelta?: number | string | null;
};

export type ApplyReferralDefaultRequest = {
  target: "refLevel1" | "refLevel2" | "refTransaction";
  value?: number | string | null;
};

export type ApplyReferralDefaultResponse = {
  target: "refLevel1" | "refLevel2" | "refTransaction";
  value: number;
  updatedUsers: number;
  config: GetConfigResponse;
};
