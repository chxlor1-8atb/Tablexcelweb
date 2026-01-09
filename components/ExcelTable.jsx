"use client";

import { useRef, useEffect } from "react";
import { Plus } from "lucide-react";

import { useExcelTable } from "./table/TableHooks";
import { TableToolbar } from "./table/TableToolbar";
import { TableHeader } from "./table/TableHeader";
import { TableRow } from "./table/TableRow";
import { TableContextMenu } from "./table/TableContextMenu";

/**
 * ExcelTable Component
 *
 * Refactored to follow Clean Code principles:
 * - Separation of Concerns: Logic via custom hook, UI via sub-components.
 * - Single Responsibility: Each component handles its own specific part of the table.
 */
export default function ExcelTable() {
  // Logic & State management extracted to custom hook
  const {
    columns,
    rows,
    editingCell,
    editingHeader,
    contextMenu,
    selectedRow,
    setEditingCell,
    setEditingHeader,
    setContextMenu,
    // Actions
    handleCellClick,
    updateCell,
    updateHeader,
    updateColumnWidth,
    addRow,
    deleteRow,
    duplicateRow,
    addColumn,
    deleteColumn,
    clearAll,
    resetTable,
    handleCellKeyDown,
  } = useExcelTable();

  // Refs for Focus Management (View Logic)
  const tableRef = useRef(null);
  const inputRef = useRef(null);

  // Focus input when editing cell changes
  useEffect(() => {
    if (editingCell && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editingCell]);

  // Close context menu on click outside
  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [setContextMenu]);

  return (
    <div className="table-card">
      <TableToolbar
        onExport={() => {
          // Export logic typically belongs to logic layer, but includes View dependencies (Blob/URL)
          // We can keep it inline or move to util. For now, adapting existing logic.
          const data = {
            columns: columns.map((c) => ({
              id: c.id,
              name: c.name,
              width: c.width,
            })),
            rows: rows.map((r) => {
              const row = {};
              columns.forEach((c) => {
                row[c.name] = r[c.id];
              });
              return row;
            }),
          };
          const json = JSON.stringify(data, null, 2);
          const blob = new Blob([json], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "table-data.json";
          a.click();
          URL.revokeObjectURL(url);
        }}
        onClear={clearAll}
        onReset={resetTable}
      />

      <div className="table-container" ref={tableRef}>
        <table className="excel-table">
          <TableHeader
            columns={columns}
            editingHeader={editingHeader}
            onUpdateHeader={updateHeader}
            onEditHeader={setEditingHeader}
            onEditingBoxBlur={() => setEditingHeader(null)}
            onAddColumn={addColumn}
            onDeleteColumn={deleteColumn}
            onContextMenu={setContextMenu}
            onResizeColumn={updateColumnWidth}
          />

          <tbody>
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length + 3}
                  style={{
                    textAlign: "center",
                    padding: "3rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <div style={{ marginBottom: "1rem" }}>
                    ยังไม่มีข้อมูลในตาราง
                  </div>
                  <button
                    className="btn btn-outline-primary"
                    onClick={() => addRow()}
                    style={{ margin: "0 auto", padding: "0.5rem 1rem" }}
                  >
                    <Plus size={18} /> เพิ่มแถวแรก
                  </button>
                </td>
              </tr>
            )}
            {rows.map((row, rowIndex) => (
              <TableRow
                key={row.id}
                row={row}
                rowIndex={rowIndex}
                columns={columns}
                selectedRow={selectedRow}
                editingCell={editingCell}
                inputRef={inputRef}
                onCellClick={handleCellClick}
                onCellChange={updateCell}
                onCellBlur={() => setEditingCell(null)}
                onCellKeyDown={handleCellKeyDown}
                onDeleteRow={deleteRow}
                onContextMenu={setContextMenu}
              />
            ))}
          </tbody>
        </table>
      </div>

      <TableContextMenu
        contextMenu={contextMenu}
        onClose={() => setContextMenu(null)}
        onAddRow={addRow}
        onDuplicateRow={duplicateRow}
        onDeleteRow={deleteRow}
        onEditHeader={setEditingHeader}
        onAddColumn={addColumn}
        onDeleteColumn={deleteColumn}
      />
    </div>
  );
}
