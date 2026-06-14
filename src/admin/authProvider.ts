import { ACCESS_TOKEN } from "@/model/consts/common";

import apiInstance from "@/api/axiosInstance";

import type { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

type TelegramWindow = Window & {
  Telegram?: {
    WebApp?: {
      initData?: string;
      ready?: () => void;
      expand?: () => void;
    };
  };
};

const getTelegramInitData = () =>
  (window as TelegramWindow).Telegram?.WebApp?.initData || "";

const prepareTelegramMiniApp = () => {
  const webApp = (window as TelegramWindow).Telegram?.WebApp;

  webApp?.ready?.();
  webApp?.expand?.();
};

const saveToken = (token: string) => {
  localStorage.setItem(ACCESS_TOKEN, token);
};

export const ADMIN_TELEGRAM_AUTH_TOKEN = "adminTelegramAuthToken";

const loginByTelegramInitData = async () => {
  const initData = getTelegramInitData();

  if (!initData) {
    return false;
  }

  const { data } = await apiInstance.post<{ token: string }>(
    "/auth/login-admin-telegram",
    { initData },
  );

  saveToken(data.token);

  return true;
};

const authProvider = {
  login: async ({
    username,
    password,
    authToken,
    initData,
  }: {
    username?: string;
    password?: string;
    authToken?: string;
    initData?: string;
  }) => {
    try {
      if (initData) {
        const { data } = await apiInstance.post<{ token: string }>(
          "/auth/login-admin-telegram",
          { initData },
        );
        saveToken(data.token);
        return Promise.resolve();
      }

      if (authToken) {
        const { data } = await apiInstance.post<{ token: string }>(
          "/auth/admin/telegram/exchange",
          { authToken },
        );
        saveToken(data.token);
        localStorage.removeItem(ADMIN_TELEGRAM_AUTH_TOKEN);
        return Promise.resolve();
      }

      const { data } = await apiInstance.post<{ token: string }>(
        "/auth/login-admin",
        {
          username,
          password,
        },
      );
      saveToken(data.token);
      return Promise.resolve();
    } catch {
      return Promise.reject(new Error("Invalid admin credentials"));
    }
  },

  logout: () => {
    localStorage.removeItem(ACCESS_TOKEN);
    return Promise.resolve();
  },

  checkAuth: async () => {
    prepareTelegramMiniApp();

    let token = localStorage.getItem(ACCESS_TOKEN);

    if (!token) {
      try {
        const loggedIn = await loginByTelegramInitData();
        token = localStorage.getItem(ACCESS_TOKEN);

        if (!loggedIn || !token) {
          return Promise.reject();
        }
      } catch {
        return Promise.reject();
      }
    }

    try {
      await apiInstance.get("/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return Promise.resolve();
    } catch {
      localStorage.removeItem(ACCESS_TOKEN);
      return Promise.reject();
    }
  },

  checkError: (error: { status: number }) => {
    if (error.status === 401 || error.status === 403) {
      localStorage.removeItem(ACCESS_TOKEN);
      return Promise.reject();
    }
    return Promise.resolve();
  },

  getPermissions: async () => {
    await authProvider.checkAuth();

    const token = localStorage.getItem(ACCESS_TOKEN);
    if (!token) {
      return Promise.reject();
    }

    try {
      const { data } = await apiInstance.get<{ role: ADMIN_ROLES; id: string }>(
        "/auth/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      return Promise.resolve({ role: data.role, id: data.id });
    } catch {
      return Promise.reject();
    }
  },
};

export default authProvider;
