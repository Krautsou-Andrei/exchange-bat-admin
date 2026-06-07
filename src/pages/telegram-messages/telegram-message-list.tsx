import { Datagrid, EditButton, List, TextField, TextInput } from "react-admin";

const filters = [<TextInput source="key" label="Key" key="key" />];

export const TelegramMessageList = () => (
  <List filters={filters} perPage={25}>
    <Datagrid rowClick="edit">
      <TextField source="key" label="Key" />
      <TextField source="label" label="Label" />
      <TextField source="text" label="Text" />
      <EditButton />
    </Datagrid>
  </List>
);
