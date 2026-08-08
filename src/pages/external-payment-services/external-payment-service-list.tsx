import { BooleanField, Datagrid, List, TextField } from "react-admin";

import { CommonToolbar } from "@/features/commonToolbar";
import { AdminEditButton } from "@/shared/ui/admin-edit-button";

export const ExternalPaymentServiceList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Название" />
      <TextField source="type" label="Тип" />
      <TextField source="apiKey" label="API key" />
      <TextField source="sellerId" label="Seller ID" />
      <TextField source="paymentMethodId" label="Payment method ID" />
      <BooleanField source="isActive" label="Активен" />
      <AdminEditButton />
    </Datagrid>
  </List>
);
