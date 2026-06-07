import type { FC } from "react";
import { CreateButton, FilterButton, TopToolbar } from "react-admin";

interface Props {
  haveFilters?: boolean;
  haveCreate?: boolean;
}
export const CommonToolbar: FC<Props> = ({ haveFilters, haveCreate }) => {
  return (
    <TopToolbar
      sx={{
        display: "flex",
        alignItems: "center",
      }}
    >
      {haveFilters && <FilterButton />}
      {haveCreate && <CreateButton />}
    </TopToolbar>
  );
};
