import type { FC } from "react";
import { PasswordInput, ResourceContextProvider, SimpleForm, TextInput } from "react-admin";

import { useGetProjectConfig } from "@/api/entities/projectConfig";
import { useUpdateProjectConfig } from "@/api/entities/projectConfig/hooks/useUpdateProjectConfig";
import { FormToolbar } from "@/shared/ui/form-toolbar";

export const ConfigPage: FC = () => {
  const { data: projectConfig } = useGetProjectConfig();
  const { mutate: updateProjectConfig } = useUpdateProjectConfig();

  if (!projectConfig) return null;

  const handleSubmit = (values: {
    apiKey?: string | null;
    webhookSecret?: string | null;
    workflowId?: string | null;
  }) => {
    updateProjectConfig(values);

    return values;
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
        }}
      >
        <PasswordInput source="apiKey" label="Didit API key" fullWidth />
        <PasswordInput
          source="webhookSecret"
          label="Didit webhook secret"
          fullWidth
        />
        <TextInput source="workflowId" label="Didit workflow ID" fullWidth />
      </SimpleForm>
    </ResourceContextProvider>
  );
};
