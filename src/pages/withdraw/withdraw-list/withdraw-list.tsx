import type { FC } from "react";
import { DataTable, List, TextInput } from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { WITHDRAW_LABELS } from "../const";

import { CommonToolbar } from "@/features/commonToolbar";

type WithdrawListRecord = {
  createdAt?: string;
};

const filters = [
  <TextInput source="id" label="id" key="id" />,
  <TextInput source="userId" label={WITHDRAW_LABELS.USER_ID} key="userId" />,
];

export const WithdrawList: FC = ({ ...props }) => {
  return (
    <List {...props} filters={filters} actions={<CommonToolbar haveFilters />}>
      <DataTable bulkActionButtons={false}>
        <DataTable.Col source="id" disableSort />
        <DataTable.Col
          source="user.username"
          label={WITHDRAW_LABELS.USERNAME}
          disableSort
        />
        <DataTable.Col
          source="amount"
          label={WITHDRAW_LABELS.AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="wallet_to"
          label={WITHDRAW_LABELS.WALLET}
          disableSort
        />
        <DataTable.Col
          source="status"
          label={WITHDRAW_LABELS.STATUS}
          disableSort
        />
        <DataTable.Col
          source="createdAt"
          label={WITHDRAW_LABELS.CREATED_AT}
          render={(record: WithdrawListRecord) =>
            formatDateTime(record.createdAt)
          }
          disableSort
        />
        <DataTable.Col render={() => <AdminEditButton />} disableSort />
      </DataTable>
    </List>
  );
};

const formatDateTime = (value?: string) => {
  if (!value) {
    return "";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
};
