import React from "react";
import { DataTable, List } from "react-admin";

import { CopyableField } from "@/ui/copyable-field";

import { USERS_FIELDS_LABELS } from "../const";
import type { User } from "../model/user.types";

import { UserFilter } from "./ui/userFilter/userFilter";
import { CommonToolbar } from "@/features/commonToolbar";

export const UserList: React.FC = (props) => {
  return (
    <List
      {...props}
      filters={UserFilter}
      actions={<CommonToolbar haveFilters />}
    >
      <DataTable bulkActionButtons={false}>
        <DataTable.Col
          source="id"
          disableSort
          render={(record: User) =>
            record ? <CopyableField record={record} source="id" /> : null
          }
        />
        <DataTable.Col
          source="telegramId"
          disableSort
          label={USERS_FIELDS_LABELS.TG_ID}
        />
        <DataTable.Col
          source="username"
          label={USERS_FIELDS_LABELS.USERNAME}
          disableSort
        />        
        <DataTable.Col
          source="phone"
          label={USERS_FIELDS_LABELS.PHONE}
          disableSort
        />
        <DataTable.Col
          source="balance"
          label={USERS_FIELDS_LABELS.BALANCE}
          disableSort
        />        
        <DataTable.Col
          source="referralCode"
          label={USERS_FIELDS_LABELS.REF_CODE}
          disableSort
        />
        <DataTable.Col
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
          disableSort
        />
        <DataTable.Col
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
          disableSort
        />
      </DataTable>
    </List>
  );
};
