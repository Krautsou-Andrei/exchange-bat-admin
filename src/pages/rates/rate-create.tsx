import {
  ArrayInput,
  AutocompleteArrayInput,
  BooleanInput,
  Create,
  NumberInput,
  ReferenceArrayInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const RateCreate = () => (
  <Create redirect="list">
    <SimpleForm
      toolbar={<FormToolbar />}
      defaultValues={{
        ranges: [{}],
        rounded: false,
        showInQrBot: false,
        roundingStep: 100,
      }}
    >
      <TextInput
        source="fromCountry"
        label="From country"
        validate={required()}
      />
      <TextInput
        source="fromCurrency"
        label="From currency"
        validate={required()}
      />
      <TextInput source="toCountry" label="To country" validate={required()} />
      <TextInput
        source="toCurrency"
        label="To currency"
        validate={required()}
      />
      <NumberInput source="order" label="Sort order" defaultValue={0} />
      <ReferenceArrayInput
        source="paymentMethodIds"
        reference="exchange-methods"
        filter={{ type: "PAYMENT" }}
      >
        <AutocompleteArrayInput optionText="title" label="Payment methods" />
      </ReferenceArrayInput>
      <ReferenceArrayInput
        source="receiveMethodIds"
        reference="exchange-methods"
        filter={{ type: "RECEIVE" }}
      >
        <AutocompleteArrayInput optionText="title" label="Receive methods" />
      </ReferenceArrayInput>
      <NumberInput
        source="exchangeMinAmount"
        label="Minimum exchange amount"
        defaultValue={0}
      />
      <BooleanInput source="rounded" label="Round receiving amount down" />
      <BooleanInput
        source="showInQrBot"
        label="Show this direction in QR bot"
      />
      <NumberInput
        source="roundingStep"
        label="Rounding step"
        defaultValue={100}
        min={1}
      />
      <ArrayInput source="ranges" label="Ranges">
        <SimpleFormIterator inline>
          <NumberInput source="minAmount" label="Min amount" />
          <NumberInput source="maxAmount" label="Max amount" />
          <TextInput
            source="fromRate"
            label="First currency amount"
            validate={required()}
          />
          <TextInput
            source="toRate"
            label="Second currency amount"
            validate={required()}
          />
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Create>
);
