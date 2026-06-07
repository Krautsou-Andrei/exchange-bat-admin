import { Edit, SimpleForm, TextInput } from "react-admin";

export const TelegramMessageEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextInput source="key" label="Key" fullWidth />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text" multiline minRows={8} fullWidth />
    </SimpleForm>
  </Edit>
);
