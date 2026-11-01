import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { useState } from "react";
import {
  Button,
  CreateButton,
  FilterButton,
  TopToolbar,
  useListContext,
  useNotify,
} from "react-admin";

import { BASE_API_URL } from "@/model/consts/common";

import apiInstance from "@/api/axiosInstance";

const fileName = () => `users-${new Date().toISOString().slice(0, 10)}.xlsx`;

type TelegramWebAppWithDownload = {
  downloadFile?: (
    params: { url: string; file_name: string },
    callback: (accepted: boolean) => void,
  ) => void;
};

const exportErrorMessage = async (error: unknown) => {
  const response =
    error && typeof error === "object" && "response" in error
      ? (error as { response?: { data?: unknown } }).response
      : undefined;

  if (response?.data instanceof Blob) {
    try {
      const payload = JSON.parse(await response.data.text()) as {
        message?: unknown;
      };

      if (typeof payload.message === "string") {
        return payload.message;
      }
    } catch {
      // A binary response is not an API error payload.
    }
  }

  return error instanceof Error
    ? error.message
    : "Не удалось выгрузить пользователей";
};

const triggerBrowserDownload = (url: string, name: string) => {
  const link = document.createElement("a");

  link.href = url;
  link.download = name;
  link.target = "_blank";
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
};

const triggerTelegramDownload = (url: string, name: string) => {
  const telegramWebApp = window.Telegram?.WebApp as
    | TelegramWebAppWithDownload
    | undefined;

  if (!telegramWebApp?.downloadFile) {
    return undefined;
  }

  return new Promise<boolean>((resolve, reject) => {
    try {
      telegramWebApp.downloadFile?.({ url, file_name: name }, (accepted) =>
        resolve(accepted),
      );
    } catch (error) {
      reject(error);
    }
  });
};

export const UserToolbar = () => {
  const notify = useNotify();
  const { filterValues } = useListContext();
  const [isExporting, setIsExporting] = useState(false);

  const exportUsers = async () => {
    if (isExporting) return;

    try {
      setIsExporting(true);
      const response = await apiInstance.get<{ token?: unknown }>(
        "/admin/users/export-link",
        {
          params: filterValues,
        },
      );
      const token = response.data.token;

      if (typeof token !== "string") {
        throw new Error("Сервер не подготовил ссылку на файл");
      }

      const name = fileName();
      const url = `${BASE_API_URL}/api/admin/users/export/download/${token}`;
      const telegramResult = await triggerTelegramDownload(url, name);

      if (telegramResult === false) {
        notify("Загрузка файла отменена", { type: "info" });
        return;
      }

      if (telegramResult === undefined) {
        triggerBrowserDownload(url, name);
      }

      notify("Началась загрузка Excel-файла", { type: "success" });
    } catch (error) {
      notify(await exportErrorMessage(error), { type: "error" });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <TopToolbar sx={{ alignItems: "center", display: "flex" }}>
      <FilterButton />
      <CreateButton />
      <Button
        label={isExporting ? "Подготавливается Excel" : "Выгрузить Excel"}
        onClick={exportUsers}
        disabled={isExporting}
      >
        <FileDownloadIcon />
      </Button>
    </TopToolbar>
  );
};
