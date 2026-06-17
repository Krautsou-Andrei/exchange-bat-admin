import CheckIcon from "@mui/icons-material/Check";
import SendIcon from "@mui/icons-material/Send";
import { Button, CircularProgress } from "@mui/material";
import type { FC, MouseEvent } from "react";
import { useState } from "react";
import { DataTable, List } from "react-admin";
import { useNotify, useRedirect, useRefresh } from "react-admin";

import type { User } from "@/pages/users/model/user.types";

import { CopyableField } from "@/ui/copyable-field";

import apiInstance from "@/api/axiosInstance";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { EXCHANGE_FIELDS_LABELS } from "../const";

import { ExchangeFilter } from "./ui/exchange-filter";
import { CommonToolbar } from "@/features/commonToolbar";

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
    statusPayment?: string;
  };
  user?: {
    username?: string;
  };
};

export const ExchangeList: FC = ({ ...props }) => {
  return (
    <List
      {...props}
      filters={ExchangeFilter}
      actions={<CommonToolbar haveFilters />}
    >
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
            record.statusExchange || record.payment?.statusPayment
          }
          disableSort
        />
        <DataTable.Col
          label="QR"
          render={(record: ExchangeListRecord) => (
            <SendQrButton record={record} />
          )}
          disableSort
        />
        <DataTable.Col
          label="Оплата"
          render={(record: ExchangeListRecord) => (
            <MarkExchangePaidButton record={record} />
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
            <AdminEditButton record={record} />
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

const SendQrButton = ({ record }: SendQrButtonProps) => {
  const notify = useNotify();
  const redirect = useRedirect();
  const refresh = useRefresh();
  const [isSending, setIsSending] = useState(false);
  const canSendQr =
    record.fromCurrency === "RUB" && record.statusExchange === "IN_PROGRESS";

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

const MarkExchangePaidButton = ({ record }: SendQrButtonProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [isSaving, setIsSaving] = useState(false);
  const isRubPayment = record.fromCurrency?.toUpperCase() === "RUB";
  const canMarkPaid =
    !isRubPayment &&
    record.statusExchange !== "OK" &&
    record.payment?.statusPayment !== "OK";

  if (!canMarkPaid) {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      setIsSaving(true);
      await apiInstance.put(`/admin/exchange/${record.id}`, {
        statusExchange: "OK",
        statusPayment: "OK",
      });
      notify("Обмен отмечен оплаченным", { type: "success" });
      refresh();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify("Не удалось изменить статус обмена", { type: "error" });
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
