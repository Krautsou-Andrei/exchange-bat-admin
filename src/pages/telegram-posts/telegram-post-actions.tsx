import SendIcon from "@mui/icons-material/Send";
import type { MouseEvent } from "react";
import { Button, useNotify, useRecordContext, useRefresh } from "react-admin";

import apiInstance from "@/api/axiosInstance";

export const SendTelegramPostButton = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const refresh = useRefresh();

  if (!record?.id) return null;

  const handleSend = async (event: MouseEvent) => {
    event.stopPropagation();
    try {
      await apiInstance.post(`/admin/telegram-posts/${record.id}/send`);
      notify("Пост отправлен в канал", { type: "success" });
      refresh();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Не удалось отправить пост";
      notify(message, { type: "error" });
    }
  };

  return (
    <Button label="Отправить" onClick={handleSend}>
      <SendIcon />
    </Button>
  );
};
