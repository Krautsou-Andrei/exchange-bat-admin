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
      textTh: data.textTh,
      textZh: data.textZh,
    })}
  >
    <SimpleForm toolbar={<FormToolbar />}>
      <TextInput source="key" label="Key" fullWidth readOnly />
      <TextInput
        source="label"
        label="Название кнопки или назначение"
        helperText="Для прощальных шаблонов это название быстрой кнопки"
        fullWidth
      />
      <TextInput
        source="text"
        label="Текст RU"
        helperText="Поддерживается Telegram HTML. Для копируемого текста используйте <code>&lt;code&gt;значение&lt;/code&gt;</code>; Markdown-обратные кавычки не применяются."
        multiline
        minRows={8}
        fullWidth
      />
      <TextInput
        source="textEn"
        label="Текст EN"
        multiline
        minRows={8}
        fullWidth
      />
      <TextInput
        source="textTh"
        label="Текст TH"
        multiline
        minRows={8}
        fullWidth
      />
      <TextInput
        source="textZh"
        label="Текст ZH"
        multiline
        minRows={8}
        fullWidth
      />
    </SimpleForm>
  </Edit>
);
