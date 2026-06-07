import type { FC } from "react";
import { Edit, NumberInput, SimpleForm, TextInput } from "react-admin";

import { USERS_FIELDS_LABELS } from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";

interface Props {
  className?: string;
}

export const UserEdit: FC<Props> = ({ ...props }) => {
  return (
    <Edit
      {...props}
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        phone: data.phone,
        accountId: data.accountId,
        address: data.address,
        wallet: data.wallet,
        balance: data.balance,
        refLevel1: data.refLevel1,
        refLevel2: data.refLevel2,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <NumberInput source="phone" label={USERS_FIELDS_LABELS.PHONE} />

        <TextInput
          source="accountId"
          label={USERS_FIELDS_LABELS.ACCOUNT_ALTUN}
        />
        <NumberInput source="balance" label={USERS_FIELDS_LABELS.BALANCE} />
        <NumberInput
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
        />
        <NumberInput
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
        />
      </SimpleForm>
    </Edit>
  );
};
