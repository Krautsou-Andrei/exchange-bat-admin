import { Button, InputAdornment } from "@mui/material";
import type { FC, ReactNode } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";
import { useFormContext, useWatch } from "react-hook-form";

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

  const telegramId = user.telegramId || user.id || "";
  const username = user.username ? "@" + user.username : "";

  return [telegramId, username].filter(Boolean).join(" · ");
};

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

const normalizeDecimalString = (value: unknown) =>
  String(value ?? "")
    .trim()
    .replace(",", ".");

const normalizeNumber = (value: unknown) => {
  const normalized = Number(normalizeDecimalString(value));

  return Number.isFinite(normalized) ? normalized : undefined;
};

const roundWhole = (value: number) => Math.round(value);

const roundRate = (value: number) => Math.round(value * 1000000) / 1000000;

const positiveNumberValidate = (value: unknown) => {
  const str = String(value ?? "").trim();
  if (!str) return "Обязательное поле";
  const num = Number(str.replace(",", "."));
  if (isNaN(num) || num <= 0) return "Должно быть положительным числом";
  return undefined;
};

type ExchangeAmountField = "fromAmount" | "toAmount" | "rate";

const getRateValue = (fromAmount: number, toAmount: number) =>
  roundRate(toAmount / fromAmount);
const ExchangeAmountInputs = () => {
  const { setValue } = useFormContext();
  const [editedFields, setEditedFields] = useState<ExchangeAmountField[]>([]);
  const [isInverseRate, setIsInverseRate] = useState(false);
  const values = useWatch({ name: ["fromAmount", "toAmount", "rate"] });
  const [fromAmount, toAmount, rate] = useMemo(
    () => [
      normalizeNumber(values?.[0]),
      normalizeNumber(values?.[1]),
      normalizeNumber(values?.[2]),
    ],
    [values],
  );
  const rawRate = values?.[2];
  const inverseRate = rate ? roundRate(1 / rate) : undefined;
  const effectiveRate = isInverseRate ? inverseRate : rate;
  const targetField = useMemo<ExchangeAmountField | null>(() => {
    const filledFields = [
      fromAmount ? "fromAmount" : null,
      toAmount ? "toAmount" : null,
      effectiveRate ? "rate" : null,
    ].filter(Boolean) as ExchangeAmountField[];

    if (filledFields.length === 2) {
      return (
        (["fromAmount", "toAmount", "rate"] as ExchangeAmountField[]).find(
          (field) => !filledFields.includes(field),
        ) || null
      );
    }

    if (filledFields.length === 3 && editedFields.length >= 2) {
      return (
        (["fromAmount", "toAmount", "rate"] as ExchangeAmountField[]).find(
          (field) => !editedFields.includes(field),
        ) || null
      );
    }

    return null;
  }, [editedFields, effectiveRate, fromAmount, toAmount]);

  const markEdited = useCallback((field: ExchangeAmountField) => {
    setEditedFields((current) =>
      [...current.filter((item) => item !== field), field].slice(-2),
    );
  }, []);

  const resetAmounts = useCallback(() => {
    (["fromAmount", "toAmount", "rate"] as ExchangeAmountField[]).forEach(
      (field) => {
        setValue(field, "", { shouldDirty: true, shouldValidate: true });
      },
    );
    setIsInverseRate(false);
    setEditedFields([]);
  }, [setValue]);

  useEffect(() => {
    if (!targetField) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (targetField === "fromAmount" && toAmount && effectiveRate) {
        const nextValue = roundWhole(toAmount / effectiveRate);

        if (nextValue !== fromAmount) {
          setValue("fromAmount", nextValue, { shouldDirty: true });
        }
      }

      if (targetField === "toAmount" && fromAmount && effectiveRate) {
        const nextValue = roundWhole(fromAmount * effectiveRate);

        if (nextValue !== toAmount) {
          setValue("toAmount", nextValue, { shouldDirty: true });
        }
      }

      if (targetField === "rate" && fromAmount && toAmount) {
        const nextValue = String(getRateValue(fromAmount, toAmount));

        if (nextValue !== normalizeDecimalString(rawRate)) {
          setValue("rate", nextValue, { shouldDirty: true });
        }
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [effectiveRate, fromAmount, rawRate, setValue, targetField, toAmount]);

  return (
    <div className="my-3 w-full max-w-3xl rounded-lg border border-sky-300 bg-gray-900 p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-3">
        <TrackedTextInput
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
          onEdited={() => markEdited("fromAmount")}
          required
          validate={positiveNumberValidate}
        />
        <div>
          <TrackedTextInput
            source="rate"
            label={EXCHANGE_FIELDS_LABELS.RATE}
            onEdited={() => markEdited("rate")}
            required
            validate={positiveNumberValidate}
            endAdornment={
              <Button
                size="small"
                variant={isInverseRate ? "contained" : "outlined"}
                disabled={!rate}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  markEdited("rate");
                  setIsInverseRate((value) => !value);
                }}
              >
                1/x
              </Button>
            }
          />
          {isInverseRate && inverseRate ? (
            <div className="mt-1 rounded-md bg-sky-950/60 px-3 py-2 text-sm text-sky-100">
              Применен обратный курс: {inverseRate}
            </div>
          ) : null}
        </div>

        <TrackedTextInput
          source="toAmount"
          label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT}
          onEdited={() => markEdited("toAmount")}
          required
          validate={positiveNumberValidate}
        />
      </div>
      <div className="mt-3 flex justify-end border-t border-sky-100 pt-3">
        <Button size="small" variant="outlined" onClick={resetAmounts}>
          Сбросить
        </Button>
      </div>
    </div>
  );
};

const TrackedTextInput = ({
  source,
  label,
  onEdited,
  endAdornment,
  required,
  validate,
}: {
  source: ExchangeAmountField;
  label: string;
  onEdited: () => void;
  endAdornment?: ReactNode;
  required?: boolean;
  validate?: (value: unknown) => string | undefined;
}) => (
  <TextInput
    source={source}
    label={label}
    onChange={() => {
      onEdited();
    }}
    required={required}
    validate={validate}
    InputProps={
      endAdornment
        ? {
            endAdornment: (
              <InputAdornment position="end">{endAdornment}</InputAdornment>
            ),
          }
        : undefined
    }
  />
);

export const ExchangeCreate: FC<Props> = ({ ...props }) => {
  return (
    <Create
      {...props}
      redirect="list"
      transform={(data) => ({
        userId: data.userId,
        fromCurrency: data.fromCurrency,
        toCurrency: data.toCurrency,
        fromAmount: normalizeNumber(data.fromAmount),
        toAmount: normalizeNumber(data.toAmount),
        rate: normalizeDecimalString(data.rate),
        paymentMethod: data.paymentMethod,
        phone: emptyToUndefined(data.phone),
      })}
    >
      <SimpleForm toolbar={<FormToolbar />}>
        <ReferenceInput source="userId" reference="users" label="Пользователь">
          <AutocompleteInput
            optionText={formatUserOption}
            filterToQuery={(searchText) => ({ search: searchText })}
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
        <ExchangeAmountInputs />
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
