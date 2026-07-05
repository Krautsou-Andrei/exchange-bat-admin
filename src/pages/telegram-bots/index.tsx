import { Create, Edit } from "react-admin";

import { TelegramBotForm } from "./telegram-bot-form";

export { TelegramBotList } from "./telegram-bot-list";
export const TelegramBotCreate = () => (
  <Create>
    <TelegramBotForm />
  </Create>
);
export const TelegramBotEdit = () => (
  <Edit>
    <TelegramBotForm edit />
  </Edit>
);
