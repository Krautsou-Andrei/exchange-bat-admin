import {
  ArrayInput,
  Edit,
  NumberInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const RateEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm toolbar={<FormToolbar showDelete />}>
      <TextInput source="fromCountry" label="From country" validate={required()} />
      <TextInput source="fromCurrency" label="From currency" validate={required()} />
      <TextInput source="toCountry" label="To country" validate={required()} />
      <TextInput source="toCurrency" label="To currency" validate={required()} />
      <NumberInput
        source="exchangeMinAmount"
        label="Minimum exchange amount"
      />
      <ArrayInput source="ranges" label="Ranges">
        <SimpleFormIterator inline>
          <NumberInput source="minAmount" label="Min amount" />
          <NumberInput source="maxAmount" label="Max amount" />
          <TextInput source="fromRate" label="Direct rate" validate={required()} />
          <TextInput source="toRate" label="Reverse rate" validate={required()} />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
