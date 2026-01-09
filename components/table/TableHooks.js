import { useState, useRef, useEffect, useCallback } from "react";

// ข้อมูลตัวอย่างเริ่มต้น
export const initialColumns = [
  { id: "col1", name: "ชื่อสินค้า", width: 180, align: "left" },
  { id: "col2", name: "หมวดหมู่", width: 140, align: "left" },
  { id: "col3", name: "จำนวน", width: 100, align: "center" },
  { id: "col4", name: "ราคา (บาท)", width: 120, align: "right" },
  { id: "col5", name: "สถานะ", width: 120, align: "center" },
  { id: "col6", name: "วันที่", width: 130, align: "center", type: "date" },
];

export const initialRows = [
  {
    id: "row1",
    col1: 'MacBook Pro 14"',
    col2: "อิเล็กทรอนิกส์",
    col3: "15",
    col4: "69,900",
    col5: "พร้อมขาย",
    col6: "2024-01-15",
  },
  {
    id: "row2",
    col1: "iPhone 15 Pro",
    col2: "สมาร์ทโฟน",
    col3: "50",
    col4: "48,900",
    col5: "พร้อมขาย",
    col6: "2024-01-20",
  },
  {
    id: "row3",
    col1: "AirPods Pro",
    col2: "อุปกรณ์เสริม",
    col3: "100",
    col4: "8,990",
    col5: "พร้อมขาย",
    col6: "2024-02-01",
  },
  {
    id: "row4",
    col1: "iPad Air",
    col2: "แท็บเล็ต",
    col3: "30",
    col4: "24,900",
    col5: "สินค้าหมด",
    col6: "2024-01-10",
  },
  {
    id: "row5",
    col1: "Apple Watch",
    col2: "อุปกรณ์สวมใส่",
    col3: "25",
    col4: "15,900",
    col5: "พร้อมขาย",
    col6: "2024-02-05",
  },
];

