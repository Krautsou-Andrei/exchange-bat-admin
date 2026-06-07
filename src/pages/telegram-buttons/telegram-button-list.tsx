import { Datagrid, EditButton, List, TextField, TextInput } from "react-admin";

const filters = [<TextInput source="key" label="Key" key="key" />];

export const TelegramButtonList = () => (
  <List filters={filters} perPage={25}>
    <Datagrid rowClick="edit">
      <TextField source="key" label="Key" />
      <TextField source="label" label="Label" />
      <TextField source="text" label="Text" />
      <TextField source="url" label="URL" />
      <EditButton />
    </Datagrid>
  </List>
);
