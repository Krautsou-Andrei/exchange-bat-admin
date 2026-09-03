import {
  BooleanField,
  Datagrid,
  List,
  NumberField,
  TextField,
} from "react-admin";
import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

export const ExchangeApiAccountList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Название" />
      <TextField source="exchangeId" label="Биржа" />
      <TextField source="apiBaseUrl" label="Endpoint" />
      <TextField source="p2pOpenOrdersPath" label="P2P path" />
      <NumberField source="balanceHoldUsd" label="Холд, USD" />
      <BooleanField source="balanceBotEnabled" label="Баланс-бот" />
      <BooleanField source="p2pBotEnabled" label="P2P-бот" />
      <BooleanField source="isActive" label="Аккаунт включён" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
