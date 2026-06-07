import { useEffect } from "react";

const MOBILE_TABLE_SELECTOR = ".RaDatagrid-table, .RaDataTable-table";

const updateMobileTableLabels = () => {
  const tables = document.querySelectorAll<HTMLTableElement>(
    MOBILE_TABLE_SELECTOR,
  );

  tables.forEach((table) => {
    const headers = Array.from(table.querySelectorAll("thead th")).map(
      (header) => header.textContent?.trim() || "",
    );

    table.querySelectorAll("tbody tr").forEach((row) => {
      Array.from(row.children).forEach((cell, index) => {
        if (!(cell instanceof HTMLElement)) {
          return;
        }

        const label =
          headers[index] ||
          (cell.querySelector("a,button") ? "Действия" : "");

        if (label) {
          cell.dataset.label = label;
        }
      });
    });
  });
};

export const MobileAdminTables = () => {
  useEffect(() => {
    updateMobileTableLabels();

    const observer = new MutationObserver(updateMobileTableLabels);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    window.addEventListener("resize", updateMobileTableLabels);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMobileTableLabels);
    };
  }, []);

  return null;
};
