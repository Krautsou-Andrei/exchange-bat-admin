import type { FC } from "react";
import {
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { ADMIN_FIELDS_lABELS, adminRoleChoices } from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const AdminEdit: FC = () => {
  return (
    <Edit
      redirect="list"
      transform={(data) => ({
        username: data.username,
        telegramId: data.telegramId,
        phone: data.phone,
        role: data.role,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <TextInput source="username" label={ADMIN_FIELDS_lABELS.USERNAME} />
        <TextInput source="telegramId" label={ADMIN_FIELDS_lABELS.TELEGRAM_ID} />
        <TextInput source="phone" label={ADMIN_FIELDS_lABELS.PHONE} />
        <SelectInput
          source="role"
          choices={adminRoleChoices}
          validate={required()}
          label={ADMIN_FIELDS_lABELS.ROLE}
        />
      </SimpleForm>
    </Edit>
  );
};
