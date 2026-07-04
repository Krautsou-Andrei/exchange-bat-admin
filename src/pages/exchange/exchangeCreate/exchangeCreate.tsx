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

import apiInstance from "@/api/axiosInstance";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { CURRENCY, EXCHANGE_FIELDS_LABELS } from "../const";

import { useAdminStore } from "@/entities/admin/model/store/admin.store";
import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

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
const formatRateValue = (value: number) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 6 }).format(value);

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

type RatePair = {
  selectedRange?: {
    rateFromAmount: string;
    rateToAmount: string;
  };
};

const ExchangeAmountInputs = () => {
  const { setValue } = useFormContext();
  const role = useAdminStore((state) => state.role);
  const [editedFields, setEditedFields] = useState<ExchangeAmountField[]>([]);
  const [isInverseRate, setIsInverseRate] = useState(false);
  const [rateLimits, setRateLimits] = useState<{
    system: number;
    min: number;
    max: number;
    rateCurrency: string;
    unitCurrency: string;
    configuredRateIsInverse: boolean;
  } | null>(null);
  const [rateLimitsError, setRateLimitsError] = useState("");
  const values = useWatch({ name: ["fromAmount", "toAmount", "rate"] });
  const [fromCurrency, toCurrency] = useWatch({
    name: ["fromCurrency", "toCurrency"],
  });
  const [fromAmount, toAmount, rate] = useMemo(
    () => [
      normalizeNumber(values?.[0]),
      normalizeNumber(values?.[1]),
      normalizeNumber(values?.[2]),
    ],
    [values],
  );
  const rawRate = values?.[2];
  const configuredRateIsInverse = rateLimits?.configuredRateIsInverse ?? false;
  const effectiveRate = rate
    ? configuredRateIsInverse !== isInverseRate
      ? roundRate(1 / rate)
      : rate
    : undefined;
  const displayedRateLimits = useMemo(() => {
    if (!rateLimits) return null;

    return isInverseRate
      ? {
          system: 1 / rateLimits.system,
          min: 1 / rateLimits.max,
          max: 1 / rateLimits.min,
          rateCurrency: rateLimits.unitCurrency,
          unitCurrency: rateLimits.rateCurrency,
        }
      : rateLimits;
  }, [isInverseRate, rateLimits]);

  useEffect(() => {
    setIsInverseRate(false);
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    if (
      role !== ADMIN_ROLES.OPERATOR ||
      !fromCurrency ||
      !toCurrency ||
      !fromAmount
    ) {
      setRateLimits(null);
      setRateLimitsError("");
      return;
    }

    let active = true;
    const timer = window.setTimeout(async () => {
      try {
        const { data } = await apiInstance.get<RatePair[]>("/rates", {
          params: { fromCurrency, toCurrency, amount: fromAmount },
        });
        const range = data[0]?.selectedRange;
        const systemFrom = Number(range?.rateFromAmount);
        const systemTo = Number(range?.rateToAmount);
        const calculationRate = systemTo / systemFrom;

        if (
          !range ||
          !Number.isFinite(calculationRate) ||
          calculationRate <= 0
        ) {
          throw new Error("Для выбранной суммы не найден системный курс");
        }

        if (active) {
          const configuredRateIsInverse = systemFrom > systemTo;
          const displayedSystemRate = configuredRateIsInverse
            ? systemFrom / systemTo
            : systemTo / systemFrom;

          setRateLimits({
            system: displayedSystemRate,
            min: displayedSystemRate * 0.98,
            max: displayedSystemRate * 1.02,
            rateCurrency: configuredRateIsInverse ? fromCurrency : toCurrency,
            unitCurrency: configuredRateIsInverse ? toCurrency : fromCurrency,
            configuredRateIsInverse,
          });
          setRateLimitsError("");
        }
      } catch (error) {
        if (active) {
          setRateLimits(null);
          setRateLimitsError(
            error instanceof Error
              ? error.message
              : "Не удалось получить допустимый курс",
          );
        }
      }
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [fromAmount, fromCurrency, role, toCurrency]);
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
    if (!targetField || (role === ADMIN_ROLES.OPERATOR && !rateLimits)) {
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
        const calculationRate = getRateValue(fromAmount, toAmount);
        const nextValue = String(
          configuredRateIsInverse !== isInverseRate
            ? roundRate(1 / calculationRate)
            : calculationRate,
        );

        if (nextValue !== normalizeDecimalString(rawRate)) {
          setValue("rate", nextValue, { shouldDirty: true });
        }
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [
    configuredRateIsInverse,
    effectiveRate,
    fromAmount,
    isInverseRate,
    rawRate,
    rateLimits,
    role,
    setValue,
    targetField,
    toAmount,
  ]);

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
                  if (rate) {
                    setValue("rate", String(roundRate(1 / rate)), {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                  }
                  setIsInverseRate((value) => !value);
                }}
              >
                1/x
              </Button>
            }
          />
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
        {role === ADMIN_ROLES.OPERATOR && displayedRateLimits ? (
          <div className="mr-auto text-sm text-sky-100">
            <div>
              Системный курс:{" "}
              <strong>{formatRateValue(displayedRateLimits.system)}</strong>{" "}
              {displayedRateLimits.rateCurrency} за 1{" "}
              {displayedRateLimits.unitCurrency}
            </div>
            <div>
              Допустимо: от{" "}
              <strong>{formatRateValue(displayedRateLimits.min)}</strong> до{" "}
              <strong>{formatRateValue(displayedRateLimits.max)}</strong>{" "}
              {displayedRateLimits.rateCurrency} за 1{" "}
              {displayedRateLimits.unitCurrency}
            </div>
            {isInverseRate ? (
              <div className="mt-1 text-sky-300">
                Включён обратный курс 1/x.
              </div>
            ) : null}
          </div>
        ) : null}
        {role === ADMIN_ROLES.OPERATOR && rateLimitsError ? (
          <div className="mr-auto text-sm text-red-300">{rateLimitsError}</div>
        ) : null}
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
