import {
  BooleanField,
  Datagrid,
  DateField,
  FunctionField,
  List,
  TextField,
} from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { SendTelegramPostButton } from "./telegram-post-actions";

const scheduleLabels: Record<string, string> = {
  NONE: "Без расписания",
  DAILY: "Ежедневно",
  WEEKLY: "По дням недели",
  DATES: "По датам",
  INTERVAL: "Интервал",
};

export const TelegramPostList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Название" />
      <TextField source="templateKey" label="Ключ" />
      <TextField source="channelChatId" label="Канал" />
      <FunctionField
        source="scheduleType"
        label="Расписание"
        render={(record) => scheduleLabels[record.scheduleType] || record.scheduleType}
      />
      <DateField source="nextRunAt" label="Следующая отправка" showTime />
      <DateField source="lastSentAt" label="Последняя авто" showTime />
      <BooleanField source="createButtonForPost" label="Кнопка в боте" />
      <BooleanField source="isActive" label="Активно" />
      <SendTelegramPostButton />
      <AdminEditButton />
    </Datagrid>
  </List>
);
