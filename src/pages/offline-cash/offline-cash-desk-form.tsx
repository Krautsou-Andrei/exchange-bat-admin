import {
  BooleanInput,
  ReferenceInput,
  SelectInput,
  SimpleForm,
  TextArrayInput,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const OfflineCashDeskForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm toolbar={<FormToolbar canDelete={false} />}>
    <ReferenceInput
      source="botId"
      reference="telegram-bots"
      label="Офлайн-бот"
      perPage={1000}
    >
      <SelectInput optionText="title" validate={required()} fullWidth />
    </ReferenceInput>
    <TextInput
      source="title"
      label="Название кассы"
      validate={required()}
      fullWidth
    />
    <ReferenceInput
      source="assignedCashierId"
      reference="offline-cash-cashiers"
      label="Назначенный кассир"
      perPage={1000}
    >
      <SelectInput
        optionText={(record) => `${record.displayName} (${record.telegramId})`}
        emptyText="Не назначен"
        fullWidth
      />
    </ReferenceInput>
    {!edit ? (
      <TextArrayInput
        source="currencies"
        label="Валюты кассы"
        helperText="USD ONLINE хранится как USDT. Добавление валюты создаёт нулевой остаток."
        fullWidth
      />
    ) : null}
    <BooleanInput source="isActive" label="Касса активна" />
    <BooleanInput source="isStopped" label="Остановить кассу" />
    <TextInput
      source="stoppedReason"
      label="Причина остановки"
      multiline
      fullWidth
    />
  </SimpleForm>
);
