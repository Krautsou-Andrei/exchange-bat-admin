import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

export const adminRoleChoices = [
  { id: ADMIN_ROLES.ADMIN, name: "Админ" },
  { id: ADMIN_ROLES.SUPER_ADMIN, name: "Супер-админ" },
];

export const WITHDRAW_LABELS = {
  USERNAME: "username",
  PAYOUT_ID: "Payout id",
  TYPE: "Тип",
  AMOUNT: "Сумма",
  WALLET: "Кошелек",
  TX_HASH: "txHash",
  STATUS: "Статус",
  USER_ID: "ID Пользователя",
  CREATED_AT: "Создан",
};

export const STATUS_WITHDRAW = [
  { id: "IN_PROGRESS", name: "IN_PROGRESS" },
  { id: "OK", name: "OK" },
  { id: "CANCELED", name: "CANCELED" },
  { id: "ERROR_ANTIFRAUD", name: "ERROR_ANTIFRAUD" },
  { id: "ERROR_BANK", name: "ERROR_BANK" },
  { id: "ERROR_INIT", name: "ERROR_INIT" },
  { id: "TIMEOUT", name: "TIMEOUT" },
];
