import type { FC } from "react";
import { Create, NumberInput, SimpleForm, TextInput } from "react-admin";

import { PAYUOT_LABELS } from "../const";

export const PayoutCreate: FC = ({ ...props }) => {
  return (
    <Create
      {...props}
      transform={(data) => ({
        id: data.userId,
        userId: data.userId,
        amount: data.amount,
        bankId: data.bankId,
        phone: data.phone.toString(),
        url: "create-payout-rub",
      })}
    >
      <SimpleForm>
        <TextInput required source="userId" label={PAYUOT_LABELS.USER_ID} />
        <NumberInput required source="amount" label={PAYUOT_LABELS.AMOUNT} />
        <NumberInput required source="phone" label={PAYUOT_LABELS.PHONE} />
      </SimpleForm>
    </Create>
  );
};
