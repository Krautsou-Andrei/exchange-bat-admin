import {
  BooleanInput,
  NumberInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const QrExchangeWalletForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{ order: 0, isActive: true }}
  >
    <TextInput
      source="exchange"
      label="Биржа"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="wallet"
      label="Кошелёк"
      validate={required()}
      fullWidth
      multiline
    />
    <NumberInput source="order" label="Порядок" min={0} />
    <BooleanInput source="isActive" label="Активен" />
  </SimpleForm>
);
