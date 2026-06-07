import EditIcon from "@mui/icons-material/Edit";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useRecordContext, useResourceContext } from "react-admin";

export const AdminEditButton = () => {
  const record = useRecordContext();
  const resource = useResourceContext();

  if (!record?.id || !resource) {
    return null;
  }

  return (
    <Button
      component={Link}
      to={`/${resource}/${record.id}`}
      size="small"
      startIcon={<EditIcon />}
      sx={{
        fontSize: {
          xs: "12px",
          sm: "0.8125rem",
        },
      }}
    >
      Редактировать
    </Button>
  );
};
