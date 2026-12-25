# Mini Approval (Internal Leave & Approval System)

Dự án thực hành Fullstack 7 ngày mô phỏng một module Groupware nội bộ (xin nghỉ phép & phê duyệt đơn).

## Cấu trúc dự án

```text
mini-approval/
├── backend/    # Node.js + Express + TypeScript + Prisma (SQLite local)
└── frontend/   # React + Vite + TypeScript
```

## Cách chạy (Ngày 1)

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npm run dev
```
Kiểm tra: mở `http://localhost:4000/api/health` → trả về `{ "status": "ok", "database": "connected" }`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Mở `http://localhost:5173` để xem trạng thái kết nối với Backend.

## Lộ trình 7 ngày
- [x] **Ngày 1:** Tạo repo, Git workflow, BE `/api/health` kết nối DB, FE skeleton gọi BE.
- [ ] **Ngày 2:** Schema `users` & `leave_requests`, seed data, Auth (`POST /api/auth/login`, `GET /api/auth/me`).
- [ ] **Ngày 3:** API CRUD + duyệt đơn (`GET/POST /api/requests`, `cancel`, `review`) + phân quyền role.
- [ ] **Ngày 4:** FE Router, AuthContext, trang `/login` và bảng `/requests` (loading/empty/error).
- [ ] **Ngày 5:** FE Form tạo đơn, nút Hủy đơn và trang `/approvals` cho Manager.
- [ ] **Ngày 6:** Unit/Integration test API + Swagger docs (`/docs`) + chuẩn hóa error format.
- [ ] **Ngày 7:** Dockerize (MySQL + BE + FE) và hoàn thiện tài liệu.
