import { Create, Edit } from "react-admin";

import { ExternalPaymentPartnerForm } from "./external-payment-partner-form";

export { ExternalPaymentPartnerList } from "./external-payment-partner-list";

export const ExternalPaymentPartnerCreate = () => (
  <Create>
    <ExternalPaymentPartnerForm />
  </Create>
);

export const ExternalPaymentPartnerEdit = () => (
  <Edit>
    <ExternalPaymentPartnerForm edit />
  </Edit>
);

