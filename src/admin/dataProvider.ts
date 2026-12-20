import type { AxiosError } from "axios";
import type { DataProvider, RaRecord } from "react-admin";

import { BASE_API_URL } from "@/model/consts/common";
import { CURRENCIES } from "@/model/types/exchange.type";

import apiInstance from "@/api/axiosInstance";

function extractErrorMessage(error: AxiosError<{ message: string }>): string {
  const raw = error?.response?.data?.message || error?.message;

  if (Array.isArray(raw)) {
    return raw.join("\n"); // каждый элемент с новой строки
  }

  if (typeof raw === "string") {
    return raw;
  }

  return "Произошла неизвестная ошибка";
}

function withErrorHandler<T>(fn: () => Promise<T>): Promise<T> {
  return fn().catch((error) => {
    throw new Error(extractErrorMessage(error));
  });
}

function normalizeRecord(record: unknown): RaRecord {
  const maybeWrappedRecord =
    record &&
    typeof record === "object" &&
    "data" in record &&
    (record as { data?: unknown }).data &&
    typeof (record as { data?: unknown }).data === "object" &&
    !Array.isArray((record as { data?: unknown }).data)
      ? (record as { data: unknown }).data
      : record;
  const source =
    maybeWrappedRecord && typeof maybeWrappedRecord === "object"
      ? (maybeWrappedRecord as { key?: string; id?: string })
      : {};

  return {
    ...source,
    id: source.id ?? source.key ?? "",
  };
}

function normalizeResourceRecord(resource: string, record: unknown) {
  const normalized = normalizeRecord(record);
  const emptyUser = {
    id: "",
    telegramId: "",
    username: "",
    accountId: "",
    phone: "",
    address: "",
    wallet: "",
    balance: 0,
    balanceUSDT: 0,
    balanceRUB: 0,
    referralCode: "",
    refLevel1: "",
    refLevel2: "",
    refTransaction: "",
  };

  if (resource === "users") {
    return {
      telegramId: "",
      telegramLanguage: "ru",
      username: "",
      email: "",
      firstName: "",
      lastName: "",
      role: "",
      accountId: "",
      phone: "",
      address: "",
      passport: "",
      addressPhoto: "",
      selfiePhoto: "",
      passportPhoto: "",
      verifyPhones: [],
      altunWallet: "",
      wallet: "",
      diditSessionId: "",
      diditSessionUrl: "",
      diditStatus: "",
      error: "",
      status: "",
      verify: "",
      startVerify: "",
      verifyAddress: "",
      verifyPassport: "",
      isExamplePassport: false,
      isExampleRegister: false,
      isExampleSelfy: false,
      balance: 0,
      balanceUSDT: 0,
      balanceRUB: 0,
      referralCode: "",
      inviterCode: "",
      refLevel1: "",
      refLevel2: "",
      refTransaction: "",
      createdAt: "",
      updatedAt: "",
      ...normalized,
      verifyPhonesText: Array.isArray(normalized.verifyPhones)
        ? normalized.verifyPhones.join("\n")
        : "",
    };
  }

  if (resource === "offices") {
    const imagePath = normalized.imagePath as string | undefined;
    return {
      ...normalized,
      image: imagePath
        ? { src: `${BASE_API_URL}/api${imagePath}`, title: normalized.title }
        : null,
    };
  }

  if (resource === "admin") {
    return {
      username: "",
      telegramId: "",
      phone: "",
      role: "",
      createdAt: "",
      updatedAt: "",
      ...normalized,
    };
  }

  if (resource === "telegram-posts") {
    const imagePath = normalized.imagePath as string | undefined;
    return {
      title: "",
      text: "",
      botId: "",
      channelChatId: "",
      scheduleType: "NONE",
      weekdays: [],
      dates: [],
      datesItems: Array.isArray(normalized.dates)
        ? normalized.dates.map((date) => ({ date }))
        : [],
      timeOfDay: "",
      intervalHours: undefined,
      timeZone: "UTC+7",
      isActive: true,
      ...normalized,
      image: imagePath
        ? { src: `${BASE_API_URL}/api${imagePath}`, title: normalized.title }
        : null,
    };
  }

  if (
    resource === "exchange" ||
    resource === "payout" ||
    resource === "withdraw"
  ) {
    return {
      payment: {},
      amount: 0,
      amountFrom: 0,
      amountTo: 0,
      status: "",
      currency: "",
      ...normalized,
      payout:
        Array.isArray(normalized.payouts) && normalized.payouts[0]
          ? normalized.payouts[0]
          : {},
      user: {
        ...emptyUser,
        ...((normalized.user && typeof normalized.user === "object"
          ? normalized.user
          : {}) as Record<string, unknown>),
      },
    };
  }

  return normalized;
}

