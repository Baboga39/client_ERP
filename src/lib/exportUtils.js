import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

/**
 * Format giá trị cho export (Excel/PDF) dựa theo key
 */
const formatValue = (key, val, row = {}) => {
  // Format permission group: resource - action
  if (key === "permission") {
    if (row?.resource && row?.action) return `${row.resource} - ${row.action}`;
    return typeof val === "string" ? val : "";
  }

  // Format permissions array (nếu có)
  if (key === "permissions" && Array.isArray(val)) {
    return val
      .map(p =>
        typeof p === "object" && p.resource && p.action
          ? `${p.action} ${p.resource}`
          : typeof p === "string"
          ? p
          : ""
      )
      .join(", ");
  }

  // Format updatedBy (object with name/email)
  if (key === "updatedBy" && typeof val === "object" && val !== null) {
    return `${val.name} (${val.email})`;
  }

  // Format createdAt / updatedAt
  if (
    ["createdAt", "updatedAt", "created_at", "updated_at"].includes(key) &&
    typeof val === "string"
  ) {
    try {
      const date = new Date(val);
      return `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date
        .getHours()
        .toString()
        .padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
    } catch {
      return val;
    }
  }

  if (typeof val === "object" && val !== null) return JSON.stringify(val);
  return val ?? "";
};

export function exportToExcel(data, columns, fileName = "data.xlsx") {
  if (!Array.isArray(columns)) {
    console.error("❌ Columns không hợp lệ!");
    return;
  }

  const exportData = data.map(row => {
    const newRow = {};
    columns.forEach(col => {
      const key = col.key;
      const val = row[key];
      newRow[col.header] = formatValue(key, val, row);
    });
    return newRow;
  });

  const ws = XLSX.utils.json_to_sheet(exportData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  XLSX.writeFile(wb, fileName);
}

export const exportToPDF = (data, columns, filename = "data.pdf") => {
  if (!Array.isArray(columns)) {
    console.error("❌ Columns không hợp lệ!");
    return;
  }

  const doc = new jsPDF();
  const head = [columns.map(col => col.header)];
  const body = data.map(row =>
    columns.map(col => formatValue(col.key, row[col.key], row))
  );

  doc.autoTable({
    head,
    body,
    styles: { fontSize: 8 },
    headStyles: { fillColor: [255, 153, 0] },
    startY: 20,
    margin: { horizontal: 10 },
  });

  doc.save(filename);
};
