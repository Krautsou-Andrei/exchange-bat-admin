import {
  Create,
  Datagrid,
  List,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextField,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { CommonToolbar } from "@/features/commonToolbar";

export const OfflineCashierList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid bulkActionButtons={false}>
      <TextField source="displayName" label="Кассир" />
      <TextField source="telegramId" label="Telegram ID" />
      <TextField source="username" label="Username" />
      <TextField source="status" label="Статус" />
    </Datagrid>
  </List>
);

export const OfflineCashierCreate = () => (
  <Create redirect="list">
    <CashierCreateForm />
  </Create>
);

const CashierCreateForm = () => (
  <SimpleForm toolbar={<FormToolbar />}>
    <ReferenceInput
      source="botId"
      reference="telegram-bots"
      label="Офлайн-бот"
      perPage={1000}
    >
      <SelectInput optionText="title" validate={required()} fullWidth />
    </ReferenceInput>
    <TextInput
      source="telegramId"
      label="Telegram ID"
      helperText="Пользователь должен сначала отправить /start этому боту."
      validate={required()}
      fullWidth
    />
    <TextInput
      source="displayName"
      label="Имя кассира"
      validate={required()}
      fullWidth
    />
    <TextInput source="username" label="Username" fullWidth />
  </SimpleForm>
);
