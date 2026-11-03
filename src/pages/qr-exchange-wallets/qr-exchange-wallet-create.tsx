import { Create } from "react-admin";

import { QrExchangeWalletForm } from "./qr-exchange-wallet-form";

export const QrExchangeWalletCreate = () => (
  <Create redirect="list">
    <QrExchangeWalletForm />
  </Create>
);
