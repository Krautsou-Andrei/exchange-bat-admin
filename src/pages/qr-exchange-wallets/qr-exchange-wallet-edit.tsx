import { Edit } from "react-admin";

import { QrExchangeWalletForm } from "./qr-exchange-wallet-form";

export const QrExchangeWalletEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <QrExchangeWalletForm edit />
  </Edit>
);
