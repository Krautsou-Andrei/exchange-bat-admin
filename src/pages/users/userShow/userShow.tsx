import type { FC } from "react";
import { Show, SimpleShowLayout, TextField } from "react-admin";

import { USERS_FIELDS_LABELS } from "../const";

export const UserShow: FC = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <TextField source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />
        <TextField source="username" label={USERS_FIELDS_LABELS.USERNAME} />

        <TextField source="firstName" label={USERS_FIELDS_LABELS.FIRSTNAME} />
        <TextField source="lastName" label={USERS_FIELDS_LABELS.LASTNAME} />
        <TextField source="email" label={USERS_FIELDS_LABELS.EMAIL} />

        <TextField source="phone" label={USERS_FIELDS_LABELS.PHONE} />
        <TextField source="balance" label={USERS_FIELDS_LABELS.BALANCE} />
        <TextField source="referralCode" label={USERS_FIELDS_LABELS.REF_CODE} />
        <TextField source="refLevel1" label={USERS_FIELDS_LABELS.REF_LEVL_1} />
        <TextField source="refLevel2" label={USERS_FIELDS_LABELS.REF_LEVL_2} />
        <TextField
          source="refTransaction"
          label={USERS_FIELDS_LABELS.REF_TRANSACTION}
        />
      </SimpleShowLayout>
    </Show>
  );
};
