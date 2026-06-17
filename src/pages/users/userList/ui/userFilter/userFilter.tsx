import { SelectInput, TextInput } from "react-admin";

import {
  ROLE_USER,
  START_VERIFY,
  STATUS_USER,
  STATUS_VERIFY,
  STATUS_VERIFY_DOCUMENT,
  USERS_FIELDS_LABELS,
} from "@/pages/users/const";

export const UserFilter = [
  <TextInput source="id" label="id" key="id" />,
  <TextInput
    source="telegramId"
    label={USERS_FIELDS_LABELS.TG_ID}
    key="telegramId"
  />,
  <TextInput
    source="username"
    label={USERS_FIELDS_LABELS.USERNAME}
    key="username"
  />,
  <TextInput
    source="firstName"
    label={USERS_FIELDS_LABELS.FIRSTNAME}
    key="firstName"
  />,
  <TextInput
    source="lastName"
    label={USERS_FIELDS_LABELS.LASTNAME}
    key="lastName"
  />,
  <TextInput source="email" label={USERS_FIELDS_LABELS.EMAIL} key="email" />,
  <TextInput source="phone" label={USERS_FIELDS_LABELS.PHONE} key="phone" />,
  <TextInput
    source="accountId"
    label={USERS_FIELDS_LABELS.ACCOUNT_ALTUN}
    key="accountId"
  />,
  <TextInput
    source="address"
    label={USERS_FIELDS_LABELS.ADDRESS}
    key="address"
  />,
  <TextInput source="wallet" label={USERS_FIELDS_LABELS.WALLET} key="wallet" />,
  <TextInput
    source="altunWallet"
    label={USERS_FIELDS_LABELS.ALTUN_WALLET}
    key="altunWallet"
  />,
  <TextInput
    source="referralCode"
    label={USERS_FIELDS_LABELS.REF_CODE}
    key="referralCode"
  />,
  <TextInput
    source="inviterCode"
    label={USERS_FIELDS_LABELS.INVITER_CODE}
    key="inviterCode"
  />,
  <TextInput
    source="diditStatus"
    label={USERS_FIELDS_LABELS.DIDIT_STATUS}
    key="diditStatus"
  />,
  <SelectInput
    source="role"
    choices={ROLE_USER}
    label={USERS_FIELDS_LABELS.ROLE}
    key="role"
  />,
  <SelectInput
    source="status"
    choices={STATUS_USER}
    label={USERS_FIELDS_LABELS.STATUS}
    key="status"
  />,
  <SelectInput
    source="verify"
    choices={STATUS_VERIFY}
    label={USERS_FIELDS_LABELS.VERIFY}
    key="verify"
  />,
  <SelectInput
    source="startVerify"
    choices={START_VERIFY}
    label={USERS_FIELDS_LABELS.START_VERIFY}
    key="startVerify"
  />,
  <SelectInput
    source="verifyAddress"
    choices={STATUS_VERIFY_DOCUMENT}
    label={USERS_FIELDS_LABELS.VERIFY_ADDRESS}
    key="verifyAddress"
  />,
  <SelectInput
    source="verifyPassport"
    choices={STATUS_VERIFY_DOCUMENT}
    label={USERS_FIELDS_LABELS.VERIFY_PASSPORT}
    key="verifyPassport"
  />,
];
