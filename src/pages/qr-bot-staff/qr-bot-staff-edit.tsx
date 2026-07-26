import { Edit } from "react-admin";

import { QrBotStaffForm } from "./qr-bot-staff-form";

export const QrBotStaffEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <QrBotStaffForm edit />
  </Edit>
);
