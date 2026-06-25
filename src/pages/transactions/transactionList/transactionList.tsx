import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { Button, CircularProgress } from "@mui/material";
import React, { type MouseEvent, useState } from "react";
import { DataTable, List, useNotify, useRefresh } from "react-admin";

import { CopyableField } from "@/ui/copyable-field";

import apiInstance from "@/api/axiosInstance";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { TRASACTION_FIELDS_LABELS, formatTransactionStatus } from "../const";
import type { Transaction } from "../model/transaction.types";

import { TransactionFilter } from "./ui/transactionFilter/transactionFilter";
import { CommonToolbar } from "@/features/commonToolbar";

export const TransactionList: React.FC = (props) => {
  return (
    <List
      {...props}
      filters={TransactionFilter}
      actions={<CommonToolbar haveCreate haveFilters />}
    >
      <DataTable bulkActionButtons={false}>
        <DataTable.Col
          source="id"
          disableSort
          render={(record: Transaction) =>
            record ? <CopyableField record={record} source="id" /> : null
          }
        />
        <DataTable.Col
          source="telegramId"
          disableSort
          label={TRASACTION_FIELDS_LABELS.TG_ID}
        />
        <DataTable.Col
          source="username"
          label={TRASACTION_FIELDS_LABELS.USERNAME}
          disableSort
        />
        <DataTable.Col
          source="amount"
          label={TRASACTION_FIELDS_LABELS.AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="commission"
          label={TRASACTION_FIELDS_LABELS.COMMISSION}
          disableSort
        />
        <DataTable.Col
          source="currency_from"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_FROM}
          disableSort
        />
        <DataTable.Col
          source="currency_to"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_TO}
          disableSort
        />
        <DataTable.Col
          source="wallet_from"
          label={TRASACTION_FIELDS_LABELS.WALLET_FROM}
          disableSort
        />
        <DataTable.Col
          source="wallet_to"
          label={TRASACTION_FIELDS_LABELS.WALLET_TO}
          disableSort
        />

        <DataTable.Col
          source="address_to"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_TO}
          disableSort
        />
        <DataTable.Col
          source="status"
          label={TRASACTION_FIELDS_LABELS.STATUS}
          render={(record: Transaction) =>
            formatTransactionStatus(String(record.status || ""))
          }
          disableSort
        />
        <DataTable.Col
          label="Действия"
          render={(record: Transaction) => (
            <TransactionQuickReplyButtons record={record} />
          )}
          disableSort
        />
        <DataTable.Col
          source="createdAt"
          label={TRASACTION_FIELDS_LABELS.CREATED_AT}
          render={(record: Transaction) =>
            formatDateTime(String(record.createdAt || ""))
          }
          disableSort
        />
        <DataTable.Col
          render={(record: Transaction) => (
            <div className="flex flex-col gap-1">
              <AdminEditButton record={record} />
              <CopyTransactionButton record={record} />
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

type TransactionQuickReplyButtonProps = {
  record: Transaction;
};

const CopyTransactionButton = ({
  record,
}: TransactionQuickReplyButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [isCopying, setIsCopying] = useState(false);

  if (record.status !== "OK") {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      setIsCopying(true);
      await apiInstance.post(`/admin/transactions/${record.id}/copy`);
      notify("Новый перевод создан", { type: "success" });
      refresh();
    } catch {
      notify("Не удалось скопировать перевод", { type: "error" });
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

type TransactionQuickReplyAction = "HELLO" | "WAIT_RECEIPT" | "THANKS";

const TRANSACTION_QUICK_REPLY_BUTTONS: Array<{
  action: TransactionQuickReplyAction;
  label: string;
  color?: "primary" | "success";
}> = [
  { action: "HELLO", label: "Оператор в процессе" },
  { action: "WAIT_RECEIPT", label: "Ожидаем квитанцию" },
  { action: "THANKS", label: "Спасибо за перевод", color: "success" },
];

const TransactionQuickReplyButtons = ({
  record,
}: TransactionQuickReplyButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [sendingAction, setSendingAction] =
    useState<TransactionQuickReplyAction | null>(null);

  const handleClick = async (
    event: MouseEvent<HTMLButtonElement>,
    action: TransactionQuickReplyAction,
  ) => {
    event.stopPropagation();

    try {
      setSendingAction(action);
      await apiInstance.post(`/admin/transactions/${record.id}/quick-reply`, {
        action,
      });
      notify(
        action === "THANKS"
          ? "Перевод завершен"
          : "Сообщение по переводу отправлено",
        { type: "success" },
      );
      refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify("Не удалось выполнить действие по переводу", { type: "error" });
    } finally {
      setSendingAction(null);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {TRANSACTION_QUICK_REPLY_BUTTONS.map((button) => (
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
