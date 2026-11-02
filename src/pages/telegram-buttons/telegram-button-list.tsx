import { Datagrid, List, TextField, TextInput } from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { CommonToolbar } from "@/features/commonToolbar";

const filters = [
  <TextInput source="key" label="Key" key="key" />,
  <TextInput source="search" label="Поиск по тексту" key="search" />,
];

export const TelegramButtonList = () => (
  <List filters={filters} perPage={25} actions={<CommonToolbar haveFilters />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="key" label="Key" />
      <TextField source="label" label="Label" />
      <TextField source="text" label="Text RU" />
      <TextField source="textEn" label="Text EN" />
      <TextField source="textTh" label="Text TH" />
      <TextField source="textZh" label="Text ZH" />
      <TextField source="url" label="URL" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
