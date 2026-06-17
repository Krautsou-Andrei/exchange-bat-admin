import type { FC } from "react";
import {
  BooleanInput,
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import {
  ROLE_USER,
  START_VERIFY,
  STATUS_USER,
  STATUS_VERIFY,
  STATUS_VERIFY_DOCUMENT,
  USERS_FIELDS_LABELS,
} from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";

interface Props {
  className?: string;
}

export const UserEdit: FC<Props> = ({ ...props }) => {
  return (
    <Edit
      {...props}
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        telegramId: data.telegramId,
        telegramLanguage: data.telegramLanguage,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        phone: data.phone,
        accountId: data.accountId,
        address: data.address,
        wallet: data.wallet,
        altunWallet: data.altunWallet,
        passport: data.passport,
        addressPhoto: data.addressPhoto,
        selfiePhoto: data.selfiePhoto,
        passportPhoto: data.passportPhoto,
        verifyPhones: splitVerifyPhones(data.verifyPhonesText),
        diditSessionId: data.diditSessionId,
        diditSessionUrl: data.diditSessionUrl,
        diditStatus: data.diditStatus,
        error: data.error,
        inviterCode: data.inviterCode,
        referralCode: data.referralCode,
        balance: data.balance,
        refLevel1: data.refLevel1,
        refLevel2: data.refLevel2,
        isExamplePassport: data.isExamplePassport,
        isExampleRegister: data.isExampleRegister,
        isExampleSelfy: data.isExampleSelfy,
        status: data.status,
        verify: data.verify,
        startVerify: data.startVerify,
        verifyAddress: data.verifyAddress,
        verifyPassport: data.verifyPassport,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <TextInput source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />
        <TextInput
          source="telegramLanguage"
          label={USERS_FIELDS_LABELS.LANGUAGE}
        />
        <TextInput source="username" label={USERS_FIELDS_LABELS.USERNAME} />
        <TextInput source="email" label={USERS_FIELDS_LABELS.EMAIL} />
        <TextInput source="firstName" label={USERS_FIELDS_LABELS.FIRSTNAME} />
        <TextInput source="lastName" label={USERS_FIELDS_LABELS.LASTNAME} />
        <SelectInput
          source="role"
          choices={ROLE_USER}
          label={USERS_FIELDS_LABELS.ROLE}
        />
        <TextInput source="phone" label={USERS_FIELDS_LABELS.PHONE} />
        <TextInput
          source="accountId"
          label={USERS_FIELDS_LABELS.ACCOUNT_ALTUN}
        />
        <TextInput source="address" label={USERS_FIELDS_LABELS.ADDRESS} />
        <TextInput source="passport" label={USERS_FIELDS_LABELS.PASSPORT} />
        <TextInput source="wallet" label={USERS_FIELDS_LABELS.WALLET} />
        <TextInput
          source="altunWallet"
          label={USERS_FIELDS_LABELS.ALTUN_WALLET}
        />
        <TextInput
          source="addressPhoto"
          label={USERS_FIELDS_LABELS.ADDRESS_PHOTO}
          fullWidth
        />
        <TextInput
          source="selfiePhoto"
          label={USERS_FIELDS_LABELS.SELFIE_PHOTO}
          fullWidth
        />
        <TextInput
          source="passportPhoto"
          label={USERS_FIELDS_LABELS.PASSPORT_PHOTO}
          fullWidth
        />
        <TextInput
          source="verifyPhonesText"
          label={USERS_FIELDS_LABELS.VERIFY_PHONES}
          multiline
          minRows={2}
          fullWidth
        />
        <SelectInput
          source="status"
          choices={STATUS_USER}
          label={USERS_FIELDS_LABELS.STATUS}
        />
        <SelectInput
          source="verify"
          choices={STATUS_VERIFY}
          label={USERS_FIELDS_LABELS.VERIFY}
        />
        <SelectInput
          source="startVerify"
          choices={START_VERIFY}
          label={USERS_FIELDS_LABELS.START_VERIFY}
        />
        <SelectInput
          source="verifyAddress"
          choices={STATUS_VERIFY_DOCUMENT}
          label={USERS_FIELDS_LABELS.VERIFY_ADDRESS}
        />
        <SelectInput
          source="verifyPassport"
          choices={STATUS_VERIFY_DOCUMENT}
          label={USERS_FIELDS_LABELS.VERIFY_PASSPORT}
        />
        <TextInput
          source="diditSessionId"
          label={USERS_FIELDS_LABELS.DIDIT_SESSION_ID}
          fullWidth
        />
        <TextInput
          source="diditSessionUrl"
          label={USERS_FIELDS_LABELS.DIDIT_SESSION_URL}
          fullWidth
        />
        <TextInput
          source="diditStatus"
          label={USERS_FIELDS_LABELS.DIDIT_STATUS}
        />
        <TextInput source="error" label={USERS_FIELDS_LABELS.ERROR} fullWidth />
        <NumberInput source="balance" label={USERS_FIELDS_LABELS.BALANCE} />
        <NumberInput
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
        />
        <NumberInput
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
        />
        <TextInput source="referralCode" label={USERS_FIELDS_LABELS.REF_CODE} />
        <TextInput
          source="inviterCode"
          label={USERS_FIELDS_LABELS.INVITER_CODE}
        />
        <BooleanInput
          source="isExamplePassport"
          label={USERS_FIELDS_LABELS.EXAMPLE_PASSPORT}
        />
        <BooleanInput
          source="isExampleRegister"
          label={USERS_FIELDS_LABELS.EXAMPLE_REGISTER}
        />
        <BooleanInput
          source="isExampleSelfy"
          label={USERS_FIELDS_LABELS.EXAMPLE_SELFY}
        />
      </SimpleForm>
    </Edit>
  );
};

const splitVerifyPhones = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }

  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(/[\n,;]/)
    .map((item) => item.trim())
    .filter(Boolean);
};
