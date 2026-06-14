import type { FC } from "react";
import {
  DateField,
  ListButton,
  Show,
  SimpleShowLayout,
  TextField,
  TopToolbar,
} from "react-admin";

import { WITHDRAW_LABELS } from "../const";

export const WithdrawShow: FC = () => {
  return (
    <Show actions={<ShowActions />}>
      <SimpleShowLayout>
        <TextField source="id" />
        <DateField
          source="createdAt"
          label={WITHDRAW_LABELS.CREATED_AT}
          showTime
        />
        <TextField source="userId" label={WITHDRAW_LABELS.USER_ID} />
        <TextField source="user.username" label={WITHDRAW_LABELS.USERNAME} />
        <TextField source="amount" label={WITHDRAW_LABELS.AMOUNT} />
        <TextField source="payoutId" label={WITHDRAW_LABELS.PAYOUT_ID} />
        <TextField source="wallet_to" label={WITHDRAW_LABELS.WALLET} />
        <TextField source="type" label={WITHDRAW_LABELS.TYPE} />
        <TextField source="status" label={WITHDRAW_LABELS.STATUS} />
        <TextField source="txHash" label={WITHDRAW_LABELS.TX_HASH} />
      </SimpleShowLayout>
    </Show>
  );
};

const ShowActions = () => (
  <TopToolbar>
    <ListButton label="Назад" />
  </TopToolbar>
);
