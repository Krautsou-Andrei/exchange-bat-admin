import { Button, TextField } from "@mui/material";
import { type FormEvent, useEffect, useState } from "react";
import { useLogin, useNotify } from "react-admin";

import apiInstance from "@/api/axiosInstance";

import { ADMIN_TELEGRAM_AUTH_TOKEN } from "./authProvider";

type TelegramWindow = Window & {
  Telegram?: {
    WebApp?: {
      initData?: string;
      ready?: () => void;
      expand?: () => void;
    };
  };
};

export const LoginPage = () => {
  const login = useLogin();
  const notify = useNotify();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [telegramAuthToken, setTelegramAuthToken] = useState(
    localStorage.getItem(ADMIN_TELEGRAM_AUTH_TOKEN) || "",
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const webApp = (window as TelegramWindow).Telegram?.WebApp;
    const initData = webApp?.initData;

    if (!initData) {
      return;
    }

    webApp?.ready?.();
    webApp?.expand?.();
    setIsLoading(true);

    login({ initData }).catch(() => {
      notify("Telegram authorization failed", {
        type: "error",
        messageArgs: { _: "Не удалось авторизоваться через Telegram" },
      });
      setIsLoading(false);
    });
  }, [login, notify]);

  const submitPasswordLogin = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await login({ username, password });
    } catch {
      notify("Invalid admin credentials", {
        type: "error",
        messageArgs: { _: "Неверный логин или пароль" },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const startTelegramLogin = async () => {
    setIsLoading(true);
    const telegramWindow = window.open("about:blank", "_blank");

    try {
      const { data } = await apiInstance.post<{
        authToken: string;
        botUrl: string;
      }>("/auth/admin/telegram/start");

      localStorage.setItem(ADMIN_TELEGRAM_AUTH_TOKEN, data.authToken);
      setTelegramAuthToken(data.authToken);
      if (telegramWindow) {
        telegramWindow.location.href = data.botUrl;
      } else {
        window.location.assign(data.botUrl);
      }
    } catch {
      telegramWindow?.close();
      notify("Telegram login start failed", {
        type: "error",
        messageArgs: { _: "Не удалось начать авторизацию через Telegram" },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const checkTelegramLogin = async () => {
    const authToken =
      telegramAuthToken || localStorage.getItem(ADMIN_TELEGRAM_AUTH_TOKEN);

    if (!authToken) {
      notify("Start Telegram login first", {
        type: "warning",
        messageArgs: { _: "Сначала начните авторизацию через Telegram" },
      });

      return;
    }

    setIsLoading(true);

    try {
      await login({ authToken });
    } catch {
      localStorage.removeItem(ADMIN_TELEGRAM_AUTH_TOKEN);
      setTelegramAuthToken("");
      notify("Telegram authorization is not confirmed", {
        type: "error",
        messageArgs: { _: "Авторизация в Telegram ещё не подтверждена" },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111827] px-4 text-white">
      <section className="w-full max-w-[380px] rounded-lg border border-white/10 bg-[#1f2937] p-5">
        <h1 className="mb-5 text-xl font-semibold">Admin</h1>

        <form onSubmit={submitPasswordLogin} className="flex flex-col gap-3">
          <TextField
            label="Login"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            fullWidth
          />
          <Button type="submit" variant="contained" disabled={isLoading}>
            Login
          </Button>
        </form>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
          {!telegramAuthToken && (
            <Button
              type="button"
              variant="outlined"
              disabled={isLoading}
              onClick={startTelegramLogin}
            >
              Authorize via Telegram
            </Button>
          )}
          {telegramAuthToken && (
            <Button
              type="button"
              variant="contained"
              disabled={isLoading || !telegramAuthToken}
              onClick={checkTelegramLogin}
            >
              Check authorization
            </Button>
          )}
        </div>
      </section>
    </main>
  );
};