const generateId = () =>
  `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export function useExcelTable() {
  const [columns, setColumns] = useState(initialColumns);
  const [rows, setRows] = useState(initialRows);
  const [editingCell, setEditingCell] = useState(null); // { rowId, colId }
  const [editingHeader, setEditingHeader] = useState(null); // colId
  const [contextMenu, setContextMenu] = useState(null); // { x, y, type, rowId?, colId? }
  const [selectedRow, setSelectedRow] = useState(null);

  // Actions
  const handleCellClick = useCallback((rowId, colId) => {
    setEditingCell({ rowId, colId });
    setSelectedRow(rowId);
  }, []);

  const updateCell = useCallback((rowId, colId, value) => {
    setRows((prev) =>
      prev.map((row) => (row.id === rowId ? { ...row, [colId]: value } : row))
    );
  }, []);

  const handleCellKeyDown = useCallback((e, rowId, colId) => {
    if (e.key === "Enter") {
      e.preventDefault();
      // ย้ายไปแถวถัดไป
      const rowIndex = rows.findIndex((r) => r.id === rowId);
      if (rowIndex < rows.length - 1) {
        setEditingCell({ rowId: rows[rowIndex + 1].id, colId });
      } else {
        setEditingCell(null);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // ย้ายไปคอลัมน์ถัดไป
      const colIndex = columns.findIndex((c) => c.id === colId);
      if (e.shiftKey) {
        if (colIndex > 0) {
          setEditingCell({ rowId, colId: columns[colIndex - 1].id });
        }
      } else {
        if (colIndex < columns.length - 1) {
          setEditingCell({ rowId, colId: columns[colIndex + 1].id });
        }
      }
    } else if (e.key === "Escape") {
      setEditingCell(null);
    }
  }, [rows, columns]);

  const updateHeader = useCallback((colId, value) => {
    setColumns((prev) =>
      prev.map((col) => (col.id === colId ? { ...col, name: value } : col))
    );
  }, []);

  const updateColumnWidth = useCallback((colId, newWidth) => {
    setColumns((prev) =>
      prev.map((col) => (col.id === colId ? { ...col, width: newWidth } : col))
    );
  }, []);

  const addRow = useCallback((afterRowId = null) => {
    const newRow = { id: generateId() };
    // ใช้ state ปัจจุบันไม่ได้ใน callback ถ้าจะใช้ columns ล่าสุด
    // แต่ columns ไม่ค่อยเปลี่ยนบ่อย และเราใช้ functional update for rows ได้
    // แต่เราต้องการ keys จาก columns... เราต้อง access columns state.
    // เพื่อความง่าย เราจะ pass columns เข้าไป หรือใช้ setter pattern ที่ซับซ้อนขึ้น
    // ในที่นี้ reference columns จาก closure จะเป็นค่า ณ เวลา render. 
    // เพื่อความชัวร์ เราสร้าง row structure จาก columns ล่าสุดใน state ดีกว่า แต่นี่เป็น hook
    // เราจะใช้ functional update ที่ access columns ไม่ได้ง่ายๆ
    // ดังนั้นเรายอมรับ dependency 'columns'
    setRows((prevRows) => {
      // Note: This relies on 'columns' being fresh or we handle it differently.
      // A cleaner way: just init with basic object and let UI handle missing keys or
      // pass columns to this function.
      // Let's refactor: addRow logic usually needs current schema.
      const row = { id: generateId() };
       // To be safe regarding closure staleness, we might just init keys lazily or
       // we accept that addRow recreates when columns change.
       return afterRowId
        ? [
            ...prevRows.slice(0, prevRows.findIndex(r => r.id === afterRowId) + 1),
            row,
            ...prevRows.slice(prevRows.findIndex(r => r.id === afterRowId) + 1)
          ]
        : [...prevRows, row];
    });
  }, []);

  const deleteRow = useCallback((rowId) => {
    setRows((prev) => prev.filter((row) => row.id !== rowId));
    setSelectedRow((prev) => (prev === rowId ? null : prev));
  }, []);

  const duplicateRow = useCallback((rowId) => {
    setRows((prev) => {
      const rowToDuplicate = prev.find((r) => r.id === rowId);
      if (!rowToDuplicate) return prev;
      
      const newRow = { ...rowToDuplicate, id: generateId() };
      const index = prev.findIndex((r) => r.id === rowId);
      const newRows = [...prev];
      newRows.splice(index + 1, 0, newRow);
      return newRows;
    });
  }, []);

  const addColumn = useCallback((targetColId = null, position = "after") => {
    const newColId = generateId();
    const newColumn = {
      id: newColId,
      name: "คอลัมน์ใหม่",
      width: 140,
      align: "left",
    };

    setColumns((prev) => {
      if (targetColId) {
        const index = prev.findIndex((c) => c.id === targetColId);
        const newCols = [...prev];
        const insertIndex = position === "after" ? index + 1 : index;
        newCols.splice(insertIndex, 0, newColumn);
        return newCols;
      }
      return [...prev, newColumn];
    });

    setRows((prev) => prev.map((row) => ({ ...row, [newColId]: "" })));
  }, []);

  const deleteColumn = useCallback((colId) => {
    setColumns((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((col) => col.id !== colId);
    });
    // Cleanup rows data
    setRows((prev) => 
        prev.map(row => {
            const newRow = {...row};
            delete newRow[colId];
            return newRow;
        })
    );
  }, []);

  const clearAll = useCallback(() => {
    if (confirm("คุณต้องการล้างข้อมูลทั้งหมดหรือไม่?")) {
      setRows((prev) =>
        prev.map((row) => {
          // Keep ID, reset others. We need columns to know what keys to reset?
          // Actually just clearing known keys or making it empty object with id is enough
          // if rendering handles undefined safely (which it does: row[col.id] || "")
          return { id: row.id };
        })
      );
    }
  }, []);

  const resetTable = useCallback(() => {
    if (confirm("คุณต้องการรีเซ็ตตารางกลับเป็นค่าเริ่มต้นหรือไม่?")) {
      setColumns(initialColumns);
      setRows(initialRows);
      setEditingCell(null);
      setEditingHeader(null);
      setSelectedRow(null);
    }
  }, []);

  return {
    columns,
    rows,
    editingCell,
    editingHeader,
    contextMenu,
    selectedRow,
    setEditingCell,
    setEditingHeader,
    setContextMenu,
    setSelectedRow,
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
    setRows, // Exposed for special cases if needed
  };
}
