import type { FC } from "react";
import {
  AutocompleteInput,
  Create,
  NumberInput,
  ReferenceInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { TRASACTION_FIELDS_LABELS } from "../const";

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

export const TransactionCreate: FC<Props> = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        userId: data.userId,
        fromCurrency: data.currency_from,
        toCurrency: data.currency_to,
        amount: data.amount,
        commission: data.commission,
        walletFrom: data.wallet_from,
        walletTo: data.wallet_to,
        addressTo: data.address_to,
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
      </SimpleForm>
    </Create>
  );
};
