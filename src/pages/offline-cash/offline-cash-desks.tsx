import {
  BooleanField,
  Create,
  Datagrid,
  Edit,
  FunctionField,
  List,
  TextField,
} from "react-admin";

import { AdminEditButton } from "@/shared/ui/admin-edit-button";

import { OfflineCashDeskForm } from "./offline-cash-desk-form";
import { CommonToolbar } from "@/features/commonToolbar";

export const OfflineCashDeskList = () => (
  <List perPage={25} actions={<CommonToolbar haveCreate />}>
    <Datagrid rowClick="edit" bulkActionButtons={false}>
      <TextField source="title" label="Касса" />
      <FunctionField
        label="Кассир"
        render={(record) =>
          record.assignedCashier?.displayName || "Не назначен"
        }
      />
      <FunctionField
        label="Валюты и остатки"
        render={(record) =>
          record.currencies
            ?.map(
              (item: { currency: string }) =>
                `${item.currency}: ${record.balances?.[item.currency] ?? 0}`,
            )
            .join("; ") || "Нет валют"
        }
      />
      <FunctionField
        label="Смена"
        render={(record) => record.activeShift?.status || "Закрыта"}
      />
      <BooleanField source="isActive" label="Активна" />
      <BooleanField source="isStopped" label="Остановлена" />
      <AdminEditButton />
    </Datagrid>
  </List>
);

export const OfflineCashDeskCreate = () => (
  <Create redirect="list">
    <OfflineCashDeskForm />
  </Create>
);

export const OfflineCashDeskEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <OfflineCashDeskForm edit />
  </Edit>
);
