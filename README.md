# EcoZy - Hệ Sinh Thái Thu Gom & Phân Loại Rác Tái Chế

Dự án được trích xuất trực tiếp từ thiết kế Figma: **EcoZy (Node 412:2)**.

## 🌟 Tính năng chính (Dựa trên Figma)
1. **Trang chủ Hộ gia đình (`008`)**:
   - Header hiển thị người dùng: `Chào Lê Thị Nhật Vy 🌿`, vị trí `24 Nguyễn Thị Minh Khai, Hải Châu`.
   - Ví số dư `Eco-Coins` (+850 điểm từ lần thu gom gần nhất).
   - Chỉ số trực quan: `Đã tái chế 32,5 kg` & `08 lượt thu gom`.
   - Nút gọi Ve Ve đặt lịch thu gom tận nơi.
   - Thẻ ưu đãi đổi voucher: Lá Coffee, EcoLife,...
   - Mẹo xanh phân loại rác mỗi ngày.
2. **AI Quét rác thông minh (`012` - `014`)**:
   - Khung camera quét vật liệu và AI phân loại thời gian thực.
   - Phân loại PET, nhôm, giấy, thủy tinh và tính toán lượng giảm thải CO₂ cùng điểm thưởng Eco-Coins.
3. **Lịch sử thu gom Ve Ve (`011`, `018`)**:
   - Xem hành trình và trạng thái các đơn gom rác.
4. **Cửa hàng Đổi Thưởng Xanh (`010`)**:
   - Đổi điểm Eco-Coins lấy voucher cà phê, xe điện, siêu thị xanh.

---

## 🚀 Khởi chạy cực nhanh bằng Docker Compose

Dự án đã được đóng gói toàn bộ vào Docker để giữ máy host sạch sẽ và dễ dàng chạy trên bất kỳ máy nào:

```bash
docker compose up --build -d
```

- **Backend API & Database SQLite**: `http://localhost:5000`
  - Health check: `http://localhost:5000/health`
  - API User: `http://localhost:5000/api/user/profile`
  - API Materials: `http://localhost:5000/api/materials`
- **React Native Web Preview**: `http://localhost:19006`

Docker Compose tự giữ database SQLite trong volume `backend_data`. Yêu cầu môi trường:
- Docker Desktop đang chạy.
- Cổng `5000`, `8081`, `19006` chưa bị ứng dụng khác sử dụng.

Kiểm tra container:
```bash
docker compose ps
```

Xem log nếu cần:
```bash
docker compose logs backend mobile --tail=100
```

Để dừng ứng dụng:
```bash
docker compose down
```

---

## 📱 Chạy trực tiếp qua Expo CLI (Nếu không dùng Docker)

### 1. Khởi chạy Backend
```bash
cd backend
npm install
npm start
```

### 2. Khởi chạy React Native
```bash
cd mobile
npm install
npm start
```
Quét mã QR bằng ứng dụng **Expo Go** trên điện thoại iOS / Android để trải nghiệm native!

