import type { FC } from "react";
import { DataTable, List } from "react-admin";

import type { User } from "@/pages/users/model/user.types";

import { CopyableField } from "@/ui/copyable-field";

import { EXCHANGE_FIELDS_LABELS } from "../const";

import { ExchangeFilter } from "./ui/exchange-filter";
import { CommonToolbar } from "@/features/commonToolbar";

export const ExchangeList: FC = ({ ...props }) => {
  return (
    <List
      {...props}
      filters={ExchangeFilter}
      actions={<CommonToolbar haveFilters />}
    >
      <DataTable bulkActionButtons={false}>
        <DataTable.Col source="id" disableSort />
        <DataTable.Col
          source="userId"
          disableSort
          label={EXCHANGE_FIELDS_LABELS.USER_ID}
          render={(record: User) => (
            <CopyableField record={record} source="userId" />
          )}
        />
        <DataTable.Col
          source="user.username"
          label={EXCHANGE_FIELDS_LABELS.USER_NAME}
          disableSort
        />
        <DataTable.Col
          className="text-nowrap"
          source="phone"
          label={EXCHANGE_FIELDS_LABELS.PHONE}
          render={(record: User) =>
            record.phone ? (
              <CopyableField record={record} source="phone" />
            ) : null
          }
          disableSort
        />
        <DataTable.Col
          source="type"
          label={EXCHANGE_FIELDS_LABELS.TYPE}
          disableSort
        />
        <DataTable.Col
          source="fromCurrency"
          label={EXCHANGE_FIELDS_LABELS.FROM_CURRENCY}
          disableSort
        />
        <DataTable.Col
          source="toCurrency"
          label={EXCHANGE_FIELDS_LABELS.TO_CURRENCY}
          disableSort
        />
        <DataTable.Col
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="toAmount"
          label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT}
          disableSort
        />
        <DataTable.Col
          source="rate"
          label={EXCHANGE_FIELDS_LABELS.RATE}
          disableSort
        />
        <DataTable.Col
          source="statusPayment"
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYMENT}
          disableSort
        />
      </DataTable>
    </List>
  );
};
