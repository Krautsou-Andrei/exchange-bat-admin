import {
  BooleanField,
  Datagrid,
  List,
  NumberField,
  TextField,
  TextInput,
} from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

const filters = [
  <TextInput source="type" label="Type" key="type" />,
  <TextInput source="title" label="Title" key="title" />,
];

export const ExchangeMethodList = () => (
  <List
    filters={filters}
    perPage={25}
    actions={<CommonToolbar haveCreate haveFilters />}
  >
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="id" label="ID" />
      <TextField source="type" label="Type" />
      <TextField source="title" label="Title RU" />
      <TextField source="titleEn" label="Title EN" />
      <TextField source="description" label="Description RU" />
      <TextField source="descriptionEn" label="Description EN" />
      <TextField source="time" label="Time RU" />
      <TextField source="timeEn" label="Time EN" />
      <TextField source="icon" label="Icon" />
      <NumberField source="order" label="Order" />
      <BooleanField source="isActive" label="Active" />
      <BooleanField source="rounded" label="Round calculated amount down" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
