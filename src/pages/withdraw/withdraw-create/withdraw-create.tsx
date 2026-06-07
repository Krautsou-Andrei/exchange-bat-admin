import type { FC } from "react";
import { Create, NumberInput, SimpleForm, TextInput } from "react-admin";

import { WITHDRAW_LABELS } from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const WithdrawCreate: FC = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        id: data.userId,
        userId: data.userId,
        wallet: data.wallet,
        amount: data.amount,
        url: "create-withdraw-crypto",
      })}
    >
      <SimpleForm toolbar={<FormToolbar />}>
        <TextInput required source="userId" label={WITHDRAW_LABELS.USER_ID} />

        <NumberInput required source="amount" label={WITHDRAW_LABELS.AMOUNT} />
      </SimpleForm>
    </Create>
  );
};
