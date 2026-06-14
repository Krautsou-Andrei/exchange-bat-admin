import { Edit, SimpleForm, TextInput } from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const TelegramMessageEdit = () => (
  <Edit
    mutationMode="pessimistic"
    redirect="list"
    transform={(data) => ({
      key: data.key,
      label: data.label,
      text: data.text,
      textEn: data.textEn,
    })}
  >
    <SimpleForm toolbar={<FormToolbar />}>
      <TextInput source="key" label="Key" fullWidth readOnly />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput
        source="text"
        label="Text RU"
        multiline
        minRows={8}
        fullWidth
      />
      <TextInput
        source="textEn"
        label="Text EN"
        multiline
        minRows={8}
        fullWidth
      />
    </SimpleForm>
  </Edit>
);
