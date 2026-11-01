import FileDownloadIcon from "@mui/icons-material/FileDownload";
import {
  Button,
  CreateButton,
  FilterButton,
  TopToolbar,
  useListContext,
  useNotify,
} from "react-admin";

import apiInstance from "@/api/axiosInstance";

const fileName = () =>
  `users-${new Date().toISOString().slice(0, 10)}.xlsx`;

export const UserToolbar = () => {
  const notify = useNotify();
  const { filterValues } = useListContext();

  const exportUsers = async () => {
    try {
      const response = await apiInstance.get("/admin/users/export", {
        params: filterValues,
        responseType: "blob",
      });
      const url = URL.createObjectURL(response.data);
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName();
      document.body.append(link);
      link.click();
      window.setTimeout(() => {
        link.remove();
        URL.revokeObjectURL(url);
      }, 0);
    } catch (error) {
      notify(
        error instanceof Error
          ? error.message
          : "Не удалось выгрузить пользователей",
        { type: "error" },
      );
    }
  };

  return (
    <TopToolbar sx={{ alignItems: "center", display: "flex" }}>
      <FilterButton />
      <CreateButton />
      <Button label="Выгрузить Excel" onClick={exportUsers}>
        <FileDownloadIcon />
      </Button>
    </TopToolbar>
  );
};
