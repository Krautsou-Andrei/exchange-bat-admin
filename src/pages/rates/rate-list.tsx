import {
  Datagrid,
  EditButton,
  List,
  TextField,
  TextInput,
} from "react-admin";

const filters = [
  <TextInput source="fromCurrency" label="From currency" key="fromCurrency" />,
  <TextInput source="toCurrency" label="To currency" key="toCurrency" />,
];

export const RateList = () => (
  <List filters={filters} perPage={25}>
    <Datagrid rowClick="edit">
      <TextField source="id" label="ID" />
      <TextField source="fromCountry" label="From country" />
      <TextField source="fromCurrency" label="From currency" />
      <TextField source="toCountry" label="To country" />
      <TextField source="toCurrency" label="To currency" />
      <TextField source="fromRate" label="Buy rate" />
      <TextField source="toRate" label="Sell rate" />
      <TextField source="minAmount" label="Min amount" />
      <TextField source="maxAmount" label="Max amount" />
      <EditButton />
    </Datagrid>
  </List>
);
