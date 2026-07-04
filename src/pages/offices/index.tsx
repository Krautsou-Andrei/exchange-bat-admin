import { Create, Edit } from "react-admin";

import { OfficeForm } from "./office-form";
import { OfficeList } from "./office-list";

export { OfficeList };

export const OfficeCreate = () => (
  <Create redirect="list">
    <OfficeForm />
  </Create>
);

export const OfficeEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <OfficeForm edit />
  </Edit>
);
