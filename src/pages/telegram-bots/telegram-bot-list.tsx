import {
  BooleanField,
  Datagrid,
  FunctionField,
  List,
  TextField,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { CommonToolbar } from "@/features/commonToolbar";

export const TelegramBotList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Название" />
      <FunctionField
        source="functionality"
        label="Функционал"
        render={(record) =>
          record.functionality === "EXCHANGE_BALANCES"
            ? "Проверка балансов бирж"
            : "Создание QR для обмена"
        }
      />
      <TextField source="botUsername" label="Username" />
      <TextField source="appUrl" label="Приложение" />
      <TextField source="adminChatId" label="Admin chat" />
      <BooleanField source="isActive" label="Активен" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
