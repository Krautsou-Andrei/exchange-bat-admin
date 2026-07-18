import FileDownloadIcon from "@mui/icons-material/FileDownload";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import { useRef } from "react";
import {
  Button,
  CreateButton,
  FilterButton,
  TopToolbar,
  useNotify,
  useRefresh,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

export const RatesExcelToolbar = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const notify = useNotify();
  const refresh = useRefresh();

  const handleExport = async () => {
    try {
      const response = await apiInstance.get("/admin/rates/export", {
        responseType: "blob",
      });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "rates.xlsx";
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      notify(error instanceof Error ? error.message : "Не удалось выгрузить курс", {
        type: "error",
      });
    }
  };

  const handleImport = async (file?: File) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      const { data } = await apiInstance.post("/admin/rates/import", formData);
      notify(
        `Курсы загружены: создано ${data.created}, обновлено ${data.updated}`,
        { type: "success" },
      );
      refresh();
    } catch (error) {
      notify(error instanceof Error ? error.message : "Не удалось загрузить курс", {
        type: "error",
      });
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <TopToolbar sx={{ display: "flex", alignItems: "center" }}>
      <FilterButton />
      <CreateButton />
      <Button label="Выгрузить Excel" onClick={handleExport}>
        <FileDownloadIcon />
      </Button>
      <Button label="Загрузить Excel" onClick={() => inputRef.current?.click()}>
        <FileUploadIcon />
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        hidden
        onChange={(event) => void handleImport(event.target.files?.[0])}
      />
    </TopToolbar>
  );
};
