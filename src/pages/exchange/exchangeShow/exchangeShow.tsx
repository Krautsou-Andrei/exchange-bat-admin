import type { FC } from "react";
import {
  DateField,
  FunctionField,
  ListButton,
  Show,
  SimpleShowLayout,
  TextField,
  TopToolbar,
} from "react-admin";

import { EXCHANGE_FIELDS_LABELS, formatExchangeStatus } from "../const";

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
        <FunctionField
          label={EXCHANGE_FIELDS_LABELS.USER_FULL_NAME}
          render={(record: {
            user?: { firstName?: string | null; lastName?: string | null };
          }) =>
            [record.user?.firstName, record.user?.lastName]
              .filter(Boolean)
              .join(" ")
          }
        />
        <TextField
          source="user.username"
          label={EXCHANGE_FIELDS_LABELS.USER_NAME}
        />
        <TextField source="user.phone" label={EXCHANGE_FIELDS_LABELS.PHONE} />
        <TextField
          source="paymentId"
          label={EXCHANGE_FIELDS_LABELS.PAYMENT_ID}
        />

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
        <FunctionField
          label={EXCHANGE_FIELDS_LABELS.STATUS}
          render={(record: { statusExchange?: string }) =>
            formatExchangeStatus(record.statusExchange)
          }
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