const getResponseList = (payload: unknown) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (
    payload &&
    typeof payload === "object" &&
    "data" in payload &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: unknown[] }).data;
  }

  return [];
};

const getResponseTotal = (payload: unknown, fallback: number) => {
  if (
    payload &&
    typeof payload === "object" &&
    "total" in payload &&
    typeof (payload as { total?: unknown }).total === "number"
  ) {
    return (payload as { total: number }).total;
  }

  if (
    payload &&
    typeof payload === "object" &&
    "meta" in payload &&
    (payload as { meta?: unknown }).meta &&
    typeof (payload as { meta: { total?: unknown } }).meta.total === "number"
  ) {
    return (payload as { meta: { total: number } }).meta.total;
  }

  return fallback;
};

const sanitizeTelegramPayload = (data: Record<string, unknown>) => {
  const { ...payload } = data;

  return payload;
};

const sanitizeExchangeApiAccountPayload = (data: Record<string, unknown>) => ({
  title: data.title,
  exchangeId: data.exchangeId,
  apiBaseUrl: data.apiBaseUrl,
  p2pOpenOrdersPath: data.p2pOpenOrdersPath,
  apiKey: data.apiKey,
  ...(data.apiSecret ? { apiSecret: data.apiSecret } : {}),
  ...(data.apiPassphrase ? { apiPassphrase: data.apiPassphrase } : {}),
  balanceHoldUsd: Number(data.balanceHoldUsd || 0),
  balanceBotEnabled: Boolean(data.balanceBotEnabled),
  p2pBotEnabled: Boolean(data.p2pBotEnabled),
  isActive: Boolean(data.isActive),
});

const normalizeExternalPaymentIps = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  return String(value || "")
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const sanitizeExternalPaymentServicePayload = (
  data: Record<string, unknown>,
) => ({
  title: data.title,
  type: data.type || "DIGISELLER",
  sellerId: data.sellerId || undefined,
  paymentMethodId: data.paymentMethodId || undefined,
  ...(data.secret ? { secret: data.secret } : {}),
  allowedIps: normalizeExternalPaymentIps(data.allowedIps),
  rubPaymentCostPercent: Number(data.rubPaymentCostPercent || 0),
  rubPaymentMarginPercent: Number(data.rubPaymentMarginPercent || 0),
  rubPaymentRateSource:
    data.rubPaymentRateSource === "RAPIRA" ? "RAPIRA" : "CBR",
  rubPaymentProvider:
    data.rubPaymentProvider === "DOVERKAPAY"
      ? "DOVERKAPAY"
      : data.rubPaymentProvider === "MULTIFLOW"
        ? "MULTIFLOW"
        : data.rubPaymentProvider === "TWO_CAN"
          ? "TWO_CAN"
          : data.rubPaymentProvider === "ARBIPAY"
            ? "ARBIPAY"
            : data.rubPaymentProvider === "RAPIRA"
              ? "RAPIRA"
              : data.rubPaymentRateSource === "RAPIRA"
                ? "RAPIRA"
                : "CBR",
  multiflowKycUserId: data.multiflowKycUserId || undefined,
  telegramStatusChatId: String(data.telegramStatusChatId || "").trim(),
  diditWorkflowId:
    data.functionality === "OFFLINE_CASH"
      ? data.diditWorkflowId || null
      : undefined,
  isActive: Boolean(data.isActive),
});

const sanitizeExternalPaymentPartnerPayload = (
  data: Record<string, unknown>,
) => ({
  serviceId: data.serviceId,
  title: data.title,
  apiKey: data.apiKey,
  ...(data.secret ? { secret: data.secret } : {}),
  allowedIps: normalizeExternalPaymentIps(data.allowedIps),
  isActive: Boolean(data.isActive),
});

