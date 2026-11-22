export const EXCHANGE_FIELDS_LABELS = {
  EXTERNAL_ID: "Сторонний ID",
  PAYMENT_ID: "ID платежа",
  PAYOUT_ID: "ID вывода",
  USER_ID: "ID пользователя",
  USER_NAME: "Username",
  USER_FULL_NAME: "ФИО пользователя",
  PHONE: "Телефон",
  PAYER_NAME: "ФИО плательщика",
  RESPONSE_AMOUNT: "Сумма ответа провайдера",
  RESPONSE_CURRENCY: "Валюта ответа провайдера",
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

export const STATUS_EXCHANGE_LABELS: Record<string, string> = {
  IN_PROGRESS: "Обмен создан",
  WAIT_BANK: "Ожидаем платеж",
  OK: "Деньги получены",
  COMPLETED: "Сделка завершена",
  HOLD: "Ожидаем квитанцию",
  PAYMENT_RECEIVED_NO_PAYER_DATA:
    "Платёж получен, ожидаются данные плательщика",
  PAYMENT_RECEIVED_WITH_PAYER_DATA:
    "Платёж получен, ожидает ручного подтверждения",
  CANCELED: "Отменен",
  ERROR_ANTIFRAUD: "Ошибка антифрод",
  ERROR_BANK: "Ошибка банка",
  REFUND_REQUESTED: "Запрошен возврат",
  REFUNDED: "Возвращен",
  ERROR_INIT: "Ошибка инициализации",
  TIMEOUT: "Таймаут",
};

export const formatExchangeStatus = (status?: string) =>
  status ? (STATUS_EXCHANGE_LABELS[status] ?? status) : "";

export const STATUS_EXCHANGE = Object.entries(STATUS_EXCHANGE_LABELS).map(
  ([id, name]) => ({ id, name }),
);

export const TYPE_EXCHANGE = [
  { id: "BUY", name: "BUY" },
  { id: "SELL", name: "SELL" },
];

export const CURRENCY = [
  { id: "RUB", name: "RUB" },
  { id: "USD ONLINE", name: "USD ONLINE" },
  { id: "THB", name: "THB" },
];
