import { useState, type FormEvent } from "react";
import { TextField } from "@mui/material";
import { Button, useLogin, useNotify } from "react-admin";
import apiInstance from "@/api/axiosInstance";
import { ADMIN_TELEGRAM_AUTH_TOKEN } from "./authProvider";

export const LoginPage = () => {
  const login = useLogin();
  const notify = useNotify();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [telegramAuthToken, setTelegramAuthToken] = useState(
    localStorage.getItem(ADMIN_TELEGRAM_AUTH_TOKEN) || "",
  );
  const [isLoading, setIsLoading] = useState(false);

  const submitPasswordLogin = async (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      await login({ username, password });
    } catch {
      notify("Invalid admin credentials", { type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const startTelegramLogin = async () => {
    setIsLoading(true);

    try {
      const { data } = await apiInstance.post<{
        authToken: string;
        botUrl: string;
      }>("/auth/admin/telegram/start");

      localStorage.setItem(ADMIN_TELEGRAM_AUTH_TOKEN, data.authToken);
      setTelegramAuthToken(data.authToken);
      window.open(data.botUrl, "_blank");
    } catch {
      notify("Telegram login start failed", { type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const checkTelegramLogin = async () => {
    const authToken =
      telegramAuthToken || localStorage.getItem(ADMIN_TELEGRAM_AUTH_TOKEN);

    if (!authToken) {
      notify("Start Telegram login first", { type: "warning" });
      return;
    }

    setIsLoading(true);

    try {
      await login({ authToken });
    } catch {
      notify("Telegram authorization is not confirmed", { type: "error" });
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
          <Button
            type="submit"
            label="Login"
            variant="contained"
            disabled={isLoading}
          />
        </form>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5">
          <Button
            type="button"
            label="Authorize via Telegram"
            variant="outlined"
            disabled={isLoading}
            onClick={startTelegramLogin}
          />
          <Button
            type="button"
            label="Check authorization"
            variant="contained"
            disabled={isLoading || !telegramAuthToken}
            onClick={checkTelegramLogin}
          />
        </div>
      </section>
    </main>
  );
};
