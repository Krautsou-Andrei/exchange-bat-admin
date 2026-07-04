import {
  BooleanField,
  Datagrid,
  ImageField,
  List,
  NumberField,
  TextField,
} from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

export const OfficeList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <ImageField source="image.src" label="Фото" sx={{ "& img": { maxHeight: 64, maxWidth: 96 } }} />
      <TextField source="title" label="Название" />
      <TextField source="address" label="Адрес" />
      <NumberField source="latitude" label="Широта" />
      <NumberField source="longitude" label="Долгота" />
      <TextField source="workStartTime" label="Начало работы" />
      <TextField source="workEndTime" label="Конец работы" />
      <BooleanField source="isOpen" label="Доступен" />
      <NumberField source="order" label="Порядок" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
