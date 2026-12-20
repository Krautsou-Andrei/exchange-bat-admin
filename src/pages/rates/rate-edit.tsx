import {
  ArrayInput,
  AutocompleteArrayInput,
  BooleanInput,
  Edit,
  NumberInput,
  ReferenceArrayInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  SimpleFormIterator,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { RateAutoUpdateInputs } from "./rate-auto-update-inputs";

export const RateEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm toolbar={<FormToolbar showDelete />}>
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
      <NumberInput source="order" label="Sort order" />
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
      <NumberInput source="exchangeMinAmount" label="Minimum exchange amount" />
      <BooleanInput source="rounded" label="Round receiving amount down" />
      <BooleanInput
        source="showInQrBot"
        label="Show this direction in QR bot"
      />
      <BooleanInput
        source="hiddenInMiniApp"
        label="Hide this direction in mini app"
      />
      <NumberInput source="roundingStep" label="Rounding step" min={1} />
      <BooleanInput
        source="offlineCashEnabled"
        label="Доступна для офлайн-кассы"
      />
      <BooleanInput
        source="offlineCashSuspended"
        label="Временно остановить обмен в офлайн-кассе"
      />
      <NumberInput
        source="offlineRoundingFromStep"
        label="Офлайн: шаг округления первой валюты"
        min={0}
        helperText="0 — округление для этой стороны не применяется"
      />
      <NumberInput
        source="offlineRoundingToStep"
        label="Офлайн: шаг округления второй валюты"
        min={0}
        helperText="0 — округление для этой стороны не применяется"
      />
      <NumberInput
        source="offlineCostRate"
        label="Себестоимость для офлайн-кассы"
        helperText="Используется только для отчётности по завершённым офлайн-сделкам."
        min={0}
        fullWidth
      />
      <RateAutoUpdateInputs />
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
          <SelectInput
            source="updateMode"
            label="Обновление диапазона"
            choices={[
              { id: "PERCENT", name: "В процентах" },
              { id: "ABSOLUTE", name: "На значение (копейки)" },
            ]}
          />
          <ReferenceInput
            source="receiveMethodId"
            reference="exchange-methods"
            filter={{ type: "RECEIVE" }}
          >
            <SelectInput
              optionText="title"
              label="Receive method for this rate"
              emptyText="All receive methods"
            />
          </ReferenceInput>
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);
