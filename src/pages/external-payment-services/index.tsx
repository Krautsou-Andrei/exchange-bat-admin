import { Create, Edit } from "react-admin";

import { ExternalPaymentServiceForm } from "./external-payment-service-form";

export { ExternalPaymentServiceList } from "./external-payment-service-list";

export const ExternalPaymentServiceCreate = () => (
  <Create>
    <ExternalPaymentServiceForm />
  </Create>
);

export const ExternalPaymentServiceEdit = () => (
  <Edit>
    <ExternalPaymentServiceForm edit />
  </Edit>
);
