export const TRASACTION_FIELDS_LABELS = {
  TG_ID: "tg id",
  USERNAME: "Пользователь",
  FIRSTNAME: "Имя",

  AMOUNT: "Сумма",
  COMMISSION: "Комиссия",
  CURRENCY_FROM: "Валюта отправки",
  CURRENCY_TO: "Валюта получения",
  WALLET_FROM: "Источник отправки ",
  WALLET_TO: "Источник получения",
  ADDRESS_FROM: "Адрес отправки",
  ADDRESS_TO: "Адрес получения",
  STATUS: "Статус",
  CREATED_AT: "Создан",
};

export const STATUS_TRANSACTIONS = [
  { id: "IN_PROGRESS", name: "IN_PROGRESS" },
  { id: "WAIT_BANK", name: "WAIT_BANK" },
  { id: "OK", name: "OK" },
  { id: "HOLD", name: "HOLD" },
  { id: "CANCELED", name: "CANCELED" },
  { id: "ERROR_ANTIFRAUD", name: "ERROR_ANTIFRAUD" },
  { id: "ERROR_BANK", name: "ERROR_BANK" },
  { id: "REFUND_REQUESTED", name: "REFUND_REQUESTED" },
  { id: "REFUNDED", name: "REFUNDED" },
  { id: "ERROR_INIT", name: "ERROR_INIT" },
  { id: "TIMEOUT", name: "TIMEOUT" },
];
