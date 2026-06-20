import type { FC } from "react";
import {
  Create,
  NumberInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { USERS_FIELDS_LABELS } from "../const";

interface Props {
  className?: string;
}

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const UserCreate: FC<Props> = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        telegramId: emptyToUndefined(data.telegramId),
        telegramLanguage: emptyToUndefined(data.telegramLanguage),
        username: emptyToUndefined(data.username),
        email: emptyToUndefined(data.email),
        firstName: emptyToUndefined(data.firstName),
        lastName: emptyToUndefined(data.lastName),
        phone: emptyToUndefined(data.phone),       
        referralCode: emptyToUndefined(data.referralCode),
        inviterCode: emptyToUndefined(data.inviterCode),
        refLevel1: data.refLevel1,
        refLevel2: data.refLevel2,
        refTransaction: data.refTransaction,
      })}
    >
      <SimpleForm toolbar={<FormToolbar />}>
        <TextInput source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />
        <TextInput
          source="telegramLanguage"
          label={USERS_FIELDS_LABELS.LANGUAGE}
          defaultValue="ru"
        />
        <TextInput source="username" label={USERS_FIELDS_LABELS.USERNAME} />
        <TextInput source="email" label={USERS_FIELDS_LABELS.EMAIL} />
        <TextInput source="firstName" label={USERS_FIELDS_LABELS.FIRSTNAME} />
        <TextInput source="lastName" label={USERS_FIELDS_LABELS.LASTNAME} />
        <TextInput source="phone" label={USERS_FIELDS_LABELS.PHONE} />       
        <TextInput source="referralCode" label={USERS_FIELDS_LABELS.REF_CODE} />
        <TextInput source="inviterCode" label={USERS_FIELDS_LABELS.INVITER_CODE} />
        <NumberInput
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
          defaultValue={0.4}
        />
        <NumberInput
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
          defaultValue={0.1}
        />
        <NumberInput
          source="refTransaction"
          label={USERS_FIELDS_LABELS.REF_TRANSACTION}
          defaultValue={20}
        />
      </SimpleForm>
    </Create>
  );
};
