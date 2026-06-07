import { Create, SimpleForm, TextInput } from "react-admin";

export const TelegramButtonCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="key" label="Key" required fullWidth />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text" required fullWidth />
      <TextInput source="url" label="URL" required fullWidth />
    </SimpleForm>
  </Create>
);
