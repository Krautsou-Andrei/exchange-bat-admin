import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SendIcon from "@mui/icons-material/Send";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import type { FC, MouseEvent } from "react";
import { useState } from "react";
import { DataTable, List } from "react-admin";
import { useNotify, useRedirect, useRefresh } from "react-admin";

import type { User } from "@/pages/users/model/user.types";

import { CopyableField } from "@/ui/copyable-field";

import apiInstance from "@/api/axiosInstance";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { EXCHANGE_FIELDS_LABELS, formatExchangeStatus } from "../const";

import { ExchangeToolbar } from "./exchange-toolbar";
import { ExchangeFilter } from "./ui/exchange-filter";

type ExchangeListRecord = {
  id: string;
  createdAt?: string;
  fromCurrency?: string;
  toCurrency?: string;
  phone?: string;
  statusExchange?: string;
  paymentMethod?: string;
  payment?: {
    paymentMethod?: string;
    paymentUrl?: string | null;
    qrUrl?: string | null;
    payerName?: string | null;
    responseAmount?: number | null;
    responseCurrency?: string | null;
    statusPayment?: string;
  };
  user?: {
    username?: string;
    firstName?: string | null;
    lastName?: string | null;
  };
};

export const ExchangeList: FC = ({ ...props }) => {
  return (
    <List {...props} filters={ExchangeFilter} actions={<ExchangeToolbar />}>
      <DataTable bulkActionButtons={false}>
        <DataTable.Col source="id" disableSort />
        <DataTable.Col
          source="userId"
          disableSort
          label={EXCHANGE_FIELDS_LABELS.USER_ID}
          render={(record: User) => (
            <CopyableField record={record} source="userId" />
          )}
        />
        <DataTable.Col
          source="user.username"
          label={EXCHANGE_FIELDS_LABELS.USER_NAME}
          disableSort
        />
        <DataTable.Col
          label={EXCHANGE_FIELDS_LABELS.USER_FULL_NAME}
          render={(record: ExchangeListRecord) =>
            [record.user?.firstName, record.user?.lastName]
              .filter(Boolean)
              .join(" ")
          }
          disableSort
        />
        <DataTable.Col
          className="text-nowrap"
          source="phone"
          label={EXCHANGE_FIELDS_LABELS.PHONE}
          render={(record: User) =>
            record.phone ? (
              <CopyableField record={record} source="phone" />
            ) : null
          }
          disableSort
        />
        <DataTable.Col
          source="payment.payerName"
          label={EXCHANGE_FIELDS_LABELS.PAYER_NAME}
          render={(record: ExchangeListRecord) =>
            record.payment?.payerName || ""
          }
          disableSort
        />
        <DataTable.Col
          source="payment.responseAmount"
          label={EXCHANGE_FIELDS_LABELS.RESPONSE_AMOUNT}
          render={(record: ExchangeListRecord) =>
            record.payment?.responseAmount ?? ""
          }
          disableSort
        />
        <DataTable.Col
          source="payment.responseCurrency"
          label={EXCHANGE_FIELDS_LABELS.RESPONSE_CURRENCY}
          render={(record: ExchangeListRecord) =>
            record.payment?.responseCurrency || ""
          }
          disableSort
        />
        <DataTable.Col
          source="fromCurrency"
          label={EXCHANGE_FIELDS_LABELS.FROM_CURRENCY}
          disableSort
        />
        <DataTable.Col
          source="toCurrency"
          label={EXCHANGE_FIELDS_LABELS.TO_CURRENCY}
          disableSort
        />
        <DataTable.Col
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="toAmount"
          label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="rate"
          label={EXCHANGE_FIELDS_LABELS.RATE}
          disableSort
        />
        <DataTable.Col
          source="statusExchange"
          label={EXCHANGE_FIELDS_LABELS.STATUS}
          render={(record: ExchangeListRecord) =>
            formatExchangeStatus(
              record.statusExchange || record.payment?.statusPayment,
            )
          }
          disableSort
        />
        <DataTable.Col
          label="Действия"
          render={(record: ExchangeListRecord) => (
            <ExchangeActionsButton record={record} />
          )}
          disableSort
        />
        <DataTable.Col
          source="createdAt"
          label={EXCHANGE_FIELDS_LABELS.CREATED_AT}
          render={(record: ExchangeListRecord) =>
            formatDateTime(record.createdAt)
          }
          disableSort
        />
        <DataTable.Col
          render={(record: ExchangeListRecord) => (
            <div className="flex flex-col gap-1">
              {record.statusExchange === "OK" ? (
                <CopyExchangeButton record={record} />
              ) : (
                <AdminEditButton record={record} />
              )}
            </div>
          )}
          disableSort
        />
      </DataTable>
    </List>
  );
};

