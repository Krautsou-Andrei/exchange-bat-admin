import {
  Datagrid,
  FunctionField,
  List,
  TextField,
  TextInput,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { CommonToolbar } from "@/features/commonToolbar";

const filters = [
  <TextInput source="fromCurrency" label="From currency" key="fromCurrency" />,
  <TextInput source="toCurrency" label="To currency" key="toCurrency" />,
];

export const RateList = () => (
  <List
    filters={filters}
    perPage={25}
    actions={<CommonToolbar haveCreate haveFilters />}
  >
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="id" label="ID" />
      <TextField source="fromCountry" label="From country" />
      <TextField source="fromCurrency" label="From currency" />
      <TextField source="toCountry" label="To country" />
      <TextField source="toCurrency" label="To currency" />
      <TextField source="exchangeMinAmount" label="Min exchange" />
      <FunctionField
        label="Ranges"
        render={(record) =>
          record.ranges
            ?.map(
              (range: {
                minAmount?: number | null;
                maxAmount?: number | null;
                fromRate: string;
                toRate: string;
              }) =>
                `${range.minAmount ?? "any"}-${range.maxAmount ?? "any"}: ${range.fromRate}/${range.toRate}`,
            )
            .join("; ")
        }
      />
      <AdminEditButton />
    </Datagrid>
  </List>
);
