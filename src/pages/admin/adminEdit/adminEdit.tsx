import type { FC } from "react";
import {
  BooleanInput,
  Edit,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
  useRecordContext,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { ADMIN_FIELDS_lABELS, adminRoleChoices } from "../const";

import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

const AdminEditToolbar = () => {
  const record = useRecordContext();

  return (
    <FormToolbar
      showDelete
      canDelete={record?.role !== ADMIN_ROLES.SUPER_ADMIN}
    />
  );
};

const SuperAdminAccessInput = () => {
  const record = useRecordContext();

  return (
    <BooleanInput
      source="hasSuperAdminAccess"
      label="Полные права супер-админа"
      helperText="Роль остаётся «Админ», но доступны все функции супер-админа."
      disabled={record?.role !== ADMIN_ROLES.ADMIN}
    />
  );
};

export const AdminEdit: FC = () => {
  return (
    <Edit
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        username: data.username,
        telegramId: data.telegramId,
        phone: data.phone,
        role: data.role,
        hasSuperAdminAccess: data.hasSuperAdminAccess,
      })}
    >
      <SimpleForm toolbar={<AdminEditToolbar />}>
        <TextInput source="username" label={ADMIN_FIELDS_lABELS.USERNAME} />
        <TextInput
          source="telegramId"
          label={ADMIN_FIELDS_lABELS.TELEGRAM_ID}
        />
        <TextInput source="phone" label={ADMIN_FIELDS_lABELS.PHONE} />
        <SelectInput
          source="role"
          choices={adminRoleChoices}
          validate={required()}
          label={ADMIN_FIELDS_lABELS.ROLE}
        />
        <SuperAdminAccessInput />
      </SimpleForm>
    </Edit>
  );
};
