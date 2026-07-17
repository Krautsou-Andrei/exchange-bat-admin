import { Create, Edit } from "react-admin";

import { TelegramPostForm } from "./telegram-post-form";

export { TelegramPostList } from "./telegram-post-list";

export const TelegramPostCreate = () => (
  <Create>
    <TelegramPostForm />
  </Create>
);

export const TelegramPostEdit = () => (
  <Edit>
    <TelegramPostForm edit />
  </Edit>
);
