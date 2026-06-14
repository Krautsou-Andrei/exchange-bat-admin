import { CircularProgress } from "@mui/material";

import { useRequestLoading } from "@/shared/lib/request-loading";

export const GlobalRequestLoader = () => {
  const isLoading = useRequestLoading();

  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/45">
      <CircularProgress color="inherit" />
    </div>
  );
};
