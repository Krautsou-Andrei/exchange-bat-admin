import {
  BooleanInput,
  FormDataConsumer,
  NumberInput,
  ReferenceInput,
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
            ? "POST: создать QR-платёж для партнёра"
            : "URL оплаты для Digiseller"
        }
        fullWidth
        disabled
      />
      <TextInput
        source="paymentStatusUrl"
        label={
          isApiService
            ? "GET: получить статус платежа партнёра"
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
      rubPaymentProvider: "CBR",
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
      helperText="Только для Digiseller. Для API-сервиса оставьте пустым."
      fullWidth
    />
    <TextInput
      source="paymentMethodId"
      label="ID способа оплаты в Digiseller"
      helperText="Только для Digiseller. Для API-сервиса оставьте пустым."
      fullWidth
    />
    <TextInput
      source="secret"
      label="Внутренний секрет сервиса"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit
          ? "Оставьте пустым, чтобы сохранить текущий секрет. Для Digiseller это секрет Digiseller. Для API укажите случайный внутренний секрет: партнёру он не выдаётся."
          : "Для Digiseller укажите секрет Digiseller. Для API укажите случайный внутренний секрет: партнёру выдаётся отдельный HMAC secret в карточке партнёра."
      }
      fullWidth
    />
    <TextInput
      source="allowedIps"
      label="Разрешённые IP для Digiseller"
      helperText="Только для Digiseller. Прямой API партнёров не требует статический IP, оставьте пустым."
      multiline
      minRows={3}
      format={joinIps}
      parse={splitIps}
      fullWidth
    />
    <SelectInput
      source="rubPaymentProvider"
      label="Провайдер QR для внешнего платежа"
      choices={[
        { id: "CBR", name: "ЦБ / RUB_PAYMENT_API" },
        { id: "RAPIRA", name: "Rapira / NSPK_PAYMENT_API" },
        { id: "ARBIPAY", name: "ARBIPAY / SBP RUB" },
        { id: "TWO_CAN", name: "2can / SBP RUB" },
        { id: "MULTIFLOW", name: "MultiFlow / SBP RUB" },
        { id: "DOVERKAPAY", name: "DoverkaPay / SBP RUB" },
      ]}
      helperText="Выберите провайдера QR. DoverkaPay использует локально рассчитанную RUB-сумму и не меняет источник курса ЦБ/Rapira. Секреты провайдеров хранятся только в backend."
      fullWidth
    />
    <SelectInput
      source="rubPaymentRateSource"
      label="Источник курса для внешнего платежа"
      choices={[
        { id: "CBR", name: "ЦБ" },
        { id: "RAPIRA", name: "Rapira" },
      ]}
      helperText="DoverkaPay получает уже рассчитанную EX88 сумму в RUB. Его собственные курсы не используются."
      fullWidth
    />
    <ReferenceInput
      source="multiflowKycUserId"
      reference="users"
      label="Пользователь Didit для MultiFlow"
      perPage={1000}
    >
      <SelectInput
        optionText={(record) =>
          `${record.telegramId || ""} — ${record.username || record.id}`
        }
        emptyText="Не выбран"
        fullWidth
      />
    </ReferenceInput>
    <FormDataConsumer>
      {({ formData }) =>
        formData.type === "API" ? (
          <TextInput
            source="telegramStatusChatId"
            label="Telegram ID канала статусов"
            helperText="Укажите ID канала в формате -100…; основной бот EX88 должен быть администратором канала с правом публикации сообщений."
            fullWidth
          />
        ) : null
      }
    </FormDataConsumer>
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
