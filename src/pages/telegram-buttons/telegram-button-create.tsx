import { Create, SimpleForm, TextInput } from "react-admin";

export const TelegramButtonCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="key" label="Key" required fullWidth />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text RU" required fullWidth />
      <TextInput source="textEn" label="Text EN" fullWidth />
      <TextInput source="textTh" label="Text TH" fullWidth />
      <TextInput source="textZh" label="Text ZH" fullWidth />
      <TextInput source="url" label="URL" required fullWidth />
    </SimpleForm>
  </Create>
);
