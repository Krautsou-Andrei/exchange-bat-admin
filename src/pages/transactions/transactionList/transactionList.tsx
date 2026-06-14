import React from "react";
import { DataTable, List } from "react-admin";

import { CopyableField } from "@/ui/copyable-field";

import { TRASACTION_FIELDS_LABELS } from "../const";
import type { Transaction } from "../model/transaction.types";

import { TransactionFilter } from "./ui/transactionFilter/transactionFilter";
import { CommonToolbar } from "@/features/commonToolbar";

export const TransactionList: React.FC = (props) => {
  return (
    <List
      {...props}
      filters={TransactionFilter}
      actions={<CommonToolbar haveFilters />}
    >
      <DataTable bulkActionButtons={false}>
        <DataTable.Col
          source="id"
          disableSort
          render={(record: Transaction) =>
            record ? <CopyableField record={record} source="id" /> : null
          }
        />
        <DataTable.Col
          source="telegramId"
          disableSort
          label={TRASACTION_FIELDS_LABELS.TG_ID}
        />
        <DataTable.Col
          source="username"
          label={TRASACTION_FIELDS_LABELS.USERNAME}
          disableSort
        />
        <DataTable.Col
          source="amount"
          label={TRASACTION_FIELDS_LABELS.AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="commission"
          label={TRASACTION_FIELDS_LABELS.COMMISSION}
          disableSort
        />
        <DataTable.Col
          source="currency_from"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_FROM}
          disableSort
        />
        <DataTable.Col
          source="currency_to"
          label={TRASACTION_FIELDS_LABELS.CURRENCY_TO}
          disableSort
        />
        <DataTable.Col
          source="wallet_from"
          label={TRASACTION_FIELDS_LABELS.WALLET_FROM}
          disableSort
        />
        <DataTable.Col
          source="wallet_to"
          label={TRASACTION_FIELDS_LABELS.WALLET_TO}
          disableSort
        />
        <DataTable.Col
          source="address_from"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_FROM}
          disableSort
        />
        <DataTable.Col
          source="address_to"
          label={TRASACTION_FIELDS_LABELS.ADDRESS_TO}
          disableSort
        />
        <DataTable.Col
          source="status"
          label={TRASACTION_FIELDS_LABELS.STATUS}
          disableSort
        />
      </DataTable>
    </List>
  );
};
