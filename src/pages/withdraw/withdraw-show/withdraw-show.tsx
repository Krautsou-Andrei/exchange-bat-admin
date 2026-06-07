import { useMutation } from "@tanstack/react-query";
import type { FC } from "react";
import {
  Button,
  Show,
  SimpleShowLayout,
  TextField,
  useNotify,
  useRedirect,
  useRefresh,
  useShowContext,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

import { WITHDRAW_LABELS } from "../const";
import {
  STATE_WITHDRAW,
  type WithdrawResponse,
  type WithdrawShowProps,
} from "../model/withdraw.type";

interface WithdrawRequest {
  userId: string;
  withdrawId: string;
  state: keyof typeof STATE_WITHDRAW;
}

const ButtonsWithdraw = () => {
  const { record } = useShowContext();
  const notify = useNotify();
  const refresh = useRefresh();
  const redirect = useRedirect();

  const mutation = useMutation<WithdrawResponse, Error, WithdrawRequest>({
    mutationFn: async (data) =>
      (
        await apiInstance.post<WithdrawResponse>(
          "/admin/apply-withdraw-crypto",
          data,
        )
      ).data,
    onSuccess: () => {
      refresh();
      redirect("/withdraw");
    },
    onError: () => {
      notify("Ошибка при обработке заявки", { type: "error" });
    },
  });

  const handleConfirm = async () => {
    await mutation.mutateAsync({
      userId: record.user.id,
      withdrawId: record.id,
      state: STATE_WITHDRAW.APPROVE,
    });
  };

  const handleReject = async () => {
    await mutation.mutateAsync({
      userId: record.user.id,
      withdrawId: record.id,
      state: STATE_WITHDRAW.REJECT,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant={"contained"}
        className="text-white!"
        onClick={handleConfirm}
        disabled={mutation.isPending}
      >
        Подтвердить
      </Button>
      <Button
        variant={"contained"}
        className="bg-red-400! text-white!"
        onClick={handleReject}
        disabled={mutation.isPending}
      >
        Отказать
      </Button>
    </div>
  );
};

export const WithdrawShow: FC<WithdrawShowProps> = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source="id" />
        <TextField source="user.username" label={WITHDRAW_LABELS.USERNAME} />
        <TextField source="amount" label={WITHDRAW_LABELS.AMOUNT} />
        <TextField source="payoutId" label={WITHDRAW_LABELS.PAYOUT_ID} />
        <TextField source="wallet_to" label={WITHDRAW_LABELS.WALLET} />
        <TextField source="type" label={WITHDRAW_LABELS.TYPE} />
        <TextField source="status" label={WITHDRAW_LABELS.STATUS} />
        <TextField source="txHash" label={WITHDRAW_LABELS.TX_HASH} />

        <ButtonsWithdraw />
      </SimpleShowLayout>
    </Show>
  );
};
