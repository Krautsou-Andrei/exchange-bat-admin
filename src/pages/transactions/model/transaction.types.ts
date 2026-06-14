export interface Transaction {
  id: string;
  userId: string;
  username: string;
  telegramId: string;
  currencyFrom: string;
  currencyTo: string;
  walletFrom: string;
  walletTo: string;
  amount: number;
  commission: number;
  addressFrom: string;
  addressTo: string;
  tariff: string;
  [key: string]: string | number;
}
