import type { FC } from "react";
import {
  AutocompleteInput,
  Create,
  NumberInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { CURRENCY, EXCHANGE_FIELDS_LABELS } from "../const";

type UserChoice = {
  id?: string;
  username?: string;
  telegramId?: string;
  phone?: string;
};

interface Props {
  className?: string;
}

const formatUserOption = (user?: UserChoice) => {
  if (!user) {
    return "";
  }

  const name = user.username || user.phone || user.telegramId || user.id || "";
  return `${name}${user.id ? ` (${user.id})` : ""}`;
};

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

export const ExchangeCreate: FC<Props> = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        userId: data.userId,
        fromCurrency: data.fromCurrency,
        toCurrency: data.toCurrency,
        fromAmount: data.fromAmount,
        toAmount: data.toAmount,
        rate: String(data.rate ?? ""),
        paymentMethod: data.paymentMethod,
        phone: emptyToUndefined(data.phone),
      })}
    >
      <SimpleForm toolbar={<FormToolbar />}>
        <ReferenceInput source="userId" reference="users" label="Пользователь">
          <AutocompleteInput
            optionText={formatUserOption}
            filterToQuery={(searchText) => ({ username: searchText })}
            label="Пользователь"
            fullWidth
          />
        </ReferenceInput>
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
        <TextInput source="rate" label={EXCHANGE_FIELDS_LABELS.RATE} />
        <ReferenceInput
          source="paymentMethod"
          reference="exchange-methods"
          label={EXCHANGE_FIELDS_LABELS.PAYMENT_METHOD}
          filter={{ type: "PAYMENT" }}
        >
          <AutocompleteInput
            optionText="title"
            optionValue="id"
            label={EXCHANGE_FIELDS_LABELS.PAYMENT_METHOD}
            fullWidth
          />
        </ReferenceInput>
        <TextInput source="phone" label={EXCHANGE_FIELDS_LABELS.PHONE} />
      </SimpleForm>
    </Create>
  );
};
