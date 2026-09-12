import {
  BooleanInput,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
  useRecordContext,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

const splitIps = (value: unknown) =>
  String(value || "")
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

const joinIps = (value: unknown) =>
  Array.isArray(value) ? value.join("\n") : String(value || "");

const DigisellerReadonlyUrls = () => {
  const record = useRecordContext();

  if (!record?.paymentUrl) return null;

  const isApiService = record.type === "API";

  return (
    <>
      <TextInput
        source="paymentUrl"
        label={
          isApiService
            ? "Backend URL создания API-платежа"
            : "URL оплаты для Digiseller"
        }
        fullWidth
        disabled
      />
      <TextInput
        source="paymentStatusUrl"
        label={
          isApiService
            ? "Backend URL статуса API-платежа"
            : "URL статуса платежа для Digiseller"
        }
        fullWidth
        disabled
      />
      {!isApiService ? (
        <TextInput
          source="digisellerStatusCallbackUrl"
          label="URL оповещения Digiseller об изменении статуса"
          fullWidth
          disabled
        />
      ) : null}
    </>
  );
};

export const ExternalPaymentServiceForm = ({
  edit = false,
}: {
  edit?: boolean;
}) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{
      type: "DIGISELLER",
      allowedIps: [],
      isActive: true,
      rubPaymentRateSource: "CBR",
    }}
  >
    <TextInput
      source="title"
      label="Название сервиса"
      validate={required()}
      fullWidth
    />
    <SelectInput
      source="type"
      label="Тип сервиса"
      choices={[
        { id: "DIGISELLER", name: "Digiseller" },
        { id: "API", name: "API для стороннего сервиса" },
      ]}
      validate={required()}
      fullWidth
    />
    <TextInput
      source="sellerId"
      label="Seller ID"
      helperText="Необязательно. Если указать, входящие запросы с другим seller_id будут отклоняться."
      fullWidth
    />
    <TextInput
      source="paymentMethodId"
      label="ID способа оплаты в Digiseller"
      helperText="ID из таблицы способов оплаты Digiseller. Используется как подсказка/резерв."
      fullWidth
    />
    <TextInput
      source="secret"
      label="Секретный ключ"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit
          ? "Оставьте пустым, чтобы сохранить текущий секрет. Для Digiseller — секрет Digiseller, для API — HMAC secret."
          : "Для Digiseller — секрет Digiseller, для API — HMAC secret."
      }
      fullWidth
    />
    <TextInput
      source="allowedIps"
      label="Разрешенные IP"
      helperText="Необязательно. По одному IP на строку или через запятую."
      multiline
      minRows={3}
      format={joinIps}
      parse={splitIps}
      fullWidth
    />
    <SelectInput
      source="rubPaymentRateSource"
      label="Источник QR для внешнего платежа"
      choices={[
        { id: "CBR", name: "ЦБ / RUB_PAYMENT_API" },
        { id: "RAPIRA", name: "Rapira / NSPK_PAYMENT_API" },
      ]}
      helperText="CBR создаёт QR через настройки RUB_PAYMENT_* этого сервиса. RAPIRA создаёт QR через NSPK_PAYMENT_* из env, как в основном QR-флоу."
      fullWidth
    />
    <NumberInput
      source="rubPaymentCostPercent"
      label="Себестоимость для внешнего платежа, %"
      helperText="Сохраняется для этого сервиса отдельно от общих настроек курсов."
      fullWidth
    />
    <NumberInput
      source="rubPaymentMarginPercent"
      label="Маржа для внешнего платежа, %"
      helperText="Сохраняется для этого сервиса отдельно от общих настроек курсов."
      fullWidth
    />
    <BooleanInput source="isActive" label="Сервис подключен" />
    <DigisellerReadonlyUrls />
  </SimpleForm>
);
