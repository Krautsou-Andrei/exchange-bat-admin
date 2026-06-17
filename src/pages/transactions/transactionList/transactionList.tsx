import CheckIcon from "@mui/icons-material/Check";
import { Button, CircularProgress } from "@mui/material";
import React, { type MouseEvent, useState } from "react";
import { DataTable, List, useNotify, useRefresh } from "react-admin";

import { CopyableField } from "@/ui/copyable-field";

import apiInstance from "@/api/axiosInstance";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { TRASACTION_FIELDS_LABELS } from "../const";
import type { Transaction } from "../model/transaction.types";

import { TransactionFilter } from "./ui/transactionFilter/transactionFilter";
import { CommonToolbar } from "@/features/commonToolbar";

export const TransactionList: React.FC = (props) => {
  return (
    <List
      {...props}
      filters={TransactionFilter}
      actions={<CommonToolbar haveFilters />}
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
          disableSort
        />
        <DataTable.Col
          label="Оплата"
          render={(record: Transaction) => (
            <MarkTransactionPaidButton record={record} />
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
        <DataTable.Col render={() => <AdminEditButton />} disableSort />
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

type MarkTransactionPaidButtonProps = {
  record: Transaction;
};

const MarkTransactionPaidButton = ({
  record,
}: MarkTransactionPaidButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [isSaving, setIsSaving] = useState(false);

  if (record.status === "OK") {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      setIsSaving(true);
      await apiInstance.put(`/admin/transactions/${record.id}`, {
        status: "OK",
      });
      notify("Перевод отмечен оплаченным", { type: "success" });
      refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify("Не удалось изменить статус перевода", { type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Button
      size="small"
      variant="outlined"
      color="success"
      startIcon={
        isSaving ? (
          <CircularProgress color="inherit" size={16} />
        ) : (
          <CheckIcon />
        )
      }
      onClick={handleClick}
      disabled={isSaving}
    >
      Оплачено
    </Button>
  );
};
