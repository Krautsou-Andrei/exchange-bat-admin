import { CircularProgress, Button as MuiButton } from "@mui/material";
import type { FC } from "react";
import { useState } from "react";
import {
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  useNotify,
  useRecordContext,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

import { FormToolbar } from "@/shared/ui/form-toolbar";

import { START_VERIFY, STATUS_USER, USERS_FIELDS_LABELS } from "../const";

interface Props {
  className?: string;
}

export const UserEdit: FC<Props> = ({ ...props }) => {
  return (
    <Edit
      {...props}
      mutationMode="pessimistic"
      redirect="list"
      transform={(data) => ({
        telegramId: data.telegramId,
        telegramLanguage: data.telegramLanguage,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: data.role,
        phone: data.phone,
        accountId: data.accountId,
        address: data.address,
        wallet: data.wallet,
        altunWallet: data.altunWallet,
        passport: data.passport,
        addressPhoto: data.addressPhoto,
        selfiePhoto: data.selfiePhoto,
        passportPhoto: data.passportPhoto,
        verifyPhones: splitVerifyPhones(data.verifyPhonesText),
        diditSessionId: data.diditSessionId,
        diditSessionUrl: data.diditSessionUrl,
        diditStatus: data.diditStatus,
        error: data.error,
        inviterCode: data.inviterCode,
        referralCode: data.referralCode,
        balance: data.balance,
        refLevel1: data.refLevel1,
        refLevel2: data.refLevel2,
        refTransaction: data.refTransaction,
        isExamplePassport: data.isExamplePassport,
        isExampleRegister: data.isExampleRegister,
        isExampleSelfy: data.isExampleSelfy,
        status: data.status,
        verify: data.verify,
        startVerify: data.startVerify,
        verifyAddress: data.verifyAddress,
        verifyPassport: data.verifyPassport,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete />}>
        <TextInput source="telegramId" label={USERS_FIELDS_LABELS.TG_ID} />
        <TextInput
          source="telegramLanguage"
          label={USERS_FIELDS_LABELS.LANGUAGE}
        />
        <TextInput source="username" label={USERS_FIELDS_LABELS.USERNAME} />
        <TextInput source="email" label={USERS_FIELDS_LABELS.EMAIL} />
        <TextInput source="firstName" label={USERS_FIELDS_LABELS.FIRSTNAME} />
        <TextInput source="lastName" label={USERS_FIELDS_LABELS.LASTNAME} />
        <TextInput source="phone" label={USERS_FIELDS_LABELS.PHONE} />

        <SelectInput
          source="status"
          choices={STATUS_USER}
          label={USERS_FIELDS_LABELS.STATUS}
        />
        <SelectInput
          source="startVerify"
          choices={START_VERIFY}
          label={USERS_FIELDS_LABELS.START_VERIFY}
        />
        <TextInput
          source="diditSessionId"
          label={USERS_FIELDS_LABELS.DIDIT_SESSION_ID}
          fullWidth
        />
        <TextInput
          source="diditSessionUrl"
          label={USERS_FIELDS_LABELS.DIDIT_SESSION_URL}
          fullWidth
        />
        <TextInput
          source="diditStatus"
          label={USERS_FIELDS_LABELS.DIDIT_STATUS}
        />
        <TextInput
          source="diditVerifiedAt"
          label="Дата успешного Didit KYC"
          disabled
          fullWidth
        />
        <ForceDiditExportButton />
        <NumberInput source="balance" label={USERS_FIELDS_LABELS.BALANCE} />
        <NumberInput
          source="refLevel1"
          label={USERS_FIELDS_LABELS.REF_LEVL_1}
        />
        <NumberInput
          source="refLevel2"
          label={USERS_FIELDS_LABELS.REF_LEVL_2}
        />
        <NumberInput
          source="refTransaction"
          label={USERS_FIELDS_LABELS.REF_TRANSACTION}
        />
        <TextInput source="referralCode" label={USERS_FIELDS_LABELS.REF_CODE} />
        <TextInput
          source="inviterCode"
          label={USERS_FIELDS_LABELS.INVITER_CODE}
        />
      </SimpleForm>
    </Edit>
  );
};

const ForceDiditExportButton = () => {
  const record = useRecordContext();
  const notify = useNotify();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (!record?.id || isLoading) return;

    try {
      setIsLoading(true);
      await apiInstance.post(`/admin/didit/users/${record.id}/export`);
      notify("Didit KYC данные отправлены в канал", { type: "success" });
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось отправить Didit KYC данные",
        { type: "error" },
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MuiButton
      variant="outlined"
      onClick={handleClick}
      disabled={!record?.id || isLoading}
      startIcon={isLoading ? <CircularProgress size={16} /> : undefined}
      sx={{ alignSelf: "flex-start", mb: 2 }}
    >
      Выгрузить Didit KYC в канал
    </MuiButton>
  );
};

const splitVerifyPhones = (value: unknown) => {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === "string");
  }

  if (typeof value !== "string") {
    return [];
  }

  return value
    .split(/[\n,;]/)
    .map((item) => item.trim())
    .filter(Boolean);
};
