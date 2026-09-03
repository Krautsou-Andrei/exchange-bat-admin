import {
  BooleanInput,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const ExchangeApiAccountForm = ({
  edit = false,
}: {
  edit?: boolean;
}) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{
      exchangeId: "BYBIT",
      apiBaseUrl: "https://api.bybit.com",
      balanceHoldUsd: 0,
      balanceBotEnabled: true,
      p2pBotEnabled: false,
      isActive: true,
    }}
  >
    <TextInput
      source="title"
      label="Название"
      validate={required()}
      fullWidth
    />
    <SelectInput
      source="exchangeId"
      label="Идентификатор биржи"
      choices={[
        { id: "BYBIT", name: "Bybit" },
        { id: "BINGX", name: "BingX" },
        { id: "BINANCE", name: "Binance" },
        { id: "OKX", name: "OKX" },
        { id: "MEXC", name: "MEXC" },
        { id: "HTX", name: "HTX" },
        { id: "BITGET", name: "Bitget" },
        { id: "POLONIEX", name: "Poloniex" },
      ]}
      validate={required()}
      fullWidth
    />
    <TextInput
      source="apiBaseUrl"
      label="API endpoint"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="p2pOpenOrdersPath"
      label="P2P endpoint/path открытых ордеров"
      helperText="Для HTX по умолчанию используется GET /v1/api/c2c/order/history. Можно переопределить, например: GET /v1/api/c2c/order/history?limit=100."
      fullWidth
    />
    <TextInput
      source="apiKey"
      label="Публичный ключ API"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="apiSecret"
      label="Секретный ключ API"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit ? "Оставьте пустым, чтобы сохранить текущий секрет" : undefined
      }
      fullWidth
    />
    <TextInput
      source="apiPassphrase"
      label="API passphrase (OKX / Bitget)"
      type="password"
      helperText="Нужно для OKX и Bitget. Оставьте пустым, чтобы сохранить текущий passphrase."
      fullWidth
    />
    <NumberInput
      source="balanceHoldUsd"
      label="Холд баланса, USD"
      helperText="Эта сумма будет вычитаться из общего баланса биржи в боте."
      min={0}
      fullWidth
    />
    <BooleanInput
      source="balanceBotEnabled"
      label="Активна для бота балансов"
      helperText="Если выключено, бот проверки балансов будет пропускать этот API-аккаунт."
    />
    <BooleanInput
      source="p2pBotEnabled"
      label="Активна для P2P-бота"
      helperText="Если включено, P2P-бот может использовать этот API-аккаунт, даже если он выключен для бота балансов."
    />
    <BooleanInput
      source="isActive"
      label="API-аккаунт включён"
      helperText="Общий выключатель аккаунта. Если выключен — аккаунт не используется ни одним ботом."
    />
  </SimpleForm>
);
