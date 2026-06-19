import type { FC } from "react";
import {
  NumberInput,
  PasswordInput,
  ResourceContextProvider,
  SimpleForm,
  TextInput,
} from "react-admin";

import {
  useGetProjectConfig,
  type UpdateConfigRequest,
} from "@/api/entities/projectConfig";
import { useUpdateProjectConfig } from "@/api/entities/projectConfig/hooks/useUpdateProjectConfig";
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
          telegramChannelUrl:
            projectConfig.telegramChannelUrl || "https://t.me/ex88ru",
          transactionMinCommission:
            projectConfig.transactionMinCommission || 0,
          amlCheckCost: projectConfig.amlCheckCost || 0,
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
      </SimpleForm>
    </ResourceContextProvider>
  );
};
