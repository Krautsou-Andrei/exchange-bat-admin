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

export const STATUS_TRANSACTION_LABELS: Record<string, string> = {
  IN_PROGRESS: "Перевод создан",
  WAIT_BANK: "Ожидаем платеж",
  OK: "Деньги получены",
  HOLD: "Ожидаем квитанцию",
  CANCELED: "Отменен",
  ERROR_ANTIFRAUD: "Ошибка антифрод",
  ERROR_BANK: "Ошибка банка",
  REFUND_REQUESTED: "Запрошен возврат",
  REFUNDED: "Возвращен",
  ERROR_INIT: "Ошибка инициализации",
  TIMEOUT: "Таймаут",
};

export const formatTransactionStatus = (status?: string) =>
  status ? (STATUS_TRANSACTION_LABELS[status] ?? status) : "";

export const STATUS_TRANSACTIONS = Object.entries(STATUS_TRANSACTION_LABELS).map(
  ([id, name]) => ({ id, name }),
);
