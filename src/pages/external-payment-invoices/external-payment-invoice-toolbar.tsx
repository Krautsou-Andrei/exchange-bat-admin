import FileDownloadIcon from "@mui/icons-material/FileDownload";
import {
  Button,
  FilterButton,
  TopToolbar,
  useListContext,
  useNotify,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

const buildExportFileName = () =>
  `external-payments-${new Date().toISOString().slice(0, 10)}.xlsx`;

export const ExternalPaymentInvoiceToolbar = () => {
  const notify = useNotify();
  const { filterValues } = useListContext();

  const handleExport = async () => {
    try {
      const response = await apiInstance.get(
        "/admin/external-payment-invoices/export",
        {
          params: filterValues,
          responseType: "blob",
        },
      );
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = buildExportFileName();
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось выгрузить внешние платежи",
        { type: "error" },
      );
    }
  };

  return (
    <TopToolbar sx={{ display: "flex", alignItems: "center" }}>
      <FilterButton />
      <Button label="Выгрузить Excel" onClick={handleExport}>
        <FileDownloadIcon />
      </Button>
    </TopToolbar>
  );
};
