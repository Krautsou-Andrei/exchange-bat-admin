import type { FC } from "react";
import { DateField, ListButton, Show, SimpleShowLayout, TextField, TopToolbar } from "react-admin";

import { EXCHANGE_FIELDS_LABELS } from "../const";

export const ExchangeShow: FC = () => {
  return (
    <Show actions={<ShowActions />}>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField
          source="createdAt"
          label={EXCHANGE_FIELDS_LABELS.CREATED_AT}
          showTime
        />
        <TextField source="userId" label={EXCHANGE_FIELDS_LABELS.USER_ID} />
        <TextField
          source="user.username"
          label={EXCHANGE_FIELDS_LABELS.USER_NAME}
        />
        <TextField source="user.phone" label={EXCHANGE_FIELDS_LABELS.PHONE} />
        <TextField
          source="paymentId"
          label={EXCHANGE_FIELDS_LABELS.PAYMENT_ID}
        />
        <TextField source="payoutId" label={EXCHANGE_FIELDS_LABELS.PAYOUT_ID} />
        <TextField source="type" label={EXCHANGE_FIELDS_LABELS.TYPE} />
        <TextField
          source="fromCurrency"
          label={EXCHANGE_FIELDS_LABELS.FROM_CURRENCY}
        />
        <TextField
          source="toCurrency"
          label={EXCHANGE_FIELDS_LABELS.TO_CURRENCY}
        />
        <TextField
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
        />
        <TextField source="toAmount" label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT} />
        <TextField source="rate" label={EXCHANGE_FIELDS_LABELS.RATE} />
        <TextField source="bankId" label={EXCHANGE_FIELDS_LABELS.BANK} />
        <TextField source="card" label={EXCHANGE_FIELDS_LABELS.CARD} />
        <TextField source="user.wallet" label={EXCHANGE_FIELDS_LABELS.WALLET} />
        <TextField source="txHash" label={EXCHANGE_FIELDS_LABELS.TX_HASH} />
        <TextField
          source="payment.statusPayment"
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYMENT}
        />
        {/* <TextField
          source="payout.statusPayout"
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYOUT}
        /> */}
        <TextField
          source="statusExchange"
          label={EXCHANGE_FIELDS_LABELS.STATUS}
        />
      </SimpleShowLayout>
    </Show>
  );
};

const ShowActions = () => (
  <TopToolbar>
    <ListButton label="Назад" />
  </TopToolbar>
);
