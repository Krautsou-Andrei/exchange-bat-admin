import {
  Button,
  Datagrid,
  FunctionField,
  List,
  NumberField,
  SelectInput,
  TextField,
  TextInput,
  useNotify,
} from "react-admin";
import { useState } from "react";
import DownloadIcon from "@mui/icons-material/Download";

import apiInstance from "@/api/axiosInstance";

const exchangeFilters = [
  <TextInput key="deskId" source="deskId" label="ID кассы" />, 
  <TextInput key="cashierId" source="cashierId" label="ID кассира" />,
  <SelectInput
    key="status"
    source="status"
    label="Статус"
    choices={[
      { id: "DRAFT", name: "Черновик" },
      { id: "KYC_PENDING", name: "KYC" },
      { id: "KYC_APPROVED", name: "KYC одобрен" },
      { id: "APPROVED", name: "Одобрена" },
      { id: "COMPLETED", name: "Завершена" },
      { id: "CANCELED", name: "Отменена" },
      { id: "REJECTED", name: "Отклонена" },
    ]}
  />,
];

const OfflineCashExportButton = () => {
  const notify = useNotify();
  const [loading, setLoading] = useState(false);
  const download = async () => {
    try {
      setLoading(true);
      const response = await apiInstance.get("/admin/offline-cash/exchanges/export", { responseType: "blob" });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = "offline-exchanges.xlsx";
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      notify("Не удалось выгрузить отчёт", { type: "error" });
    } finally {
      setLoading(false);
    }
  };
  return <Button label="Выгрузить Excel" onClick={download} disabled={loading} startIcon={<DownloadIcon />} />;
};

export const OfflineCashMovementList = () => (
  <List perPage={25}>
    <Datagrid bulkActionButtons={false}>
      <TextField source="id" label="ID" />
      <TextField source="desk.title" label="Касса" />
      <TextField source="type" label="Тип" />
      <TextField source="status" label="Статус" />
      <NumberField source="amount" label="Сумма" />
      <TextField source="currency" label="Валюта" />
      <TextField source="reason" label="Причина" />
      <TextField source="createdAt" label="Создано" />
    </Datagrid>
  </List>
);

export const OfflineCashExchangeList = () => (
  <List perPage={25} filters={exchangeFilters} actions={<OfflineCashExportButton />}>
    <Datagrid bulkActionButtons={false}>
      <TextField source="id" label="ID сделки" />
      <TextField source="desk.title" label="Касса" />
      <TextField source="cashier.displayName" label="Кассир" />
      <TextField source="status" label="Статус" />
      <FunctionField
        label="Отдаёт"
        render={(record) => `${record.fromAmount} ${record.fromCurrency}`}
      />
      <FunctionField
        label="Получает"
        render={(record) => `${record.toAmount} ${record.toCurrency}`}
      />
      <TextField source="kycStatus" label="KYC" />
      <NumberField source="margin" label="Маржа" />
      <NumberField source="taxAmount" label="Налог" />
      <NumberField source="netProfit" label="Чистая прибыль" />
      <TextField source="createdAt" label="Создано" />
    </Datagrid>
  </List>
);
