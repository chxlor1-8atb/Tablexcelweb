# 📊 คอมโพเนนต์ตาราง Excel (Excel-like Table Component)

โปรเจกต์นี้เป็น Web Application ที่สร้างด้วย **Next.js (App Router)** เพื่อจำลองการทำงานของตารางคล้าย Excel ที่มีความสามารถครบครัน ทั้งการแก้ไขข้อมูลแบบ Inline, การจัดการแถว/คอลัมน์, และการ Export ข้อมูล โดยเน้นดีไซน์ที่สะอาดตา สวยงาม (Claude-inspired Design) และใช้งานง่าย

## ✨ ฟีเจอร์หลัก (Key Features)

### 1. การจัดการข้อมูล (Data Manipulation)

- **Inline Editing**: คลิกที่เซลล์หรือหัวตารางเพื่อแก้ไขข้อมูลได้ทันที (เหมือน Excel)
- **Navigation**: รองรับการใช้ปุ่มลูกศร, Tab, Enter และ Shift+Tab ในการเลื่อนตำแหน่งเซลล์
- **Auto-expansion**: เมื่อกด Enter ที่แถวสุดท้าย หรือ Tab ที่คอลัมน์สุดท้าย จะสร้างขอบเขตใหม่ให้อัตโนมัติ (ตาม Logic ที่ตั้งไว้)

### 2. โครงสร้างตาราง (Table Structure)

- **Dynamic Rows**: เพิ่ม, ลบ, และทำซ้ำ (Duplicate) แถวได้
- **Dynamic Columns**: เพิ่มคอลัมน์ (ซ้าย/ขวา), ลบ, และแก้ไขชื่อคอลัมน์ได้
- **Resizable Columns**: ปรับความกว้างของคอลัมน์ได้ด้วยการลาก (Drag & Drop)
- **Row Numbers**: มีเลขลำดับแถวรันอัตโนมัติด้านซ้ายมือ

### 3. ส่วนติดต่อผู้ใช้ (User Interface)

- **Context Menu**: คลิกขวาที่แถว หรือ หัวคอลัมน์ เพื่อเรียกเมนูลัด (เพิ่ม/ลบ/แก้ไข)
- **Toolbar**: แถบเครื่องมือสำหรับ Export JSON, ล้างข้อมูล, และรีเซ็ตตาราง
- **Modern Design**: ใช้โทนสีสบายตา สไตล์ Minimal Clean (Claude Style) พร้อมฟอนต์ "Noto Sans Thai" รองรับภาษาไทยสมบูรณ์แบบ
- **Interactive**: มี Hover effects, Focus states และ Animations นุ่มนวล
- **Smart Formatting**: รองรับการจัดระเบียบข้อมูล (Left/Center/Right) ตามชนิดข้อมูล และแสดงผลวันที่ในรูปแบบภาษาไทย (เช่น 15 ม.ค. 2567) อัตโนมัติ

### 4. Advanced Features

