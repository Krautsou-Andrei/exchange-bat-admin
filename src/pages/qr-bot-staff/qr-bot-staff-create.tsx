import { Create } from "react-admin";

import { QrBotStaffForm } from "./qr-bot-staff-form";

export const QrBotStaffCreate = () => (
  <Create redirect="list">
    <QrBotStaffForm />
  </Create>
);
