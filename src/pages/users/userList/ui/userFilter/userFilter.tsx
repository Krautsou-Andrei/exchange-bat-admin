import { TextInput } from "react-admin";

import { USERS_FIELDS_LABELS } from "@/pages/users/const";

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
];
