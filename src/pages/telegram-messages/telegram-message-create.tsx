import { Create, SimpleForm, TextInput } from "react-admin";

export const TelegramMessageCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="key" label="Key" required fullWidth />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text RU" multiline minRows={8} required fullWidth />
      <TextInput source="textEn" label="Text EN" multiline minRows={8} fullWidth />
      <TextInput source="textTh" label="Text TH" multiline minRows={8} fullWidth />
      <TextInput source="textZh" label="Text ZH" multiline minRows={8} fullWidth />
    </SimpleForm>
  </Create>
);
