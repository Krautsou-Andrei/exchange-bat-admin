import type { FC } from "react";
import {
  NumberInput,
  PasswordInput,
  ResourceContextProvider,
  SelectInput,
  SimpleForm,
  TextInput,
} from "react-admin";

import {
  type UpdateConfigRequest,
  useGetProjectConfig,
} from "@/api/entities/projectConfig";
import { useUpdateProjectConfig } from "@/api/entities/projectConfig/hooks/useUpdateProjectConfig";

import { FormToolbar } from "@/shared/ui/form-toolbar";

const DEFAULT_TELEGRAM_CHANNEL_URL = "https://t.me/ex88ru";
const DEFAULT_SUPPORT_CONTACT_USERNAME = "@usdbkk";
const DEFAULT_ABOUT_LABEL = "О нас";

const UTC_OFFSET_CHOICES = Array.from({ length: 27 }, (_, index) => {
  const offset = index - 12;
  const sign = offset >= 0 ? "+" : "";
  const value = `UTC${sign}${offset}`;
  const name = offset === 0 ? "UTC" : `${sign}${offset}`;

  return { id: value, name };
});

export const ConfigPage: FC = () => {
  const { data: projectConfig } = useGetProjectConfig();
  const { mutateAsync: updateProjectConfig } = useUpdateProjectConfig();

  if (!projectConfig) return null;

  const handleSubmit = async (values: UpdateConfigRequest) => {
    await updateProjectConfig(values);
  };

  return (
    <ResourceContextProvider value="config">
      <SimpleForm
        toolbar={<FormToolbar />}
        onSubmit={handleSubmit}
        defaultValues={{
          apiKey: projectConfig.apiKey || "",
          webhookSecret: projectConfig.webhookSecret || "",
          workflowId: projectConfig.workflowId || "",
          telegramChannelUrl:
            projectConfig.telegramChannelUrl || DEFAULT_TELEGRAM_CHANNEL_URL,
          supportContactUsername:
            projectConfig.supportContactUsername ||
            DEFAULT_SUPPORT_CONTACT_USERNAME,
          aboutUrl: projectConfig.aboutUrl || DEFAULT_TELEGRAM_CHANNEL_URL,
          aboutLabel: projectConfig.aboutLabel || DEFAULT_ABOUT_LABEL,
          transactionMinCommission: projectConfig.transactionMinCommission || 0,
          amlCheckCost: projectConfig.amlCheckCost || 0,
          exchangeWorkStartTime: projectConfig.exchangeWorkStartTime || "10:00",
          exchangeWorkEndTime: projectConfig.exchangeWorkEndTime || "23:30",
          exchangeWorkTimeZone: projectConfig.exchangeWorkTimeZone || "UTC+7",
        }}
      >
        <PasswordInput source="apiKey" label="Didit API key" fullWidth />
        <PasswordInput
          source="webhookSecret"
          label="Didit webhook secret"
          fullWidth
        />
        <TextInput source="workflowId" label="Didit workflow ID" fullWidth />
        <TextInput
          source="telegramChannelUrl"
          label="Канал Telegram"
          fullWidth
        />
        <TextInput
          source="supportContactUsername"
          label="Контакт поддержки"
          fullWidth
        />
        <TextInput source="aboutUrl" label="Ссылка О нас" fullWidth />
        <TextInput
          source="aboutLabel"
          label="Название ссылки О нас"
          fullWidth
        />
        <NumberInput
          source="transactionMinCommission"
          label="Минимальная комиссия переводов"
          fullWidth
          min={0}
        />
        <NumberInput
          source="amlCheckCost"
          label="AML wallet check cost"
          fullWidth
          min={0}
        />
        <TextInput
          source="exchangeWorkStartTime"
          label="Начало приема обменов"
          fullWidth
          type="time"
        />
        <TextInput
          source="exchangeWorkEndTime"
          label="Конец приема обменов"
          fullWidth
          type="time"
        />
        <SelectInput
          source="exchangeWorkTimeZone"
          label="Часовой пояс рабочего времени"
          fullWidth
          choices={UTC_OFFSET_CHOICES}
        />
      </SimpleForm>
    </ResourceContextProvider>
  );
};
