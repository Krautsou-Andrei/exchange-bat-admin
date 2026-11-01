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

import apiInstance from "@/api/axiosInstance";

const fileName = () =>
  `users-${new Date().toISOString().slice(0, 10)}.xlsx`;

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

export const UserToolbar = () => {
  const notify = useNotify();
  const { filterValues } = useListContext();
  const [isExporting, setIsExporting] = useState(false);

  const exportUsers = async () => {
    if (isExporting) return;

    try {
      setIsExporting(true);
      const response = await apiInstance.get("/admin/users/export", {
        params: filterValues,
        responseType: "blob",
      });

      if (!(response.data instanceof Blob) || response.data.size === 0) {
        throw new Error("Сервер вернул пустой файл");
      }

      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName();
      document.body.append(link);
      link.click();
      window.setTimeout(() => {
        link.remove();
        URL.revokeObjectURL(url);
      }, 60_000);
      notify("Excel-файл подготовлен к загрузке", { type: "success" });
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
