import type { FC } from "react";
import {
  BooleanInput,
  Create,
  FormDataConsumer,
  PasswordInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";
import type { FieldValues } from "react-hook-form";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { ADMIN_FIELDS_lABELS, adminRoleChoices } from "../const";

const validateRepeatPassword = (value: string, allValues: FieldValues) => {
  if (!value) return "Повторите пароль";
  if (value !== allValues.password) {
    return "Пароли не совпадают";
  }
  return undefined;
};

export const AdminCreate: FC = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        username: data.username,
        telegramId: data.telegramId,
        phone: data.phone,
        password: data.password,
        repeatedPassword: data.repeatedPassword,
        role: data.role,
        hasSuperAdminAccess: data.hasSuperAdminAccess,
      })}
    >
      <SimpleForm toolbar={<FormToolbar />}>
        <TextInput
          source="username"
          label={ADMIN_FIELDS_lABELS.USERNAME}
          validate={required()}
        />
        <TextInput
          source="telegramId"
          label={ADMIN_FIELDS_lABELS.TELEGRAM_ID}
          validate={required()}
        />
        <TextInput source="phone" label={ADMIN_FIELDS_lABELS.PHONE} />
        <SelectInput
          source="role"
          choices={adminRoleChoices}
          defaultValue="OPERATOR"
          validate={required()}
          label={ADMIN_FIELDS_lABELS.ROLE}
        />
        <BooleanInput
          source="hasSuperAdminAccess"
          label="Полные права супер-админа"
          helperText="Доступно только для роли «Админ»."
        />
        <PasswordInput
          source="password"
          label={ADMIN_FIELDS_lABELS.PASSWORD}
          validate={required()}
        />
        <FormDataConsumer>
          {({ formData, ...rest }) => (
            <PasswordInput
              source="repeatedPassword"
              label={ADMIN_FIELDS_lABELS.REPEATED_PASSWORD}
              validate={(value) => validateRepeatPassword(value, formData)}
              {...rest}
            />
          )}
        </FormDataConsumer>
      </SimpleForm>
    </Create>
  );
};
