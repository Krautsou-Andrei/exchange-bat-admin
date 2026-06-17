export type GetConfigResponse = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
};
export type UpdateConfigRequest = {
  apiKey?: string | null;
  webhookSecret?: string | null;
  workflowId?: string | null;
};
