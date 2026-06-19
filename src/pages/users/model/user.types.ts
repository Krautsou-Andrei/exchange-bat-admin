export interface User {
  id: string;
  telegramId: string;
  username: string;
  phone: string;  
  balance: number;
  referralCode: string;
  refLevel1: string;
  refLevel2: string;
  refTransaction: string;
  [key: string]: string | number;
}
