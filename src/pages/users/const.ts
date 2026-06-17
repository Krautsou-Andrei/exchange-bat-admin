export const USERS_FIELDS_LABELS = {
  TG_ID: "tg id",
  USERNAME: "Пользователь",
  FIRSTNAME: "Имя",
  LASTNAME: "Фамилия",
  EMAIL: "Email",
  LANGUAGE: "Язык Telegram",
  ROLE: "Роль",

  PHONE: "Телефон",
  ADDRESS: "Адрес",
  PASSPORT: "Паспорт",
  ADDRESS_PHOTO: "Фото адреса",
  SELFIE_PHOTO: "Селфи",
  PASSPORT_PHOTO: "Фото паспорта",
  VERIFY_PHONES: "Проверенные телефоны",
  WALLET: "Кошелек",
  ALTUN_WALLET: "Altun wallet",
  BALANCE: "Баланс реф.",
  BALANCE_USDT: "Баланс USDT",
  BALANCE_RUB: "Баланс RUB",
  REF_CODE: "Реф код",
  INVITER_CODE: "Код пригласившего",

  STATUS: "Статус",
  VERIFY: "Уровень верификации",
  START_VERIFY: "Статус процесса верификации",
  VERIFY_ADDRESS: "Статус адреса",
  VERIFY_PASSPORT: "Статус паспорта",
  DIDIT_SESSION_ID: "Didit session ID",
  DIDIT_SESSION_URL: "Didit session URL",
  DIDIT_STATUS: "Didit status",
  ERROR: "Ошибка",
  EXAMPLE_PASSPORT: "Пример паспорта",
  EXAMPLE_REGISTER: "Пример регистрации",
  EXAMPLE_SELFY: "Пример селфи",

  REF_LEVL_1: "Процент первого реферала",
  REF_LEVL_2: "Процент второго реферала",

  ACCOUNT_ALTUN: "Аккаунт Алтын",
};

export const STATUS_USER = [
  { id: "ACTIVE", name: "ACTIVE" },
  { id: "BLOCKED", name: "BLOCKED" },
];

export const ROLE_USER = [
  { id: "USER", name: "USER" },
  { id: "ADMIN", name: "ADMIN" },
];

export const STATUS_VERIFY = [
  { id: "NOT", name: "NOT" },
  { id: "BASE", name: "BASE" },
  { id: "FULL", name: "FULL" },
];

export const START_VERIFY = [
  { id: "NOT_VERIFY", name: "NOT_VERIFY" },
  { id: "START", name: "START" },
  { id: "PROCESSING", name: "PROCESSING" },
  { id: "SUCCESS", name: "SUCCESS" },
  { id: "FAILED", name: "FAILED" },
];

export const STATUS_VERIFY_DOCUMENT = [
  { id: "NOT_UPLOADED", name: "NOT_UPLOADED" },
  { id: "PROCESSING", name: "PROCESSING" },
  { id: "SUCCESS", name: "SUCCESS" },
  { id: "FAILED", name: "FAILED" },
];
