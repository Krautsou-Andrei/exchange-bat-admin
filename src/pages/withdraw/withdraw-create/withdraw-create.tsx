import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button } from "@mui/material";
import { type FC, useState } from "react";
import {
  Create,
  NumberInput,
  SaveButton,
  SimpleForm,
  TextInput,
  Toolbar,
  useResourceContext,
} from "react-admin";
import { useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { WITHDRAW_LABELS } from "../const";

import { WithdrawSuccessPopup } from "@/widgets/popups";

type WithdrawCreateFormData = {
  userId?: string | number;
  wallet?: string;
  amount?: string | number;
};

type WithdrawCreateRecord = WithdrawCreateFormData & {
  id?: string | number;
  user?: {
    username?: string;
  };
  payoutId?: string | number;
  wallet_to?: string;
  type?: string;
  status?: string;
  txHash?: string;
};

type WithdrawCreateToolbarProps = {
  onSuccess: (record: WithdrawCreateRecord) => void;
};

const WithdrawCreateToolbar = ({ onSuccess }: WithdrawCreateToolbarProps) => {
  const navigate = useNavigate();
  const resource = useResourceContext();
  const { getValues, resetField } = useFormContext<WithdrawCreateFormData>();

  const handleBack = () => {
    if (resource) {
      navigate(`/${resource}`);
      return;
    }

    navigate(-1);
  };

  return (
    <Toolbar>
      <SaveButton
        mutationOptions={{
          onSuccess: (record: WithdrawCreateRecord) => {
            const submittedValues = getValues();

            resetField("amount");
            onSuccess({
              ...submittedValues,
              ...record,
              userId: record.userId ?? submittedValues.userId,
              amount: record.amount ?? submittedValues.amount,
              wallet: record.wallet ?? submittedValues.wallet,
            });
          },
        }}
      />
      <Button
        size="small"
        startIcon={<ArrowBackIcon />}
        onClick={handleBack}
        sx={{
          ml: 1,
          fontSize: {
            xs: "12px",
            sm: "0.8125rem",
          },
        }}
      >
        Назад
      </Button>
    </Toolbar>
  );
};

export const WithdrawCreate: FC = ({ ...props }) => {
  const [successRecord, setSuccessRecord] =
    useState<WithdrawCreateRecord | null>(null);

  return (
    <>
      <Create
        {...props}
        redirect={false}
        transform={(data) => ({
          id: data.userId,
          userId: data.userId,
          wallet: data.wallet,
          amount: data.amount,
          url: "create-withdraw-crypto",
        })}
      >
        <SimpleForm
          toolbar={<WithdrawCreateToolbar onSuccess={setSuccessRecord} />}
        >
          <TextInput required source="userId" label={WITHDRAW_LABELS.USER_ID} />

          <NumberInput
            required
            source="amount"
            label={WITHDRAW_LABELS.AMOUNT}
          />
        </SimpleForm>
      </Create>
      <WithdrawSuccessPopup
        open={Boolean(successRecord)}
        record={successRecord}
        onClose={() => setSuccessRecord(null)}
      />
    </>
  );
};
