import { Datagrid, List, TextField, TextInput } from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

const filters = [<TextInput source="key" label="Key" key="key" />];

export const TelegramButtonList = () => (
  <List filters={filters} perPage={25} actions={<CommonToolbar haveFilters />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="key" label="Key" />
      <TextField source="label" label="Label" />
      <TextField source="text" label="Text" />
      <TextField source="url" label="URL" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
