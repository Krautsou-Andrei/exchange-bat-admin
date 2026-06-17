import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button } from "@mui/material";
import { DeleteButton, SaveButton, Toolbar, useResourceContext } from "react-admin";
import { useNavigate } from "react-router-dom";

type FormToolbarProps = {
  showDelete?: boolean;
  canDelete?: boolean;
  disabled?: boolean;
};

export const FormToolbar = ({
  canDelete = true,
  disabled,
  showDelete,
}: FormToolbarProps) => {
  const navigate = useNavigate();
  const resource = useResourceContext();
  const handleBack = () => {
    if (resource) {
      navigate(`/${resource}`);
      return;
    }

    navigate(-1);
  };

  return (
    <Toolbar>
      <SaveButton disabled={disabled} />
      <Button
        size="small"
        disabled={disabled}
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
      {showDelete && canDelete ? (
        <DeleteButton
          disabled={disabled}
          mutationMode="pessimistic"
          redirect="list"
        />
      ) : null}
    </Toolbar>
  );
};