const sanitizeTelegramBotPayload = (data: Record<string, unknown>) => ({
  title: data.title,
  functionality: data.functionality,
  allowedAdminIds: Array.isArray(data.allowedAdminIds)
    ? data.allowedAdminIds
    : [],
  channelConfigs: Array.isArray(data.channelConfigs)
    ? data.channelConfigs
        .map((channel) => {
          const source =
            channel && typeof channel === "object"
              ? (channel as Record<string, unknown>)
              : {};
          return {
            title: String(source.title || "").trim(),
            chatId: String(source.chatId || "").trim(),
          };
        })
        .filter((channel) => channel.title && channel.chatId)
    : [],
  ...(data.botToken ? { botToken: data.botToken } : {}),
  botUsername: data.botUsername,
  adminChatId:
    data.functionality === "OFFLINE_CASH"
      ? undefined
      : data.adminChatId || undefined,
  multiflowKycUserId: data.multiflowKycUserId || undefined,
  appUrl: data.functionality === "OFFLINE_CASH" ? undefined : data.appUrl,
  telegramChannelApp:
    data.functionality === "OFFLINE_CASH"
      ? undefined
      : data.telegramChannelApp || undefined,
  p2pExchangeAccountIds: Array.isArray(data.p2pExchangeAccountIds)
    ? data.p2pExchangeAccountIds
    : [],
  p2pNotificationSettings: Array.isArray(data.p2pNotificationSettings)
    ? data.p2pNotificationSettings.map((setting) => {
        const source =
          setting && typeof setting === "object"
            ? (setting as Record<string, unknown>)
            : {};

        return {
          telegramId: String(source.telegramId || "").trim(),
          chatId: String(source.chatId || "").trim(),
          pollingEnabled: Boolean(source.pollingEnabled),
          pollingIntervalMinutes:
            source.pollingIntervalMinutes === ""
              ? undefined
              : source.pollingIntervalMinutes,
          orderTtlMinutes:
            source.orderTtlMinutes === "" ? undefined : source.orderTtlMinutes,
        };
      })
    : [],
  p2pPollingEnabled: Boolean(data.p2pPollingEnabled),
  p2pPollingIntervalMinutes:
    data.p2pPollingIntervalMinutes === ""
      ? undefined
      : data.p2pPollingIntervalMinutes,
  p2pOrderTtlMinutes:
    data.p2pOrderTtlMinutes === "" ? undefined : data.p2pOrderTtlMinutes,
  isActive: Boolean(data.isActive),
});

const sanitizeQrBotStaffPayload = (data: Record<string, unknown>) => ({
  botId: data.botId,
  role: data.role,
  telegramId: String(data.telegramId || "").trim(),
  notificationChatId:
    data.notificationChatId === undefined
      ? undefined
      : String(data.notificationChatId || "").trim() || null,
  username: data.username ? String(data.username).replace(/^@/, "") : undefined,
  name: data.name || undefined,
  minRatePercent: Number(data.minRatePercent || 0),
  hasAccess: Boolean(data.hasAccess),
  createdByAdminId:
    data.createdByAdminId === undefined
      ? undefined
      : data.createdByAdminId || null,
  parentStaffId:
    data.parentStaffId === undefined ? undefined : data.parentStaffId || null,
});

const sanitizeTelegramPostPayload = (data: Record<string, unknown>) => ({
  title: data.title,
  text: data.text,
  templateKey: data.templateKey ?? "",
  botId: data.botId,
  channelChatId: data.channelChatId,
  scheduleType: data.scheduleType || "NONE",
  weekdays: Array.isArray(data.weekdays) ? data.weekdays.map(Number) : [],
  dates: Array.isArray(data.datesItems)
    ? data.datesItems
        .map((item) =>
          item && typeof item === "object"
            ? String((item as Record<string, unknown>).date || "").slice(0, 10)
            : "",
        )
        .filter(Boolean)
    : Array.isArray(data.dates)
      ? data.dates.map((item) => String(item).slice(0, 10)).filter(Boolean)
      : [],
  timeOfDay: data.timeOfDay || undefined,
  intervalHours:
    data.intervalHours === "" || data.intervalHours === undefined
      ? undefined
      : Number(data.intervalHours),
  timeZone: data.timeZone || "UTC+7",
  isActive: Boolean(data.isActive),
  createButtonForPost: Boolean(data.createButtonForPost),
});

