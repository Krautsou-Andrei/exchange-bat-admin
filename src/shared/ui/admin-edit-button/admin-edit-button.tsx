import EditIcon from "@mui/icons-material/Edit";
import { Button } from "@mui/material";
import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { useRecordContext, useResourceContext } from "react-admin";

type AdminEditButtonProps = {
  record?: {
    id?: string | number;
  };
};

export const AdminEditButton = ({ record: recordProp }: AdminEditButtonProps) => {
  const contextRecord = useRecordContext();
  const record = recordProp || contextRecord;
  const resource = useResourceContext();

  if (!record?.id || !resource) {
    return null;
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
  };

  return (
    <Button
      component={Link}
      to={`/${resource}/${record.id}`}
      size="small"
      startIcon={<EditIcon />}
      onClick={handleClick}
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
