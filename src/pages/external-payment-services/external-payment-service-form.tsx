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

  return (
    <>
      <TextInput
        source="paymentUrl"
        label="URL оплаты для Digiseller"
        fullWidth
        disabled
      />
      <TextInput
        source="paymentStatusUrl"
        label="URL статуса платежа для Digiseller"
        fullWidth
        disabled
      />
      <TextInput
        source="digisellerStatusCallbackUrl"
        label="URL оповещения Digiseller об изменении статуса"
        fullWidth
        disabled
      />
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
      choices={[{ id: "DIGISELLER", name: "Digiseller" }]}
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
      label="Секретный ключ Digiseller"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit ? "Оставьте пустым, чтобы сохранить текущий секрет" : undefined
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
