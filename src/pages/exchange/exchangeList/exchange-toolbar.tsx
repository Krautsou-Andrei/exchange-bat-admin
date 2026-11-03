import FileDownloadIcon from "@mui/icons-material/FileDownload";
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
  `exchanges-${new Date().toISOString().slice(0, 10)}.xlsx`;

export const ExchangeToolbar = () => {
  const notify = useNotify();
  const { filterValues } = useListContext();

  const exportExchanges = async () => {
    try {
      const response = await apiInstance.get("/admin/exchange/export", {
        params: filterValues,
        responseType: "blob",
      });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName();
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Не удалось выгрузить обмены",
        { type: "error" },
      );
    }
  };

  return (
    <TopToolbar sx={{ display: "flex", alignItems: "center" }}>
      <FilterButton />
      <CreateButton />
      <Button label="Выгрузить Excel" onClick={exportExchanges}>
        <FileDownloadIcon />
      </Button>
    </TopToolbar>
  );
};
