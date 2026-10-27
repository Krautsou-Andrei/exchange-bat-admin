import {
  BooleanInput,
  Create,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

const methodTypes = [
  { id: "PAYMENT", name: "Payment" },
  { id: "RECEIVE", name: "Receive" },
];

const methodIcons = [
  { id: "bank", name: "Bank" },
  { id: "cash", name: "Cash" },
  { id: "delivery", name: "Delivery" },
  { id: "atm", name: "ATM" },
  { id: "qr_payment", name: "QR PAYMENT" },
  { id: "qr", name: "QR" },
];

export const ExchangeMethodCreate = () => (
  <Create redirect="list">
    <SimpleForm
      toolbar={<FormToolbar />}
      defaultValues={{ order: 0, isActive: true }}
    >
      <TextInput source="id" label="ID" validate={required()} />
      <SelectInput
        source="type"
        label="Type"
        choices={methodTypes}
        validate={required()}
      />
      <TextInput source="title" label="Title RU" validate={required()} />
      <TextInput source="titleEn" label="Title EN" fullWidth />
      <TextInput source="titleTh" label="Title TH" fullWidth />
      <TextInput source="titleZh" label="Title ZH" fullWidth />
      <TextInput source="description" label="Description RU" multiline />
      <TextInput source="descriptionEn" label="Description EN" multiline />
      <TextInput source="descriptionTh" label="Description TH" multiline />
      <TextInput source="descriptionZh" label="Description ZH" multiline />
      <TextInput source="time" label="Time RU" fullWidth />
      <TextInput source="timeEn" label="Time EN" fullWidth />
      <TextInput source="timeTh" label="Time TH" fullWidth />
      <TextInput source="timeZh" label="Time ZH" fullWidth />
      <SelectInput
        source="icon"
        label="Icon"
        choices={methodIcons}
        validate={required()}
      />
      <NumberInput source="order" label="Order" />
      <BooleanInput source="isActive" label="Active" />
      <BooleanInput source="rounded" label="Round calculated amount down" />
    </SimpleForm>
  </Create>
);
