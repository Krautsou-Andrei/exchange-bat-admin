import { TextInput } from "react-admin";

import { USERS_FIELDS_LABELS } from "@/pages/users/const";

export const TransactionFilter = [
  <TextInput source="id" label="id" />,
  <TextInput source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />,
  <TextInput source="username" label={USERS_FIELDS_LABELS.USERNAME} />,
];
