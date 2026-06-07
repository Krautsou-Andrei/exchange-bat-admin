import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button } from "@mui/material";
import { DeleteButton, SaveButton, Toolbar, useRedirect } from "react-admin";

type FormToolbarProps = {
  showDelete?: boolean;
};

export const FormToolbar = ({ showDelete }: FormToolbarProps) => {
  const redirect = useRedirect();

  return (
    <Toolbar>
      <SaveButton />
      <Button
        size="small"
        startIcon={<ArrowBackIcon />}
        onClick={() => redirect("list")}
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
      {showDelete ? (
        <DeleteButton mutationMode="pessimistic" redirect="list" />
      ) : null}
    </Toolbar>
  );
};
