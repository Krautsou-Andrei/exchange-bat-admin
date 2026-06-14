import type { FC } from "react";
import {
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { STATUS_WITHDRAW, WITHDRAW_LABELS } from "../const";

export const WithdrawEdit: FC = ({ ...props }) => {
  return (
    <Edit {...props} mutationMode="pessimistic" redirect="list">
      <SimpleForm toolbar={<FormToolbar />}>
        <TextInput disabled source="id" />
        <TextInput disabled source="userId" label={WITHDRAW_LABELS.USER_ID} />
        <TextInput
          disabled
          source="user.username"
          label={WITHDRAW_LABELS.USERNAME}
        />
        <NumberInput disabled source="amount" label={WITHDRAW_LABELS.AMOUNT} />
        <TextInput disabled source="wallet_to" label={WITHDRAW_LABELS.WALLET} />
        <SelectInput
          source="status"
          choices={STATUS_WITHDRAW}
          label={WITHDRAW_LABELS.STATUS}
        />
        <TextInput source="txHash" label={WITHDRAW_LABELS.TX_HASH} />
      </SimpleForm>
    </Edit>
  );
};
