import {
  BooleanField,
  BooleanInput,
  Datagrid,
  Edit,
  List,
  NumberInput,
  SimpleForm,
  TextField,
  TextInput,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";
import { FormToolbar } from "@/shared/ui/form-toolbar";

export const OfflineCashSettingsList = () => (
  <List perPage={25}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="botTitle" label="Офлайн-бот" />
      <TextField source="documentChatId" label="Канал документов" />
      <BooleanField source="hasDiditApiKey" label="Didit API key" />
      <BooleanField source="hasDriveCredentials" label="Google Drive" />
      <BooleanField source="driveExportEnabled" label="Выгрузка включена" />
      <AdminEditButton />
    </Datagrid>
  </List>
);

export const OfflineCashSettingsEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm toolbar={<FormToolbar canDelete={false} />}>
      <TextInput source="botTitle" label="Офлайн-бот" disabled fullWidth />
      <TextInput
        source="adminChatId"
        label="Чат администраторов офлайн-кассы"
        helperText="Группа или личный чат для подтверждения вывода и служебных уведомлений. Темы не требуются."
        fullWidth
      />
      <TextInput
        source="documentChatId"
        label="ID канала сделок и документов"
        helperText="Обычный Telegram-канал без тем. Добавьте бота администратором канала. Подойдут -100…, @username или ссылка t.me/username."
        fullWidth
      />
      <TextInput
        source="diditApiKey"
        label="Didit API key"
        type="password"
        helperText="Оставьте пустым, чтобы сохранить текущий ключ."
        fullWidth
      />
      <TextInput
        source="diditWebhookSecret"
        label="Didit webhook secret"
        type="password"
        helperText="Оставьте пустым, чтобы сохранить текущий секрет."
        fullWidth
      />
      <TextInput source="diditWorkflowId" label="Didit workflow ID" fullWidth />
      <TextInput
        source="diditApplicationId"
        label="Didit application ID"
        fullWidth
      />
      <NumberInput
        source="diditKycValidityDays"
        label="Срок повторного использования KYC, дней"
        min={0}
        fullWidth
      />
      <TextInput
        source="driveCredentials"
        label="Google credentials JSON"
        type="password"
        multiline
        helperText="Оставьте пустым, чтобы сохранить текущие реквизиты."
        fullWidth
      />
      <TextInput
        source="driveSharedDriveId"
        label="Google Shared Drive ID"
        fullWidth
      />
      <TextInput
        source="driveFolderId"
        label="ID корневой папки Google Drive"
        fullWidth
      />
      <BooleanInput
        source="driveExportEnabled"
        label="Выгружать KYC-документы в Google Drive"
      />
      <NumberInput
        source="taxPercent"
        label="Ставка налога, %"
        min={0}
        fullWidth
      />
      <TextInput source="reportCurrency" label="Валюта отчётности" fullWidth />
    </SimpleForm>
  </Edit>
);
