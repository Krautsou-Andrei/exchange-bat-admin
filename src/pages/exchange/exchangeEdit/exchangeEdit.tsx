import type { FC } from "react";
import {
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
} from "react-admin";

import {
  CURRENCY,
  EXCHANGE_FIELDS_LABELS,
  STATUS_EXCHANGE,
  TYPE_EXCHANGE,
} from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";

interface Props {
  className?: string;
}

export const ExchangeEdit: FC<Props> = ({ ...props }) => {
  return (
    <Edit
      {...props}
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        type: data.type,
        fromCurrency: data.fromCurrency,
        toCurrency: data.toCurrency,
        fromAmount: data.fromAmount,
        toAmount: data.toAmount,
        rate: data.rate,
        wallet: data.wallet,
        card: data.card,
        statusPayment: data.payment?.statusPayment,
        statusPayout: data.payout?.statusPayout,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <SelectInput
          source="type"
          choices={TYPE_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.TYPE}
        />
        <SelectInput
          source="fromCurrency"
          choices={CURRENCY}
          label={EXCHANGE_FIELDS_LABELS.FROM_CURRENCY}
        />
        <SelectInput
          source="toCurrency"
          choices={CURRENCY}
          label={EXCHANGE_FIELDS_LABELS.TO_CURRENCY}
        />
        <NumberInput
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
        />
        <NumberInput
          source="toAmount"
          label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT}
        />
        <NumberInput source="rate" label={EXCHANGE_FIELDS_LABELS.RATE} />
        <NumberInput source="card" label={EXCHANGE_FIELDS_LABELS.CARD} />
        <SelectInput
          source="payment.statusPayment"
          choices={STATUS_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYMENT}
        />
        {/* <SelectInput
          source="payout.statusPayout"
          choices={STATUS_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYOUT}
        /> */}
      </SimpleForm>
    </Edit>
  );
};
