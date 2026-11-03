import {
  BooleanField,
  Datagrid,
  List,
  NumberField,
  TextField,
  TextInput,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { CommonToolbar } from "@/features/commonToolbar";

const filters = [<TextInput source="search" label="Поиск" key="search" />];

export const QrExchangeWalletList = () => (
  <List
    filters={filters}
    perPage={25}
    actions={<CommonToolbar haveCreate haveFilters />}
  >
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="exchange" label="Биржа" />
      <TextField source="wallet" label="Кошелёк" />
      <NumberField source="order" label="Порядок" />
      <BooleanField source="isActive" label="Активен" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