const createTelegramPostFormData = (data: Record<string, unknown>) => {
  const payload = sanitizeTelegramPostPayload(data);
  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    formData.append(
      key,
      Array.isArray(value) ? JSON.stringify(value) : String(value),
    );
  });

  const image = data.image as { rawFile?: File } | undefined;
  if (image?.rawFile) {
    formData.append("image", image.rawFile);
  }

  return formData;
};

const normalizeDecimalInput = (value: unknown) =>
  typeof value === "string" ? value.trim().replace(",", ".") : value;

const offlineCashResourcePath = (resource: string) => {
  const paths: Record<string, string> = {
    "offline-cash-desks": "offline-cash/desks",
    "offline-cash-cashiers": "offline-cash/cashiers",
    "offline-cash-movements": "offline-cash/movements",
    "offline-cash-exchanges": "offline-cash/exchanges",
    "offline-cash-settings": "offline-cash/settings",
  };

  return paths[resource] || resource;
};

const sanitizeRatePayload = (data: Record<string, unknown>) => ({
  fromCountry: data.fromCountry,
  fromCurrency: data.fromCurrency,
  toCountry: data.toCountry,
  toCurrency: data.toCurrency,
  order: data.order === "" ? undefined : data.order,
  rateFromAmount: normalizeDecimalInput(data.rateFromAmount),
  rateToAmount: normalizeDecimalInput(data.rateToAmount),
  paymentMethodIds: data.paymentMethodIds ?? [],
  receiveMethodIds: data.receiveMethodIds ?? [],
  rounded: Boolean(data.rounded),
  showInQrBot: Boolean(data.showInQrBot),
  hiddenInMiniApp: Boolean(data.hiddenInMiniApp),
  offlineCashEnabled: Boolean(data.offlineCashEnabled),
  offlineCashSuspended: Boolean(data.offlineCashSuspended),
  offlineRoundingFromStep:
    data.offlineRoundingFromStep === ""
      ? undefined
      : data.offlineRoundingFromStep,
  offlineRoundingToStep:
    data.offlineRoundingToStep === "" ? undefined : data.offlineRoundingToStep,
  offlineCostRate: data.offlineCostRate === "" ? null : data.offlineCostRate,
  autoUpdateMode: data.autoUpdateMode || "AUTO",
  autoUpdateTime:
    data.autoUpdateMode === "DAILY" && typeof data.autoUpdateTime === "string"
      ? data.autoUpdateTime.trim()
      : null,
  maxRate:
    data.maxRate === "" || data.maxRate === undefined ? null : data.maxRate,
  roundingStep: data.roundingStep === "" ? undefined : data.roundingStep,
  exchangeMinAmount:
    data.exchangeMinAmount === "" ? undefined : data.exchangeMinAmount,
  ranges: Array.isArray(data.ranges)
    ? data.ranges.map((range) => {
        const source =
          range && typeof range === "object"
            ? (range as Record<string, unknown>)
            : {};

        return {
          minAmount: source.minAmount === "" ? undefined : source.minAmount,
          maxAmount: source.maxAmount === "" ? undefined : source.maxAmount,
          fromRate:
            source.fromRate === ""
              ? undefined
              : normalizeDecimalInput(source.fromRate ?? source.rateFromAmount),
          toRate:
            source.toRate === ""
              ? undefined
              : normalizeDecimalInput(source.toRate ?? source.rateToAmount),
          updateMode: source.updateMode === "ABSOLUTE" ? "ABSOLUTE" : "PERCENT",
          receiveMethodId: source.receiveMethodId || undefined,
        };
      })
    : [],
});

const sanitizeWithdrawPayload = (data: Record<string, unknown>) => ({
  ...(data.status !== undefined ? { status: data.status } : {}),
  ...(data.txHash !== undefined ? { txHash: data.txHash } : {}),
});

const sanitizeOfflineCashDeskPayload = (
  data: Record<string, unknown>,
  isCreate: boolean,
) => ({
  ...(isCreate ? { botId: data.botId } : {}),
  title: data.title,
  assignedCashierId: data.assignedCashierId || null,
  isActive: Boolean(data.isActive),
  isStopped: Boolean(data.isStopped),
  stoppedReason: data.stoppedReason || null,
  ...(isCreate
    ? {
        currencies: Array.isArray(data.currencies)
          ? data.currencies.filter(
              (currency) => typeof currency === "string" && currency.trim(),
            )
          : [],
      }
    : {}),
});

