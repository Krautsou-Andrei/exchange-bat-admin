import {
  AutocompleteArrayInput,
  BooleanInput,
  ReferenceArrayInput,
  SelectInput,
  SimpleForm,
  TextInput,
  required,
} from "react-admin";

import { FormToolbar } from "@/shared/ui/form-toolbar";

export const TelegramBotForm = ({ edit = false }: { edit?: boolean }) => (
  <SimpleForm
    toolbar={<FormToolbar showDelete={edit} />}
    defaultValues={{ isActive: true, functionality: "EXCHANGE_QR" }}
  >
    <SelectInput
      source="functionality"
      label="Функционал бота"
      choices={[
        { id: "EXCHANGE_QR", name: "Создание QR для обмена" },
        { id: "EXCHANGE_BALANCES", name: "Проверка балансов бирж" },
        { id: "THAI_NAMES", name: "Генератор тайских имён" },
      ]}
      validate={required()}
      fullWidth
    />
    <ReferenceArrayInput
      source="allowedAdminIds"
      reference="bot-access-admins"
      label="Админы и операторы с доступом"
      perPage={1000}
    >
      <AutocompleteArrayInput
        optionText={(record) =>
          `${record.telegramId || "без Telegram ID"} — ${record.username} (${record.role})`
        }
        helperText="Супер-админ имеет доступ всегда. Остальных сотрудников нужно назначить явно."
        fullWidth
      />
    </ReferenceArrayInput>
    <TextInput
      source="title"
      label="TITLE_APP"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="botToken"
      label="BOT_TOKEN"
      type="password"
      validate={edit ? undefined : required()}
      helperText={
        edit ? "Оставьте пустым, чтобы сохранить текущий токен" : undefined
      }
      fullWidth
    />
    <TextInput
      source="botUsername"
      label="BOT_USERNAME"
      validate={required()}
      fullWidth
    />
    <TextInput source="adminChatId" label="TELEGRAM_ADMIN_CHAT_ID" fullWidth />
    <TextInput
      source="appUrl"
      label="APP_URL"
      helperText="Не требуется для бота проверки балансов."
      fullWidth
    />
    <TextInput
      source="telegramChannelApp"
      label="TELEGRAM_CHANEL_APP"
      fullWidth
    />
    <BooleanInput source="isActive" label="Бот активен" />
  </SimpleForm>
);
