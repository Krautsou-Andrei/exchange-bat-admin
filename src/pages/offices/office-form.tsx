import {
  BooleanInput,
  ImageField,
  ImageInput,
  NumberInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

type OfficeFormProps = {
  edit?: boolean;
};

export const OfficeForm = ({ edit = false }: OfficeFormProps) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{ isOpen: true, order: 0 }}
  >
    <ImageInput
      source="image"
      label="Изображение офиса"
      accept={{ "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"], "image/webp": [".webp"] }}
      maxSize={5 * 1024 * 1024}
      validate={edit ? undefined : required()}
    >
      <ImageField source="src" title="title" />
    </ImageInput>
    <TextInput source="title" label="Название RU" validate={required()} fullWidth />
    <TextInput source="titleEn" label="Название EN" fullWidth />
    <TextInput source="address" label="Адрес RU" validate={required()} fullWidth multiline />
    <TextInput source="addressEn" label="Адрес EN" fullWidth multiline />
    <NumberInput source="latitude" label="Широта" validate={required()} fullWidth />
    <NumberInput source="longitude" label="Долгота" validate={required()} fullWidth />
    <TextInput source="workStartTime" label="Начало работы (HH:mm)" />
    <TextInput source="workEndTime" label="Конец работы (HH:mm)" />
    <TextInput
      source="workTimeZone"
      label="Часовой пояс"
      helperText="Например UTC+7. Оставьте расписание пустым, чтобы использовать общие настройки."
    />
    <BooleanInput source="isOpen" label="Офис доступен" />
    <NumberInput source="order" label="Порядок отображения" />
  </SimpleForm>
);
