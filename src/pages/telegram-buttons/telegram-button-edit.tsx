import { Edit, SimpleForm, TextInput } from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const TelegramButtonEdit = () => (
  <Edit
    mutationMode="pessimistic"
    redirect="list"
    transform={(data) => {
      return {
        key: data.key,
        label: data.label,
        text: data.text,
        textEn: data.textEn,
        textTh: data.textTh,
        textZh: data.textZh,
        url: data.url,
      };
    }}
  >
    <SimpleForm toolbar={<FormToolbar />}>
      <TextInput source="key" label="Key" fullWidth readOnly />
      <TextInput source="label" label="Назначение" fullWidth />
      <TextInput source="text" label="Название RU" required fullWidth />
      <TextInput source="textEn" label="Название EN" fullWidth />
      <TextInput source="textTh" label="Название TH" fullWidth />
      <TextInput source="textZh" label="Название ZH" fullWidth />
      <TextInput
        source="url"
        label="Ссылка"
        helperText="Для callback-кнопок оставьте поле пустым"
        fullWidth
      />
    </SimpleForm>
  </Edit>
);
