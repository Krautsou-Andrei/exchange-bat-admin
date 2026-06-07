export interface User {
  id: string;
  telegramId: string;
  username: string;
  accountId: string;
  phone: string;
  address: string;
  wallet: string;
  balance: number;
  balanceUSDT: number;
  balanceRUB: number;
  referralCode: string;
  refLevel1: string;
  refLevel2: string;
  [key: string]: string | number;
}
