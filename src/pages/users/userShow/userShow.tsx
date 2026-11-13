import DownloadIcon from "@mui/icons-material/Download";
import type { FC } from "react";
import {
  ArrayField,
  Button,
  Datagrid,
  DateField,
  NumberField,
  Show,
  SimpleShowLayout,
  TextField,
  useNotify,
  useRecordContext,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

import { USERS_FIELDS_LABELS } from "../const";

export const UserShow: FC = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <ReferralExportButton />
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
        <NumberField source="referralCount" label="Количество рефералов" />
        <NumberField
          source="referralTotalAmount"
          label="Всего начислено по реферальной программе"
        />
        <ArrayField source="referralPayments" label="Реферальные начисления">
          <Datagrid bulkActionButtons={false} rowClick={false}>
            <DateField source="createdAt" label="Дата" showTime />
            <NumberField source="amount" label="Сумма" />
            <TextField source="currency" label="Валюта выплаты" />
            <NumberField source="baseAmount" label="Исходная сумма" />
            <TextField source="baseCurrency" label="Исходная валюта" />
            <NumberField source="conversionRate" label="Курс в USDT" />
            <NumberField source="level" label="Уровень" />
            <TextField source="exchange.id" label="ID обмена" />
            <TextField source="transaction.id" label="ID перевода" />
          </Datagrid>
        </ArrayField>
      </SimpleShowLayout>
    </Show>
  );
};

const ReferralExportButton = () => {
  const record = useRecordContext<{ id?: string }>();
  const notify = useNotify();
  if (!record?.id) return null;
  const download = async () => {
    try {
      const response = await apiInstance.get(
        `/admin/users/${encodeURIComponent(record.id!)}/referrals/export`,
        { responseType: "blob" },
      );
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.download = `user-referrals-${record.id}.xlsx`;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      notify("Не удалось выгрузить рефералов", { type: "error" });
    }
  };
  return (
    <Button
      label="Выгрузить рефералов и обмены"
      startIcon={<DownloadIcon />}
      onClick={download}
    />
  );
};
