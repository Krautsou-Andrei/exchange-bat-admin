import apiInstance from "@/api/axiosInstance";

import type {
  ApplyReferralDefaultRequest,
  ApplyReferralDefaultResponse,
  GetConfigResponse as GetProjectConfigResponse,
  UpdateConfigRequest as UpdateProjectConfigRequest,
} from "../types";

const BASE_URL = "/admin/didit-config";

export const getConfig = async (signal: AbortSignal) => {
  const res = await apiInstance.get<GetProjectConfigResponse>(`${BASE_URL}`, {
    signal,
  });
  return res.data;
};

export const updateConfig = async (params: UpdateProjectConfigRequest) => {
  const res = await apiInstance.put(`${BASE_URL}`, params);
  return res.data;
};

export const applyReferralDefaultToAllUsers = async (
  params: ApplyReferralDefaultRequest,
) => {
  const res = await apiInstance.post<ApplyReferralDefaultResponse>(
    `${BASE_URL}/referral-defaults/apply`,
    params,
  );
  return res.data;
};
