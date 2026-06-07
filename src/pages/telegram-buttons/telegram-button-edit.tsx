import { Edit, SimpleForm, TextInput } from "react-admin";

export const TelegramButtonEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextInput source="key" label="Key" fullWidth />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text" required fullWidth />
      <TextInput source="url" label="URL" required fullWidth />
    </SimpleForm>
  </Edit>
);
