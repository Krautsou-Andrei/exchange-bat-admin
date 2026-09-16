import {
  AutocompleteInput,
  BooleanInput,
  ReferenceInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

const splitIps = (value: unknown) =>
  String(value || "")
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

const joinIps = (value: unknown) =>
  Array.isArray(value) ? value.join("\n") : String(value || "");

export const ExternalPaymentPartnerForm = ({
  edit = false,
}: {
  edit?: boolean;
}) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{
      allowedIps: [],
      isActive: true,
    }}
  >
    <ReferenceInput
      source="serviceId"
      reference="external-payment-services"
      filter={{ type: "API" }}
      label="Внешний платёжный сервис"
      perPage={100}
    >
      <AutocompleteInput
        validate={required()}
        optionText={(record) =>
          record
            ? `${record.title || record.id} (${record.type || "тип не указан"})`
            : ""
        }
        helperText="Выберите сервис типа «API для стороннего сервиса»."
        fullWidth
      />
    </ReferenceInput>
    <TextInput
      source="title"
      label="Название партнёра"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="apiKey"
      label="API key партнёра"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="secret"
      label="HMAC secret партнёра"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit ? "Оставьте пустым, чтобы сохранить текущий секрет" : undefined
      }
      fullWidth
    />
    <TextInput
      source="allowedIps"
      label="Разрешенные IP партнёра (необязательно)"
      helperText="Прямой API использует API key и HMAC, поэтому статический IP не нужен. Оставьте поле пустым."
      multiline
      minRows={3}
      format={joinIps}
      parse={splitIps}
      fullWidth
    />
    <BooleanInput source="isActive" label="Партнёр активен" />
  </SimpleForm>
);
