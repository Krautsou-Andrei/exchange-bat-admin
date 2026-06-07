import type { FC } from "react";
import { DataTable, List } from "react-admin";

import { WITHDRAW_LABELS } from "../const";

import { CommonToolbar } from "@/features/commonToolbar";

export const WithdrawList: FC = ({ ...props }) => {
  return (
    <List {...props} actions={<CommonToolbar haveCreate />}>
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
      </DataTable>
    </List>
  );
};
