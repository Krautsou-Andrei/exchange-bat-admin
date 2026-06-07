import { Show, SimpleShowLayout, TextField } from "react-admin";

import { PAYUOT_LABELS } from "../const";

export const PayoutShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <TextField source="user.username" label={PAYUOT_LABELS.USERNAME} />
        <TextField source="toAmount" label={PAYUOT_LABELS.AMOUNT} />
        <TextField source="toCurrency" label={PAYUOT_LABELS.CURRENCY} />
        <TextField source="statusPayout" label={PAYUOT_LABELS.STATUS} />
      </SimpleShowLayout>
    </Show>
  );
};