const sanitizeOfflineCashSettingsPayload = (data: Record<string, unknown>) => ({
  adminChatId: data.adminChatId || null,
  documentChatId: data.documentChatId || null,
  diditWorkflowId: data.diditWorkflowId || null,
  diditApplicationId: data.diditApplicationId || null,
  diditKycValidityDays: data.diditKycValidityDays ?? 0,
  ...(data.driveCredentials ? { driveCredentials: data.driveCredentials } : {}),
  driveSharedDriveId: data.driveSharedDriveId || null,
  driveFolderId: data.driveFolderId || null,
  driveExportEnabled: Boolean(data.driveExportEnabled),
  taxPercent: data.taxPercent ?? 0,
  reportCurrency: data.reportCurrency || null,
});

const sanitizeExchangeMethodPayload = (
  data: Record<string, unknown>,
  fallbackId?: string | number,
) => ({
  id: String(data.id ?? fallbackId ?? ""),
  type: data.type,
  title: data.title,
  titleEn: data.titleEn,
  titleTh: data.titleTh,
  titleZh: data.titleZh,
  description: data.description,
  descriptionEn: data.descriptionEn,
  descriptionTh: data.descriptionTh,
  descriptionZh: data.descriptionZh,
  time: data.time,
  timeEn: data.timeEn,
  timeTh: data.timeTh,
  timeZh: data.timeZh,
  icon: data.icon,
  order: data.order === "" ? undefined : data.order,
  isActive: data.isActive,
  rounded: Boolean(data.rounded),
});

const createOfficeFormData = (data: Record<string, unknown>) => {
  const formData = new FormData();
  const image = data.image as { rawFile?: File } | undefined;
  if (image?.rawFile) formData.append("image", image.rawFile);
  [
    "title",
    "titleEn",
    "address",
    "addressEn",
    "latitude",
    "longitude",
    "workStartTime",
    "workEndTime",
    "workTimeZone",
    "isOpen",
    "order",
  ].forEach((key) => {
    const value = data[key];
    if (value !== undefined && value !== null)
      formData.append(key, String(value));
  });
  return formData;
};

