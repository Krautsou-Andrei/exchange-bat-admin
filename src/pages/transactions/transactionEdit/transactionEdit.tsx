import type { FC } from "react";
import {
  Edit,
  ListButton,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  TopToolbar,
  useRecordContext,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { STATUS_TRANSACTIONS, TRASACTION_FIELDS_LABELS } from "../const";

interface Props {
  className?: string;
}

export const TransactionEdit: FC<Props> = ({ ...props }) => {
  return (
    <Edit
      {...props}
      actions={<EditActions />}
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        currency_from: data.currency_from,
        currency_to: data.currency_to,
        wallet_from: data.wallet_from,
        wallet_to: data.wallet_to,
        amount: data.amount,
        commission: data.commission,
        address_from: data.address_from,
        address_to: data.address_to,
        tariff: data.tariff,
        status: data.status,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <NumberInput source="amount" label={TRASACTION_FIELDS_LABELS.AMOUNT} />
        <NumberInput
          source="commission"
          label={TRASACTION_FIELDS_LABELS.COMMISSION}
        />
        <TextInput
          source="currency_from"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_FROM}
        />
        <TextInput
          source="currency_to"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_TO}
        />
        <TextInput
          source="wallet_from"
          label={TRASACTION_FIELDS_LABELS.WALLET_FROM}
        />
        <TextInput
          source="wallet_to"
          label={TRASACTION_FIELDS_LABELS.WALLET_TO}
        />

        <TextInput
          source="address_to"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_TO}
        />
        <TransactionStatusInput />
      </SimpleForm>
    </Edit>
  );
};

const TransactionStatusInput = () => {
  const record = useRecordContext();

  return (
    <SelectInput
      source="status"
      choices={STATUS_TRANSACTIONS}
      disabled={record?.status === "OK"}
      label={TRASACTION_FIELDS_LABELS.STATUS}
    />
  );
};

const EditActions = () => (
  <TopToolbar>
    <ListButton label="Назад" />
  </TopToolbar>
);
