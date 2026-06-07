import { Create, NumberInput, SimpleForm, TextInput } from "react-admin";

export const RateCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="fromCountry" label="From country" required />
      <TextInput source="fromCurrency" label="From currency" required />
      <TextInput source="toCountry" label="To country" required />
      <TextInput source="toCurrency" label="To currency" required />
      <TextInput source="fromRate" label="Buy rate" required />
      <TextInput source="toRate" label="Sell rate" required />
      <NumberInput source="minAmount" label="Min amount" required />
      <NumberInput source="maxAmount" label="Max amount" />
    </SimpleForm>
  </Create>
);
