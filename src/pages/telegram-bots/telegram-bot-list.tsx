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
        render={(record) => {
          if (record.functionality === "EXCHANGE_BALANCES") {
            return "Проверка балансов бирж";
          }
          if (record.functionality === "OFFLINE_CASH") {
            return "Офлайн-касса";
          }
          if (record.functionality === "P2P_OPEN_ORDERS") {
            return "Мониторинг P2P-ордеров";
          }
          if (record.functionality === "THAI_NAMES") {
            return "Генератор тайских имён";
          }
          if (record.functionality === "CHANNEL_POSTING") {
            return "Постинг в каналы";
          }
          return "Создание QR для обмена";
        }}
      />
      <TextField source="botUsername" label="Username" />
      <TextField source="appUrl" label="Приложение" />
      <TextField source="adminChatId" label="Чат администраторов" />
      <BooleanField source="isActive" label="Активен" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
