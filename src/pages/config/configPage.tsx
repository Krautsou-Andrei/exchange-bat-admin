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

import { UTC_OFFSET_CHOICES } from "@/shared/constants/time-zones";
import { FormToolbar } from "@/shared/ui/form-toolbar";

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
          telegramChannelUrl: projectConfig.telegramChannelUrl || "",
          supportContactUsername: projectConfig.supportContactUsername || "",
          aboutUrl: projectConfig.aboutUrl || "",
          aboutLabel: projectConfig.aboutLabel || "",
          transactionMinCommission: projectConfig.transactionMinCommission || 0,
          amlCheckCost: projectConfig.amlCheckCost || 0,
          exchangeWorkStartTime: projectConfig.exchangeWorkStartTime || "10:00",
          exchangeWorkEndTime: projectConfig.exchangeWorkEndTime || "23:30",
          exchangeWorkTimeZone: projectConfig.exchangeWorkTimeZone || "UTC+7",
          supportAutoReplyIntervalMinutes:
            projectConfig.supportAutoReplyIntervalMinutes || 15,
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
        <NumberInput
          source="supportAutoReplyIntervalMinutes"
          label="Интервал автоответа поддержки, минут"
          helperText="Автоответ отправляется, если с прошлого сообщения пользователя прошло не меньше этого времени."
          fullWidth
          min={1}
        />
      </SimpleForm>
    </ResourceContextProvider>
  );
};
