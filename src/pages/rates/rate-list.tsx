import {
  BooleanField,
  Datagrid,
  FunctionField,
  List,
  TextField,
  TextInput,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { RatesExcelToolbar } from "./rates-excel-toolbar";

const filters = [
  <TextInput source="fromCurrency" label="From currency" key="fromCurrency" />,
  <TextInput source="toCurrency" label="To currency" key="toCurrency" />,
];

export const RateList = () => (
  <List filters={filters} perPage={25} actions={<RatesExcelToolbar />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="id" label="ID" />
      <TextField source="fromCountry" label="From country" />
      <TextField source="fromCurrency" label="From currency" />
      <TextField source="toCountry" label="To country" />
      <TextField source="toCurrency" label="To currency" />
      <TextField source="order" label="Order" />
      <FunctionField
        label="Rate"
        render={(record) =>
          `${record.rateFromAmount ?? 1} ${record.fromCurrency} = ${record.rateToAmount ?? record.rate} ${record.toCurrency}`
        }
      />
      <TextField source="exchangeMinAmount" label="Min exchange" />
      <BooleanField source="showInQrBot" label="QR bot" />
      <BooleanField source="hiddenInMiniApp" label="Hidden mini app" />
      <BooleanField source="offlineCashEnabled" label="Офлайн-касса" />
      <BooleanField source="offlineCashSuspended" label="Оффлайн остановлен" />
      <FunctionField
        label="Автообновление"
        render={(record) =>
          [
            record.autoUpdateMode === "MANUAL"
              ? "Только вручную"
              : record.autoUpdateMode === "DAILY"
                ? `Раз в день ${record.autoUpdateTime ?? ""}`
                : "Авто",
            record.maxRate ? `макс. ${record.maxRate}` : null,
          ]
            .filter(Boolean)
            .join(", ")
        }
      />
      <FunctionField
        label="Ranges"
        render={(record) =>
          record.ranges
            ?.map(
              (range: {
                minAmount?: number | null;
                maxAmount?: number | null;
                rateFromAmount?: string;
                rateToAmount?: string;
                updateMode?: string;
                receiveMethodId?: string | null;
              }) =>
                `${range.minAmount ?? "any"}-${range.maxAmount ?? "any"}: ${range.rateFromAmount ?? record.rateFromAmount}/${range.rateToAmount ?? record.rateToAmount} (${range.updateMode === "ABSOLUTE" ? "значение" : "проценты"})${range.receiveMethodId ? ` (${range.receiveMethodId})` : ""}`,
            )
            .join("; ")
        }
      />
      <AdminEditButton />
    </Datagrid>
  </List>
);
