# Sống Khỏe Mỗi Ngày cùng Xuân

Landing page React + Vite + Tailwind cho website tư vấn thực phẩm bổ sung.

## Chạy project

```bash
npm install
npm run dev
```

Sau đó mở URL Vite hiển thị, thường là:

```text
http://localhost:5173/
```

## Build production

```bash
npm run build
```

## Thay ảnh sản phẩm thật

Đặt ảnh vào thư mục:

```text
public/products/
```

Tên file ảnh đang được map trong:

```text
src/data/products.js
```

Ví dụ:

```text
public/products/evening-primrose-oil.jpg
public/products/liposomal-glutathione.jpg
public/products/omega-3.jpg
```

Nếu chưa có ảnh hoặc ảnh lỗi, website tự hiển thị mockup fallback.
