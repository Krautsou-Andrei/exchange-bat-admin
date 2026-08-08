import { BooleanField, Datagrid, List, TextField } from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

export const ExternalPaymentPartnerList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Партнёр" />
      <TextField source="apiKey" label="API key" />
      <TextField source="serviceTitle" label="Внешний сервис" />
      <TextField source="serviceType" label="Тип сервиса" />
      <BooleanField source="isActive" label="Активен" />
      <AdminEditButton />
    </Datagrid>
  </List>
);

