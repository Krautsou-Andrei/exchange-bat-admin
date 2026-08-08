import {
  Datagrid,
  DateField,
  DateInput,
  FunctionField,
  List,
  ReferenceInput,
  SelectInput,
  AutocompleteInput,
  TextField,
  TextInput,
} from "react-admin";

import { ExternalPaymentInvoiceToolbar } from "./external-payment-invoice-toolbar";

const externalPaymentInvoiceFilters = [
  <ReferenceInput
    key="serviceId"
    source="serviceId"
    reference="external-payment-services"
    label="ID сервиса"
    alwaysOn
  >
    <AutocompleteInput
      optionText={(record) =>
        record
          ? `${record.title || record.id} (${record.type || ""}${record.apiKey ? ` / ${record.apiKey}` : ""})`
          : ""
      }
      label="Внешний сервис"
    />
  </ReferenceInput>,
  <TextInput
    key="apiKey"
    source="apiKey"
    label="API key / партнёр"
    alwaysOn
  />,
  <ReferenceInput
    key="partnerId"
    source="partnerId"
    reference="external-payment-partners"
    label="Партнёр"
    alwaysOn
  >
    <AutocompleteInput
      optionText={(record) =>
        record
          ? `${record.title || record.id}${record.apiKey ? ` / ${record.apiKey}` : ""}`
          : ""
      }
      label="Партнёр"
    />
  </ReferenceInput>,
  <TextInput
    key="externalId"
    source="externalId"
    label="External ID партнёра"
    alwaysOn
  />,
  <TextInput
    key="invoiceId"
    source="invoiceId"
    label="Idempotency / ID заказа"
  />,
  <TextInput
    key="providerPaymentId"
    source="providerPaymentId"
    label="Provider payment ID"
  />,
  <SelectInput
    key="serviceType"
    source="serviceType"
    label="Тип сервиса"
    choices={[
      { id: "API", name: "API" },
      { id: "DIGISELLER", name: "Digiseller" },
    ]}
  />,
  <SelectInput
    key="status"
    source="status"
    label="Статус"
    choices={[
      { id: "WAIT", name: "Ожидает" },
      { id: "PAID", name: "Оплачен" },
      { id: "CANCELED", name: "Отменён" },
      { id: "REFUNDED", name: "Возврат" },
      { id: "ERROR", name: "Ошибка" },
    ]}
  />,
  <DateInput key="dateFrom" source="dateFrom" label="Дата от" />,
  <DateInput key="dateTo" source="dateTo" label="Дата до" />,
];

export const ExternalPaymentInvoiceList = () => (
  <List
    perPage={25}
    actions={<ExternalPaymentInvoiceToolbar />}
    filters={externalPaymentInvoiceFilters}
    sort={{ field: "createdAt", order: "DESC" }}
  >
    <Datagrid bulkActionButtons={false}>
      <DateField source="createdAt" label="Дата" showTime />
      <TextField source="sourceLabel" label="Источник" />
      <TextField source="serviceType" label="Тип" />
      <TextField source="partnerTitle" label="Партнёр" />
      <TextField source="partnerApiKey" label="API key" />
      <TextField source="partnerInvoiceId" label="Idempotency / заказ" />
      <TextField source="partnerExternalId" label="External ID" />
      <TextField source="providerPaymentId" label="Provider ID" />
      <FunctionField
        label="Сумма"
        render={(record) =>
          record ? `${record.amount || "0.00"} ${record.currency || ""}` : ""
        }
      />
      <TextField source="status" label="Статус" />
      <TextField source="providerStatus" label="Статус API" />
      <TextField source="description" label="Описание" />
      <TextField source="lastStatusSendError" label="Ошибка" />
    </Datagrid>
  </List>
);
