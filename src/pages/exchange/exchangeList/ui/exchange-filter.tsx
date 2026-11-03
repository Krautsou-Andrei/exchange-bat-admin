import { SelectInput, TextInput } from "react-admin";

import {
  EXCHANGE_FIELDS_LABELS,
  STATUS_EXCHANGE,
  TYPE_EXCHANGE,
} from "../../const";

export const ExchangeFilter = [
  <TextInput source="id" label="id" key="id" />,
  <SelectInput
    source="type"
    choices={TYPE_EXCHANGE}
    label={EXCHANGE_FIELDS_LABELS.TYPE}
    key="type"
  />,
  <TextInput
    source="userId"
    label={EXCHANGE_FIELDS_LABELS.USER_ID}
    key="userId"
  />,
  <TextInput source="telegramId" label="Telegram ID" key="telegramId" />,
  <TextInput
    source="username"
    label={EXCHANGE_FIELDS_LABELS.USER_NAME}
    key="username"
  />,
  <TextInput source="phone" label={EXCHANGE_FIELDS_LABELS.PHONE} key="phone" />,
  <SelectInput
    source="statusExchange"
    choices={STATUS_EXCHANGE}
    label={EXCHANGE_FIELDS_LABELS.STATUS}
    key="statusExchange"
  />,
];
