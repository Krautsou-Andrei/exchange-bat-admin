import type { FC } from "react";
import { useState } from "react";
import {
  Edit,
  NumberInput,
  SelectInput,
  SimpleForm,
  TextInput,
  useNotify,
  useRedirect,
} from "react-admin";
import type { RaRecord } from "react-admin";

import {
  CURRENCY,
  EXCHANGE_FIELDS_LABELS,
  STATUS_EXCHANGE,
  TYPE_EXCHANGE,
} from "../const";

import { FormToolbar } from "@/shared/ui/form-toolbar";
import apiInstance from "@/api/axiosInstance";

interface Props {
  className?: string;
}

export const ExchangeEdit: FC<Props> = ({ ...props }) => {
  const notify = useNotify();
  const redirect = useRedirect();
  const [isSendingQr, setIsSendingQr] = useState(false);

  const handleSuccess = async (data: RaRecord) => {
    const pendingExchangeId = sessionStorage.getItem("pendingSendQrExchangeId");

    if (pendingExchangeId !== data.id) {
      notify("Элемент обновлен", { type: "success" });
      redirect("list", "exchange");
      return;
    }

    const shouldSend = window.confirm(
      "Отправить скорректированные данные обмена в API и отправить QR клиенту? Нажмите «Отмена», чтобы продолжить корректировку.",
    );

    if (!shouldSend) {
      notify("Изменения сохранены", { type: "info" });
      return;
    }

    try {
      setIsSendingQr(true);
      await apiInstance.post(`/admin/exchange/${data.id}/send-qr`);
      sessionStorage.removeItem("pendingSendQrExchangeId");
      notify("QR отправлен клиенту", { type: "success" });
      redirect("list", "exchange");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      notify("Не удалось отправить QR", { type: "error" });
    } finally {
      setIsSendingQr(false);
    }
  };

  return (
    <Edit
      {...props}
      mutationMode="pessimistic"
      redirect="list"
      mutationOptions={{ onSuccess: handleSuccess }}
      transform={(data) => ({
        type: data.type,
        fromCurrency: data.fromCurrency,
        toCurrency: data.toCurrency,
        fromAmount: data.fromAmount,
        toAmount: data.toAmount,
        rate: data.rate,
        wallet: data.wallet,
        card: data.card,
        statusExchange: data.statusExchange,
        statusPayment: data.payment?.statusPayment,
        statusPayout: data.payout?.statusPayout,
      })}
    >
      <SimpleForm toolbar={<FormToolbar showDelete disabled={isSendingQr} />}>
        <SelectInput
          source="type"
          choices={TYPE_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.TYPE}
        />
        <SelectInput
          source="fromCurrency"
          choices={CURRENCY}
          label={EXCHANGE_FIELDS_LABELS.FROM_CURRENCY}
        />
        <SelectInput
          source="toCurrency"
          choices={CURRENCY}
          label={EXCHANGE_FIELDS_LABELS.TO_CURRENCY}
        />
        <NumberInput
          source="fromAmount"
          label={EXCHANGE_FIELDS_LABELS.FROM_AMOUNT}
        />
        <NumberInput
          source="toAmount"
          label={EXCHANGE_FIELDS_LABELS.TO_AMOUNT}
        />
        <NumberInput source="rate" label={EXCHANGE_FIELDS_LABELS.RATE} />
        <TextInput source="wallet" label={EXCHANGE_FIELDS_LABELS.WALLET} />
        <NumberInput source="card" label={EXCHANGE_FIELDS_LABELS.CARD} />
        <SelectInput
          source="payment.statusPayment"
          choices={STATUS_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYMENT}
        />
        <SelectInput
          source="statusExchange"
          choices={STATUS_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.STATUS}
        />
        {/* <SelectInput
          source="payout.statusPayout"
          choices={STATUS_EXCHANGE}
          label={EXCHANGE_FIELDS_LABELS.STATUS_PAYOUT}
        /> */}
      </SimpleForm>
    </Edit>
  );
};
