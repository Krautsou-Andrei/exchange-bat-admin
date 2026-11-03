import { Button, CircularProgress, Switch } from "@mui/material";
import React, { type MouseEvent, useState } from "react";
import { DataTable, List, useNotify, useRefresh } from "react-admin";

import { CopyableField } from "@/ui/copyable-field";

import apiInstance from "@/api/axiosInstance";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { USERS_FIELDS_LABELS } from "../const";
import type { User } from "../model/user.types";

import { UserFilter } from "./ui/userFilter/userFilter";
import { UserToolbar } from "./user-toolbar";
import { useAdminStore } from "@/entities/admin/model/store/admin.store";
import { ADMIN_ROLES } from "@/entities/admin/model/types/admin.type";

export const UserList: React.FC = (props) => {
  const role = useAdminStore((state) => state.role);
  const canEditUsers =
    role === ADMIN_ROLES.ADMIN || role === ADMIN_ROLES.SUPER_ADMIN;
  const canManageResources = canEditUsers;

  return (
    <List {...props} filters={UserFilter} actions={<UserToolbar />}>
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
          source="firstName"
          label={USERS_FIELDS_LABELS.FIRSTNAME}
          disableSort
        />
        <DataTable.Col
          source="lastName"
          label={USERS_FIELDS_LABELS.LASTNAME}
          disableSort
        />
        <DataTable.Col
          source="email"
          label={USERS_FIELDS_LABELS.EMAIL}
          disableSort
        />
        <DataTable.Col
          source="phone"
          label={USERS_FIELDS_LABELS.PHONE}
          disableSort
        />
        <DataTable.Col
          source="telegramLanguage"
          label={USERS_FIELDS_LABELS.LANGUAGE}
          disableSort
        />
        <DataTable.Col
          source="status"
          label={USERS_FIELDS_LABELS.STATUS}
          disableSort
        />
        <DataTable.Col
          label="Верификация"
          render={(record: User) => <VerificationSwitch record={record} />}
          disableSort
        />
        <DataTable.Col
          source="startVerify"
          label={USERS_FIELDS_LABELS.START_VERIFY}
          disableSort
        />

        <DataTable.Col
          source="diditStatus"
          label={USERS_FIELDS_LABELS.DIDIT_STATUS}
          disableSort
        />
        {canManageResources && (
          <DataTable.Col
            label="KYC"
            render={(record: User) => <DiditExportButton record={record} />}
            disableSort
          />
        )}
        <DataTable.Col
          source="balance"
          label={USERS_FIELDS_LABELS.BALANCE}
          disableSort
        />
        <DataTable.Col
          source="balanceUSDT"
          label={USERS_FIELDS_LABELS.BALANCE_USDT}
          disableSort
        />
        <DataTable.Col
          source="referralCode"
          label={USERS_FIELDS_LABELS.REF_CODE}
          disableSort
        />
        <DataTable.Col
          source="inviterCode"
          label={USERS_FIELDS_LABELS.INVITER_CODE}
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
        <DataTable.Col
          source="refTransaction"
          label={USERS_FIELDS_LABELS.REF_TRANSACTION}
          disableSort
        />
        {canEditUsers && (
          <DataTable.Col
            render={(record: User) => <AdminEditButton record={record} />}
            disableSort
          />
        )}
      </DataTable>
    </List>
  );
};

type VerificationSwitchProps = {
  record: User;
};

const DiditExportButton = ({ record }: { record: User }) => {
  const notify = useNotify();
  const [isExporting, setIsExporting] = useState(false);

  if (record.startVerify !== "SUCCESS") {
    return null;
  }

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    try {
      setIsExporting(true);
      await apiInstance.post(`/admin/didit/users/${record.id}/export`);
      notify("KYC обновлён и отправлен в канал", { type: "success" });
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Не удалось выгрузить KYC",
        { type: "error" },
      );
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      size="small"
      variant="outlined"
      disabled={isExporting}
      onClick={handleClick}
    >
      {isExporting ? (
        <CircularProgress color="inherit" size={16} />
      ) : (
        "Выгрузить KYC"
      )}
    </Button>
  );
};

const VerificationSwitch = ({ record }: VerificationSwitchProps) => {
  const notify = useNotify();
  const refresh = useRefresh();
  const [isSaving, setIsSaving] = useState(false);
  const isVerified = record.verify === "FULL" || record.verify === "BASE";

  const handleChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean,
  ) => {
    event.stopPropagation();

    try {
      setIsSaving(true);
      await apiInstance.put(`/admin/users/${record.id}`, {
        verify: checked ? "FULL" : "NOT",
        startVerify: checked ? "SUCCESS" : "FAILED",
      });
      notify(checked ? "Верификация включена" : "Верификация выключена", {
        type: "success",
      });
      refresh();
    } catch {
      notify("Не удалось изменить статус верификации", { type: "error" });
    } finally {
      setIsSaving(false);
    }
  };

  const stopClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
  };

  if (isSaving) {
    return <CircularProgress color="inherit" size={18} />;
  }

  return (
    <Switch
      size="small"
      checked={isVerified}
      onChange={handleChange}
      onClick={stopClick}
    />
  );
};
