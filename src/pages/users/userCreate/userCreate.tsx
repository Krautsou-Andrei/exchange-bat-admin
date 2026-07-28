import type { FC } from "react";
import { Create, NumberInput, SimpleForm, TextInput } from "react-admin";

import { useGetProjectConfig } from "@/api/entities/projectConfig";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { USERS_FIELDS_LABELS } from "../const";

interface Props {
  className?: string;
}

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const UserCreate: FC<Props> = ({ ...props }) => {
  const { data: projectConfig } = useGetProjectConfig();

  if (!projectConfig) return null;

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
        refLevel1: data.refLevel1 ?? undefined,
        refLevel2: data.refLevel2 ?? undefined,
        refTransaction: data.refTransaction ?? undefined,
      })}
    >
      <SimpleForm
        toolbar={<FormToolbar />}
        defaultValues={{
          refLevel1: projectConfig?.defaultReferralExchangeLevel1Percent ?? 0.4,
          refLevel2: projectConfig?.defaultReferralExchangeLevel2Percent ?? 0.1,
          refTransaction: projectConfig?.defaultReferralTransferPercent ?? 20,
        }}
      >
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
        <TextInput
          source="inviterCode"
          label={USERS_FIELDS_LABELS.INVITER_CODE}
        />
        <NumberInput
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
        />
        <NumberInput
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
        />
        <NumberInput
          source="refTransaction"
          label={USERS_FIELDS_LABELS.REF_TRANSACTION}
        />
      </SimpleForm>
    </Create>
  );
};
