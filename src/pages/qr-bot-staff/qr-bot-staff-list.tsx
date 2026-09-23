import {
  BooleanField,
  Datagrid,
  FunctionField,
  List,
  NumberField,
  ReferenceField,
  TextField,
  TextInput,
} from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

const filters = [
  <TextInput source="botId" label="Bot ID" key="botId" />,
  <TextInput source="telegramId" label="Telegram ID" key="telegramId" />,
  <TextInput source="role" label="Role" key="role" />,
];

export const QrBotStaffList = () => (
  <List
    filters={filters}
    perPage={25}
    actions={<CommonToolbar haveCreate haveFilters />}
  >
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <ReferenceField source="botId" reference="telegram-bots" label="Бот">
        <TextField source="title" />
      </ReferenceField>
      <FunctionField
        source="role"
        label="Роль"
        render={(record) =>
          record.role === "SELLER" ? "Продавец" : "Менеджер"
        }
      />
      <TextField source="telegramId" label="Telegram ID" />
      <TextField source="notificationChatId" label="Канал менеджера" />
      <TextField source="username" label="Username" />
      <NumberField source="minRatePercent" label="Минус %" />
      <BooleanField source="hasAccess" label="Доступ" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
