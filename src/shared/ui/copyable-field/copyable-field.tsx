import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { IconButton, Tooltip } from "@mui/material";
import React from "react";

interface CopyableFieldProps<T> {
  record: T;
  source: keyof T;
}

export const CopyableField = <T extends Record<string, unknown>>({
  record,
  source,
}: CopyableFieldProps<T>) => {
  const handleCopy = (event: React.MouseEvent) => {
    event.stopPropagation();
    const valueToCopy = record[source];

    const valueAsString =
      valueToCopy !== null && valueToCopy !== undefined
        ? valueToCopy.toString()
        : "";

    navigator.clipboard.writeText(valueAsString).then(() => {
      alert("Значение скопировано в буфер обмена!");
    });
  };

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <span
        style={{
          cursor: "pointer",
        }}
        onClick={handleCopy}
      >
        {record[source]?.toString()}
      </span>
      <Tooltip title="Скопировать">
        <IconButton onClick={handleCopy}>
          <ContentCopyIcon />
        </IconButton>
      </Tooltip>
    </div>
  );
};

export default CopyableField;
