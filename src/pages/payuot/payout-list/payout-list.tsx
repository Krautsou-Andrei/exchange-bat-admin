import type { FC } from "react";
import { DataTable, List } from "react-admin";

import { PAYUOT_LABELS } from "../const";

import { CommonToolbar } from "@/features/commonToolbar";

export const PayoutList: FC = ({ ...props }) => {
  return (
    <List {...props} actions={<CommonToolbar haveCreate />}>
      <DataTable bulkActionButtons={false}>
        <DataTable.Col source="id" disableSort />
        <DataTable.Col
          source="user.username"
          label={PAYUOT_LABELS.USERNAME}
          disableSort
        />
        <DataTable.Col
          source="toAmount"
          label={PAYUOT_LABELS.AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="toCurrency"
          label={PAYUOT_LABELS.CURRENCY}
          disableSort
        />
        <DataTable.Col
          source="statusPayout"
          label={PAYUOT_LABELS.STATUS}
          disableSort
        />
      </DataTable>
    </List>
  );
};
