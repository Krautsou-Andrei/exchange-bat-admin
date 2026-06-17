export const EXCHANGE_FIELDS_LABELS = {
  EXTERNAL_ID: "Сторонний ID",
  PAYMENT_ID: "ID платежа",
  PAYOUT_ID: "ID вывода",
  USER_ID: "ID пользователя",
  USER_NAME: "Username",
  PHONE: "Телефон",
  TYPE: "Тип обмена",
  FROM_CURRENCY: "С валюты",
  TO_CURRENCY: "На валюты",
  FROM_AMOUNT: "С количества",
  TO_AMOUNT: "На количество",
  RATE: "Курс",
  PAYMENT_METHOD: "Метод оплаты",
  BANK: "Банк",
  BANK_ID: "СБП",
  WALLET: "Кошелек",
  CARD: "Карта",
  TX_HASH: "Хеш транзакции",
  STATUS_PAYMENT: "Статус оплаты",
  STATUS_PAYOUT: "Статус вывода",
  STATUS: "Статус обмена",
  CREATED_AT: "Создан",
};

export const STATUS_EXCHANGE = [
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

export const TYPE_EXCHANGE = [
  { id: "BUY", name: "BUY" },
  { id: "SELL", name: "SELL" },
];

export const CURRENCY = [
  { id: "RUB", name: "RUB" },
  { id: "USD ONLINE", name: "USD ONLINE" },
  { id: "THB", name: "THB" },
];
