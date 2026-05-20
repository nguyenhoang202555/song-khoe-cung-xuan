# Sống Khỏe Mỗi Ngày cùng Xuân

Website landing page bán thực phẩm bổ sung được xây dựng bằng React + Vite + Tailwind CSS.

## Yêu cầu trước khi chạy

Cài Node.js trên MacBook. Sau khi cài xong, kiểm tra bằng lệnh:

```bash
node -v
npm -v
```

## Cài đặt project lần đầu

Mở Terminal tại thư mục project rồi chạy:

```bash
npm install
```

Lệnh này sẽ cài các thư viện cần thiết vào thư mục `node_modules`.

## Chạy website để phát triển

```bash
npm run dev
```

Sau khi chạy, Vite sẽ hiển thị một link local, thường là:

```text
http://localhost:5173/
```

Nếu cổng `5173` đang bận, Vite có thể tự chuyển sang cổng khác như `5174`, `5175`.

## Build website

Trước khi deploy hoặc kiểm tra lỗi production, chạy:

```bash
npm run build
```

Nếu build thành công, Vite sẽ tạo thư mục `dist`.

## Thêm ảnh sản phẩm thật

Đặt ảnh sản phẩm vào thư mục:

```text
public/products/
```

Tên ảnh nên:

- viết thường
- không dấu
- không khoảng trắng
- dùng dấu gạch ngang `-`
- dùng đuôi `.jpg`

Ví dụ:

```text
public/products/omega-3.jpg
```

## Danh sách tên ảnh cần đặt

Các ảnh sản phẩm đang được map trong `src/data/products.js`:

```text
evening-primrose-oil.jpg
liposomal-glutathione.jpg
dong-trung-ha-thao-nghe.jpg
omega-3.jpg
vitamin-d3.jpg
multi-vitamin.jpg
immune-support.jpg
collagen-beauty.jpg
gh-creation-ex-plus.jpg
cao-gam.jpg
kem-dha.jpg
```

Đường dẫn đầy đủ tương ứng:

```text
public/products/evening-primrose-oil.jpg
public/products/liposomal-glutathione.jpg
public/products/dong-trung-ha-thao-nghe.jpg
public/products/omega-3.jpg
public/products/vitamin-d3.jpg
public/products/multi-vitamin.jpg
public/products/immune-support.jpg
public/products/collagen-beauty.jpg
public/products/gh-creation-ex-plus.jpg
public/products/cao-gam.jpg
public/products/kem-dha.jpg
```

Nếu ảnh chưa có hoặc ảnh bị lỗi, website sẽ tự hiển thị mockup sản phẩm thay thế.

## Sửa thông tin sản phẩm

Danh sách sản phẩm nằm tại:

```text
src/data/products.js
```

Mỗi sản phẩm có các thông tin chính:

- `name`: tên sản phẩm
- `category`: nhóm sản phẩm
- `shortDescription`: mô tả ngắn
- `benefits`: 3 lợi ích hiển thị trên card
- `price`: giá tham khảo
- `priceNote`: ghi chú giá
- `image`: đường dẫn ảnh trong `public/products`

## Thông tin liên hệ đang dùng

```text
Hotline: 0395 051 339
Zalo: 0395051339
Email: songkhoemoingay.xuan@gmail.com
```

Các nút liên hệ đang dùng:

```text
tel:0395051339
https://zalo.me/0395051339
```
