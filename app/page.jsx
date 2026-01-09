"use client";

import ExcelTable from "@/components/ExcelTable";

export default function Home() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">📊 คอมโพเนนต์ตาราง Excel</h1>
        <p className="app-subtitle">
          แก้ไขตารางได้ทุกส่วน - คลิกเพื่อแก้ไข Cell, เพิ่ม/ลบ Row และ Column
        </p>
      </header>

      <ExcelTable />
    </div>
  );
}
