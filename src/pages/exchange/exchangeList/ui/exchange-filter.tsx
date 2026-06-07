import { SelectInput, TextInput } from "react-admin";

import { EXCHANGE_FIELDS_LABELS, TYPE_EXCHANGE } from "../../const";

export const ExchangeFilter = [
  <TextInput source="id" label="id" />,
  <SelectInput
    source="type"
    choices={TYPE_EXCHANGE}
    label={EXCHANGE_FIELDS_LABELS.TYPE}
  />,
  <TextInput source="userId" label={EXCHANGE_FIELDS_LABELS.USER_ID} />,
  <TextInput source="phone" label={EXCHANGE_FIELDS_LABELS.PHONE} />,
];
