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
  <TextInput source="phone" label={USERS_FIELDS_LABELS.PHONE} key="phone" />,
];
