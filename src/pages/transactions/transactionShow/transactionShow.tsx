import type { FC } from "react";
import { DateField, ListButton, Show, SimpleShowLayout, TextField, TopToolbar } from "react-admin";

import { TRASACTION_FIELDS_LABELS } from "../const";

export const TransactionShow: FC = () => {
  return (
    <Show actions={<ShowActions />}>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField
          source="createdAt"
          label={TRASACTION_FIELDS_LABELS.CREATED_AT}
          showTime
        />
        <TextField source="telegramId" label={TRASACTION_FIELDS_LABELS.TG_ID} />
        <TextField
          source="username"
          label={TRASACTION_FIELDS_LABELS.USERNAME}
        />
        <TextField source="amount" label={TRASACTION_FIELDS_LABELS.AMOUNT} />
        <TextField
          source="commission"
          label={TRASACTION_FIELDS_LABELS.COMMISSION}
        />
        <TextField
          source="currency_from"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_FROM}
        />
        <TextField
          source="currency_to"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_TO}
        />
        <TextField
          source="wallet_from"
          label={TRASACTION_FIELDS_LABELS.WALLET_FROM}
        />
        <TextField
          source="wallet_to"
          label={TRASACTION_FIELDS_LABELS.WALLET_TO}
        />
        <TextField
          source="address_from"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_FROM}
        />
        <TextField
          source="address_to"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_TO}
        />
        <TextField source="status" label={TRASACTION_FIELDS_LABELS.STATUS} />
      </SimpleShowLayout>
    </Show>
  );
};

const ShowActions = () => (
  <TopToolbar>
    <ListButton label="Назад" />
  </TopToolbar>
);
