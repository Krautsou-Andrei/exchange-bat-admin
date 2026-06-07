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
        url: data.url,
      };
    }}
  >
    <SimpleForm toolbar={<FormToolbar />}>
      <TextInput source="key" label="Key" fullWidth readOnly />
      <TextInput source="label" label="Label" fullWidth />
      <TextInput source="text" label="Text" required fullWidth />
      <TextInput source="url" label="URL" required fullWidth />
    </SimpleForm>
  </Edit>
);
