import { Create, Edit } from "react-admin";
import { ExchangeApiAccountForm } from "./exchange-api-account-form";

export { ExchangeApiAccountList } from "./exchange-api-account-list";
export const ExchangeApiAccountCreate = () => <Create><ExchangeApiAccountForm /></Create>;
export const ExchangeApiAccountEdit = () => <Edit><ExchangeApiAccountForm edit /></Edit>;
