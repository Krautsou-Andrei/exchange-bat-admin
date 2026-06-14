import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Button as MuiButton,
} from "@mui/material";
import type { ReactNode } from "react";

import { WITHDRAW_LABELS } from "@/pages/withdraw/const";

type WithdrawSuccessPopupRecord = {
  id?: string | number;
  userId?: string | number;
  user?: {
    username?: string;
  };
  amount?: string | number;
  payoutId?: string | number;
  wallet?: string;
  wallet_to?: string;
  type?: string;
  status?: string;
  txHash?: string;
};

type WithdrawSuccessPopupProps = {
  open: boolean;
  record: WithdrawSuccessPopupRecord | null;
  onClose: () => void;
};

const isVisibleValue = (value: unknown) =>
  value !== undefined && value !== null && value !== "";

const formatValue = (value: unknown): ReactNode => {
  if (typeof value === "boolean") {
    return value ? "Да" : "Нет";
  }

  if (typeof value === "number" || typeof value === "string") {
    return value;
  }

  return String(value);
};

export const WithdrawSuccessPopup = ({
  open,
  record,
  onClose,
}: WithdrawSuccessPopupProps) => {
  const fields = [
    { label: "ID", value: record?.id },
    { label: WITHDRAW_LABELS.USER_ID, value: record?.userId },
    { label: WITHDRAW_LABELS.USERNAME, value: record?.user?.username },
    { label: WITHDRAW_LABELS.AMOUNT, value: record?.amount },
    { label: WITHDRAW_LABELS.PAYOUT_ID, value: record?.payoutId },
    {
      label: WITHDRAW_LABELS.WALLET,
      value: record?.wallet_to ?? record?.wallet,
    },
    { label: WITHDRAW_LABELS.TYPE, value: record?.type },
    { label: WITHDRAW_LABELS.STATUS, value: record?.status },
    { label: WITHDRAW_LABELS.TX_HASH, value: record?.txHash },
  ].filter(({ value }) => isVisibleValue(value));

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          alignItems: "center",
          display: "flex",
          gap: 1,
          pr: 6,
        }}
      >
        <CheckCircleIcon color="success" />
        Перевод успешно создан
        <IconButton
          aria-label="Закрыть"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <div className="grid gap-3">
          {fields.map(({ label, value }) => (
            <div
              className="grid gap-1 border-b border-white/10 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-4"
              key={label}
            >
              <span className="text-sm text-gray-400">{label}</span>
              <span className="text-sm font-medium break-words text-white">
                {formatValue(value)}
              </span>
            </div>
          ))}
        </div>
      </DialogContent>
      <DialogActions>
        <MuiButton variant="contained" onClick={onClose}>
          Закрыть
        </MuiButton>
      </DialogActions>
    </Dialog>
  );
};
