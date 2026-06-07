import type { FC } from "react";
import { Show, SimpleShowLayout, TextField } from "react-admin";

import { USERS_FIELDS_LABELS } from "../const";

export const UserShow: FC = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <TextField source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />
        <TextField source="username" label={USERS_FIELDS_LABELS.USERNAME} />
        <TextField
          source="accountId"
          label={USERS_FIELDS_LABELS.ACCOUNT_ALTUN}
        />
        <TextField source="phone" label={USERS_FIELDS_LABELS.PHONE} />
        <TextField source="address" label={USERS_FIELDS_LABELS.ADDRESS} />
        <TextField source="wallet" label={USERS_FIELDS_LABELS.WALLET} />
        <TextField source="balance" label={USERS_FIELDS_LABELS.BALANCE} />
        <TextField
          source="balanceUSDT"
          label={USERS_FIELDS_LABELS.BALANCE_USDT}
        />
        <TextField
          source="balanceRUB"
          label={USERS_FIELDS_LABELS.BALANCE_RUB}
        />
        <TextField source="referralCode" label={USERS_FIELDS_LABELS.REF_CODE} />
        <TextField source="refLevel1" label={USERS_FIELDS_LABELS.REF_LEVL_1} />
        <TextField source="refLevel2" label={USERS_FIELDS_LABELS.REF_LEVL_2} />
      </SimpleShowLayout>
    </Show>
  );
};