- **Empty State**: ระบบจัดการเมื่อข้อมูลถูกลบหมด จะมีปุ่มให้สร้างแถวแรกใหม่ได้ง่ายๆ
- **JSON Export**: สามารถส่งออกข้อมูลในตารางเป็นไฟล์ `.json` ได้

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Runtime**: Node.js
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Library**: [React 18](https://react.dev/)
- **Icons**: [Lucide React](https://lucide.dev/) (สำหรับไอคอนที่สวยงามและเบา)
- **Font**: [Google Fonts](https://fonts.google.com/) (Noto Sans Thai)
- **Styling**: Pure CSS (CSS Variables & Modules)

---

## 🚀 การติดตั้งและเริ่มใช้งาน (Installation)

ทำตามขั้นตอนด้านล่างเพื่อรันโปรเจกต์นี้ในเครื่องของคุณ:

### 1. เตรียมโปรเจกต์

ตรวจสอบว่าคุณมี Node.js ติดตั้งอยู่ (แนะนำเวอร์ชัน 18 ขึ้นไป)

### 2. ติดตั้ง Dependencies

รันคำสั่งต่อไปนี้ใน Terminal เพื่อติดตั้งแพ็กเกจที่จำเป็น:

```bash
npm install
```

_แพ็กเกจหลักที่สำคัญใน `package.json`:_

- `next`
- `react`
- `react-dom`
- `lucide-react`

### 3. รันโปรเจกต์ (Development Mode)

```bash
npm run dev
```

เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

---

## 📂 โครงสร้างโปรเจกต์ (Project Structure)

```
/
├── app/
│   ├── globals.css        # ไฟล์ CSS หลัก รวม Design System, Variables และ Styles ทั้งหมด
│   ├── layout.jsx         # Root Layout ตั้งค่า Font (Noto Sans Thai) และ HTML Structure
│   └── page.jsx           # หน้าหลัก (Home Page) เรียกใช้ component ตาราง
├── components/
│   └── ExcelTable.jsx     # หัวใจสำคัญ! โค้ด Logic และ UI ทั้งหมดของตารางอยู่ในนี้
├── public/                # ไฟล์ Static assets (รูปภาพ, ไอคอน)
├── next.config.js         # การตั้งค่า Next.js
└── package.json           # ข้อมูลโปรเจกต์และ Dependencies
```

---

## 📖 คู่มือการสร้าง (How It Works)

หากคุณต้องการสร้างระบบนี้ขึ้นมาใหม่ นี่คือแนวคิดสำคัญ (Core Concepts) ที่ใช้ใน `ExcelTable.jsx`:

### 1. State Management

เราใช้ `useState` ในการเก็บข้อมูลหลัก:

```javascript
const [columns, setColumns] = useState(initialColumns); // เก็บ array ของคอลัมน์ (id, name, width)
const [rows, setRows] = useState(initialRows); // เก็บ array ของข้อมูลแถว
const [editingCell, setEditingCell] = useState(null); // เก็บตำแหน่งเซลล์ที่กำลังแก้ไข { rowId, colId }
```

### 2. การสร้าง Unique ID

เพื่อให้ React render ข้อมูลได้อย่างถูกต้องในการ เพิ่ม/ลบ เราใช้ฟังก์ชัน `generateId` สร้าง key ที่ไม่ซ้ำกันเสมอ แทนการใช้ index:

```javascript
const generateId = () =>
  `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
```

### 3. ระบบ Context Menu (คลิกขวา)

เราใช้ Event `onContextMenu` เพื่อดักจับการคลิกขวา ป้องกันเมนู browser เดิม (`e.preventDefault()`) และแสดงเมนูของเราเองตามตำแหน่งเมาส์ (`e.clientX`, `e.clientY`):

```javascript
// ตัวอย่าง JSX
<tr onContextMenu={(e) => handleContextMenu(e, "row", row.id)}>...</tr>
```

### 4. การจัดการ CSS (ใน globals.css)

ใช้ **CSS Variables** เพื่อควบคุมธีมสีทั้งระบบ ทำให้แก้ไข Design ได้ง่ายมากในที่เดียว:

```css
:root {
  --bg-primary: #fcfbf9;
  --accent-terracotta: #d97757; /* เปลี่ยนสีหลักของเว็บได้ที่นี่ */
  --font-sans: "Noto Sans Thai", ...;
  /* ... */
}
```

---

## 📝 การปรับแต่ง (Customization)

### การเปลี่ยนธีมสี

เข้าไปที่ไฟล์ `app/globals.css` และแก้ไขค่าสีในส่วน `:root` ด้านบนสุด

### การเพิ่มฟีเจอร์ใหม่

- **ประเภทข้อมูล (Data Types)**: รองรับ `type: 'date'` สำหรับคอลัมน์วันที่ ซึ่งจะมี Date Picker และจัดรูปแบบวันที่ไทยให้อัตโนมัติ
- **การจัดตำแหน่ง (Alignment)**: สามารถกำหนด `align: 'left' | 'center' | 'right'` ในการตั้งค่าคอลัมน์ได้
- **เชื่อมต่อ Database**: ปัจจุบันข้อมูลเก็บใน State (หายเมื่อรีเฟรช) คุณสามารถเพิ่ม `useEffect` เพื่อ fetch ข้อมูลจาก API หรือบันทึกข้อมูลกลับไปยัง Server ได้

---

สร้างโดย: **Antigravity Agent** 🤖
สำหรับ: Excel-like Component Project