export const dataProvider = {
  getList: (resource, params) =>
    withErrorHandler(async () => {
      const { page = 1, perPage = 10 } = params.pagination || {};

      let response;
      if (resource === "admin" || resource === "bot-access-admins") {
        response = await apiInstance.get("admin", {
          params: {
            page: Number(page),
            limit: Number(perPage),
          },
        });
      } else if (resource === "users") {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            sortField: params.sort?.field,
            sortOrder: params.sort?.order,
            id: params.filter?.id,
            telegramId: params.filter?.telegramId,
            username: params.filter?.username,
            firstName: params.filter?.firstName,
            lastName: params.filter?.lastName,
            email: params.filter?.email,
            phone: params.filter?.phone,
            accountId: params.filter?.accountId,
            address: params.filter?.address,
            wallet: params.filter?.wallet,
            altunWallet: params.filter?.altunWallet,
            referralCode: params.filter?.referralCode,
            inviterCode: params.filter?.inviterCode,
            diditStatus: params.filter?.diditStatus,
            role: params.filter?.role,
            status: params.filter?.status,
            verify: params.filter?.verify,
            startVerify: params.filter?.startVerify,
            verifyAddress: params.filter?.verifyAddress,
            verifyPassport: params.filter?.verifyPassport,
            search: params.filter?.search,
          },
        });
      } else if (resource === "transactions") {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            id: params.filter?.id,
            userId: params.filter?.userId,
            telegramId: params.filter?.telegramId,
            username: params.filter?.username,
            type: params.filter?.type,
          },
        });
      } else if (resource === "exchange") {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            id: params.filter?.id,
            userId: params.filter?.userId,
            telegramId: params.filter?.telegramId,
            username: params.filter?.username,
            phone: params.filter?.phone,
            type: params.filter?.type,
            statusExchange: params.filter?.statusExchange,
          },
        });
      } else if (resource === "payout") {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            id: "",
            currency: CURRENCIES.RUB,
          },
        });
      } else if (resource === "rates") {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            fromCurrency: params.filter?.fromCurrency,
            toCurrency: params.filter?.toCurrency,
          },
        });
      } else if (
        resource === "telegram-messages" ||
        resource === "telegram-buttons"
      ) {
        response = await apiInstance.get(`admin/${resource}`, {
          params: {
            page: Number(page),
            limit: Number(perPage),
            key: params.filter?.key,
            search: params.filter?.search,
          },
        });
      } else {
        response = await apiInstance.get(
          `/admin/${offlineCashResourcePath(resource)}`,
          {
            params: {
              page: Number(page),
              limit: Number(perPage),
              ...params.filter,
            },
          },
        );
      }

      const data = getResponseList(response.data).map((record) =>
        normalizeResourceRecord(resource, record),
      );

      const filteredData =
        resource === "bot-access-admins"
          ? data.filter(
              (record) => record.role === "ADMIN" || record.role === "OPERATOR",
            )
          : data;

      return {
        data: filteredData,
        total:
          resource === "bot-access-admins"
            ? filteredData.length
            : getResponseTotal(response.data, filteredData.length),
      };
    }),

  getOne: (resource, params) =>
    withErrorHandler(async () => {
      let response;
      if (resource === "admin") {
        response = await apiInstance.get(`admin/${params.id}`);
      } else if (resource === "users") {
        response = await apiInstance.get(
          `admin/${resource}/by-id/${params.id}`,
        );
      } else if (resource === "balance") {
        response = await apiInstance.get(`/admin/${resource}`);
      } else {
        response = await apiInstance.get(
          `admin/${offlineCashResourcePath(resource)}/${params.id}`,
        );
      }

      return { data: normalizeResourceRecord(resource, response.data) };
    }),

  update: (resource, params) =>
    withErrorHandler(async () => {
      const { id, data } = params;

      if (data.phone) {
        data.phone = String(data.phone);
      }

      if (data.accountId) {
        data.accountId = String(data.accountId);
      }

      const payload =
        resource === "telegram-messages" || resource === "telegram-buttons"
          ? sanitizeTelegramPayload(data)
          : resource === "rates"
            ? sanitizeRatePayload(data)
            : resource === "exchange-methods"
              ? sanitizeExchangeMethodPayload(data, id)
              : resource === "offices"
                ? createOfficeFormData(data)
                : resource === "telegram-bots"
                  ? sanitizeTelegramBotPayload(data)
                  : resource === "qr-bot-staff"
                    ? sanitizeQrBotStaffPayload(data)
                    : resource === "telegram-posts"
                      ? createTelegramPostFormData(data)
                      : resource === "exchange-api-accounts"
                        ? sanitizeExchangeApiAccountPayload(data)
                        : resource === "external-payment-services"
                          ? sanitizeExternalPaymentServicePayload(data)
                          : resource === "external-payment-partners"
                            ? sanitizeExternalPaymentPartnerPayload(data)
                            : resource === "withdraw"
                              ? sanitizeWithdrawPayload(data)
                              : resource === "offline-cash-desks"
                                ? sanitizeOfflineCashDeskPayload(data, false)
                                : resource === "offline-cash-settings"
                                  ? sanitizeOfflineCashSettingsPayload(data)
                                  : data;

      const url =
        resource === "admin"
          ? `/admin/${id}`
          : `/admin/${offlineCashResourcePath(resource)}/${id}`;
      const response = await apiInstance.put(url, payload);

      return { data: normalizeResourceRecord(resource, response.data) };
    }),

  create: (resource, params) =>
    withErrorHandler(async () => {
      const data =
        resource === "rates"
          ? sanitizeRatePayload(params.data)
          : resource === "exchange-methods"
            ? sanitizeExchangeMethodPayload(params.data)
            : resource === "offices"
              ? createOfficeFormData(params.data)
              : resource === "telegram-bots"
                ? sanitizeTelegramBotPayload(params.data)
                : resource === "qr-bot-staff"
                  ? sanitizeQrBotStaffPayload(params.data)
                  : resource === "telegram-posts"
                    ? createTelegramPostFormData(params.data)
                    : resource === "exchange-api-accounts"
                      ? sanitizeExchangeApiAccountPayload(params.data)
                      : resource === "external-payment-services"
                        ? sanitizeExternalPaymentServicePayload(params.data)
                        : resource === "external-payment-partners"
                          ? sanitizeExternalPaymentPartnerPayload(params.data)
                          : resource === "offline-cash-desks"
                            ? sanitizeOfflineCashDeskPayload(params.data, true)
                            : params.data;
      const url =
        resource === "admin"
          ? "/admin"
          : `/admin/${params.data.url ? params.data.url : offlineCashResourcePath(resource)}`;
      const response = await apiInstance.post(url, data);

      return { data: normalizeResourceRecord(resource, response.data) };
    }),

  getMany: (resource, params) =>
    withErrorHandler(async () => {
      const { ids } = params;

      if (resource === "admin") {
        const responses = await Promise.all(
          ids.map((id) => apiInstance.get(`/admin/${id}`)),
        );
        const data = responses.map((response) =>
          normalizeResourceRecord(resource, response.data),
        );

        return { data };
      }

      if (resource === "users") {
        const responses = await Promise.all(
          ids.map((id) => apiInstance.get(`/admin/users/by-id/${id}`)),
        );
        const data = responses.map((response) =>
          normalizeResourceRecord(resource, response.data),
        );

        return { data };
      }

      if (resource === "bot-access-admins") {
        const response = await apiInstance.get("/admin");
        const data = getResponseList(response.data)
          .map((record) => normalizeResourceRecord(resource, record))
          .filter(
            (record) =>
              ids.includes(record.id) &&
              (record.role === "ADMIN" || record.role === "OPERATOR"),
          );
        return { data };
      }

      if (resource === "exchange-methods") {
        const response = await apiInstance.get(`/admin/${resource}`, {
          params: { limit: 1000 },
        });
        const data = getResponseList(response.data)
          .map((record) => normalizeResourceRecord(resource, record))
          .filter((record) => ids.includes(record.id));

        return { data };
      }

      if (
        resource === "telegram-bots" ||
        resource === "qr-bot-staff" ||
        resource === "offline-cash-cashiers" ||
        resource === "exchange-api-accounts" ||
        resource === "external-payment-services" ||
        resource === "external-payment-partners"
      ) {
        const response = await apiInstance.get(
          `/admin/${offlineCashResourcePath(resource)}`,
          {
            params: { limit: 1000 },
          },
        );
        const data = getResponseList(response.data)
          .map((record) => normalizeResourceRecord(resource, record))
          .filter((record) => ids.includes(record.id));

        return { data };
      }

      const response = await apiInstance.get(`/admin/${resource}/many`, {
        params: { ids },
      });
      const data = getResponseList(response.data).map((record) =>
        normalizeResourceRecord(resource, record),
      );

      return { data };
    }),
  getManyReference: (resource, params) =>
    withErrorHandler(async () => {
      const { page = 1, perPage = 10 } = params.pagination || {};

      const response = await apiInstance.get(`/admin/${resource}`, {
        params: {
          page,
          limit: perPage,
          ...params.filter,
        },
      });
      const data = getResponseList(response.data).map((record) =>
        normalizeResourceRecord(resource, record),
      );

      return {
        data,
        total: getResponseTotal(response.data, data.length),
      };
    }),

  updateMany: () => Promise.reject("Not implemented"),
  delete: (resource, params) =>
    withErrorHandler(async () => {
      if (resource === "telegram-messages" || resource === "telegram-buttons") {
        throw new Error("Удаление запрещено");
      }

      const { id } = params;
      const url =
        resource === "admin"
          ? `/admin/${id}`
          : `/admin/${offlineCashResourcePath(resource)}/${id}`;
      const response = await apiInstance.delete(url);

      return { data: normalizeResourceRecord(resource, response.data) };
    }),
  deleteMany: (resource, params) =>
    withErrorHandler(async () => {
      if (resource === "telegram-messages" || resource === "telegram-buttons") {
        throw new Error("Удаление запрещено");
      }

      const { ids } = params; // массив id для удаления
      await apiInstance.delete(`/admin/${resource}`, { data: { ids } });
      return { data: ids }; // возвращаем удалённые id
    }),
} as DataProvider;