const formatDateTime = (value?: string) => {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
};

type SendQrButtonProps = {
  record: ExchangeListRecord;
};

const stopEventPropagation = (event: { stopPropagation?: () => void }) => {
  event.stopPropagation?.();
};

const ExchangeActionsButton = ({ record }: SendQrButtonProps) => {
  const [open, setOpen] = useState(false);
  const isCompleted =
    ["OK", "CANCELED"].includes(record.statusExchange ?? "") ||
    ["OK", "CANCELED"].includes(record.payment?.statusPayment ?? "");
  const canSendQr =
    record.fromCurrency === "RUB" &&
    !["OK", "CANCELED"].includes(record.statusExchange ?? "") &&
    !["OK", "CANCELED"].includes(record.payment?.statusPayment ?? "");

  if (isCompleted) {
    return null;
  }

  return (
    <>
      <Button
        size="small"
        variant="outlined"
        startIcon={<MoreVertIcon />}
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}
      >
        Действия
      </Button>
      <Dialog
        open={open}
        onClose={(event) => {
          stopEventPropagation(event);
          setOpen(false);
        }}
        onClick={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Действия с обменом</DialogTitle>
        <DialogContent dividers>
          <div className="flex flex-col gap-2">
            {canSendQr ? <SendQrButton record={record} /> : null}
            <ExchangeQuickReplyButtons record={record} />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const CopyExchangeButton = ({ record }: SendQrButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [isCopying, setIsCopying] = useState(false);

  if (record.statusExchange !== "OK") {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      setIsCopying(true);
      await apiInstance.post(`/admin/exchange/${record.id}/copy`);
      notify("Новый обмен создан", { type: "success" });
      refresh();
    } catch {
      notify("Не удалось скопировать обмен", { type: "error" });
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <Button
      size="small"
      variant="outlined"
      startIcon={
        isCopying ? (
          <CircularProgress color="inherit" size={16} />
        ) : (
          <ContentCopyIcon />
        )
      }
      onClick={handleClick}
      disabled={isCopying}
    >
      Копировать
    </Button>
  );
};

const SendQrButton = ({ record }: SendQrButtonProps) => {
  const notify = useNotify();
  const redirect = useRedirect();
  const refresh = useRefresh();
  const [isSending, setIsSending] = useState(false);
  const canSendQr =
    record.fromCurrency === "RUB" &&
    !["OK", "CANCELED"].includes(record.statusExchange ?? "") &&
    !["OK", "CANCELED"].includes(record.payment?.statusPayment ?? "");

  if (!canSendQr) {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    const shouldSend = window.confirm(
      "Отправить данные обмена в API и отправить QR клиенту? Нажмите «Отмена», чтобы скорректировать обмен.",
    );

    if (!shouldSend) {
      sessionStorage.setItem("pendingSendQrExchangeId", record.id);
      redirect("edit", "exchange", record.id);
      return;
    }

    try {
      setIsSending(true);
      await apiInstance.post(`/admin/exchange/${record.id}/send-qr`);
      notify("QR отправлен клиенту", { type: "success" });
      refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify("Не удалось отправить QR", { type: "error" });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Button
      size="small"
      variant="outlined"
      startIcon={
        isSending ? (
          <CircularProgress color="inherit" size={16} />
        ) : (
          <SendIcon />
        )
      }
      onClick={handleClick}
      disabled={isSending}
    >
      Отправить QR
    </Button>
  );
};

type ExchangeQuickReplyAction =
  | "HELLO"
  | "WAIT_RECEIPT"
  | "THANKS"
  | "KYC"
  | "CANCEL"
  | "COMPLETE_SILENTLY"
  | "FAREWELL_1"
  | "FAREWELL_2"
  | "FAREWELL_3";

const getQuickReplySuccessMessage = (action: ExchangeQuickReplyAction) => {
  if (action === "HELLO") return "Сообщение оператора отправлено";
  if (action === "KYC") return "Ссылка на KYC отправлена";
  if (action === "WAIT_RECEIPT") return "Сообщение о квитанции отправлено";
  if (action === "CANCEL") return "Обмен отменён, пользователь уведомлён";
  if (action === "COMPLETE_SILENTLY")
    return "Обмен завершён без уведомления клиента";
  if (action.startsWith("FAREWELL_")) return "Прощальное сообщение отправлено";

  return "Обмен отмечен завершенным";
};

const getQuickReplyErrorMessage = (action: ExchangeQuickReplyAction) => {
  if (action === "HELLO") return "Не удалось отправить сообщение оператора";
  if (action === "KYC") return "Не удалось отправить ссылку на KYC";
  if (action === "WAIT_RECEIPT")
    return "Не удалось отправить сообщение о квитанции";
  if (action === "CANCEL") return "Не удалось отменить обмен";
  if (action === "COMPLETE_SILENTLY") return "Не удалось завершить обмен";
  if (action.startsWith("FAREWELL_"))
    return "Не удалось отправить прощальное сообщение";

  return "Не удалось завершить обмен";
};

const QUICK_REPLY_BUTTONS: Array<{
  action: ExchangeQuickReplyAction;
  label: string;
  color?: "primary" | "success" | "error";
}> = [
  { action: "HELLO", label: "Оператор в процессе" },
  { action: "KYC", label: "Отправить ссылку на KYC" },
  { action: "WAIT_RECEIPT", label: "Ожидаем квитанцию" },
  { action: "THANKS", label: "Спасибо за обмен", color: "success" },
  { action: "FAREWELL_1", label: "Прощание 1" },
  { action: "FAREWELL_2", label: "Прощание 2" },
  { action: "FAREWELL_3", label: "Прощание 3" },
  {
    action: "COMPLETE_SILENTLY",
    label: "Завершить без уведомления",
    color: "success",
  },
  { action: "CANCEL", label: "Отменить обмен", color: "error" },
];

const ExchangeQuickReplyButtons = ({ record }: SendQrButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [sendingAction, setSendingAction] =
    useState<ExchangeQuickReplyAction | null>(null);
  const isCompleted =
    ["OK", "CANCELED"].includes(record.statusExchange ?? "") ||
    ["OK", "CANCELED"].includes(record.payment?.statusPayment ?? "");

  if (isCompleted) {
    return null;
  }

  const handleClick = async (
    event: MouseEvent<HTMLButtonElement>,
    action: ExchangeQuickReplyAction = "THANKS",
  ) => {
    event.stopPropagation();

    if (
      action === "CANCEL" &&
      !window.confirm("Отменить обмен и уведомить пользователя?")
    ) {
      return;
    }

    if (
      action === "COMPLETE_SILENTLY" &&
      !window.confirm("Завершить обмен без уведомления клиента?")
    ) {
      return;
    }

    try {
      setSendingAction(action);
      await apiInstance.post(`/admin/exchange/${record.id}/quick-reply`, {
        action,
      });
      notify(getQuickReplySuccessMessage(action), { type: "success" });
      refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify(getQuickReplyErrorMessage(action), { type: "error" });
    } finally {
      setSendingAction(null);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {QUICK_REPLY_BUTTONS.map((button) => (
        <Button
          key={button.action}
          size="small"
          variant="outlined"
          color={button.color}
          startIcon={
            sendingAction === button.action ? (
              <CircularProgress color="inherit" size={16} />
            ) : undefined
          }
          onClick={(event) => handleClick(event, button.action)}
          disabled={sendingAction !== null}
        >
          {button.label}
        </Button>
      ))}
    </div>
  );
};
