import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';

const screens = {
  '076': { group: 'TRẠM TÁI CHẾ • Đăng nhập trạm', title: 'Cổng vận hành EcoZy', badge: 'QUẢN TRỊ & TRẠM TÁI CHẾ', hero: 'Minh bạch từng kg.\nKết nối từng hành trình.', subtitle: 'Quản lý dữ liệu thu gom và vận hành trạm.', fields: [['Mã trạm / Tổ chức', 'ECO-DN'], ['Email công việc', 'nguyenthaison@ecozy.vn'], ['Mật khẩu', '••••••••••']], notice: 'Chỉ dành cho nhân sự được cấp quyền. Các thao tác quản trị sẽ được lưu nhật ký.', primary: 'Đăng nhập hệ thống', next: '078', secondary: 'Quên mật khẩu?', secondaryNext: '077' },
  '077': { group: 'TRẠM TÁI CHẾ • Quên mật khẩu', title: 'Khôi phục truy cập trạm', hero: 'Bảo vệ quyền vận hành', subtitle: 'Nhập email công việc để nhận liên kết đặt lại mật khẩu an toàn.', fields: [['Email được cấp quyền', 'nguyenthaison@ecozy.vn'], ['Mã trạm', 'ECO-DN']], rows: [['1', 'Xác nhận email và mã trạm'], ['2', 'Mở liên kết trong email'], ['3', 'Tạo mật khẩu mới']], notice: 'Liên kết có hiệu lực 15 phút. Nếu không nhận email, liên hệ quản trị tổ chức để kiểm tra quyền truy cập.', primary: 'Gửi liên kết khôi phục', next: '076', secondary: 'Quay lại đăng nhập', secondaryNext: '076' },
  '078': { group: 'TRẠM TÁI CHẾ • Bảng điều hành', title: 'Tổng quan hệ sinh thái', chips: ['Hôm nay', 'Tuần này', 'Tháng này'], quick: [['Giám sát Ve Ve', '079'], ['Tỷ lệ tái chế', '080'], ['Thống kê tăng trưởng', '081']], hero: '2.480 kg', subtitle: 'Tổng rác tiếp nhận hôm nay • ↑ 12,8% so với hôm qua', chart: [78, 60, 42], rows: [['Nhựa • 45%', '1.116 kg'], ['Giấy • 35%', '868 kg'], ['Kim loại • 20%', '496 kg'], ['Đơn hoàn tất', '186'], ['Trạm tiếp nhận', '08']], footer: 'Dữ liệu minh họa • Tổng hợp từ phiếu nhập đã xác nhận lúc 10:30, 25/10/2026.', nav: true, navActive: 'overview' },
  '079': { group: 'TRẠM TÁI CHẾ • Giám sát Ve Ve', title: 'Đội ngũ đang hoạt động', hero: '42 trực tuyến • 28 đang thu gom', map: true, chips: ['Tất cả', 'Đang gom', 'Đến trạm'], section: 'Ve Ve trong khu vực', rows: [['Lê Thị Nhật Vy • VV-0032 · Đến trạm', 'Hải Châu • 28,5 kg • Cập nhật 10:10'], ['Lê Thị Nhật Vy • VV-0041 · Đang gom', 'Thanh Khê • 12,0 kg • Cập nhật 10:09']], notice: 'Vị trí hiển thị tại thời điểm cập nhật, chỉ dành cho điều phối vận hành.', primary: 'Điều phối xe khu vực', next: '085', nav: true, navActive: 'overview' },
  '080': { group: 'TRẠM TÁI CHẾ • Tỷ lệ tái chế', title: 'Vòng đời của nhựa', chips: ['Tháng 10', 'Tất cả trạm'], badge: 'TỶ LỆ NHỰA CHUYỂN TÁI CHẾ', hero: '82,4%', subtitle: '↑ 6,2 điểm % so với tháng 9', chart: [65, 70, 76, 82], section: 'Tỷ lệ theo tuần', rows: [['Nhựa đầu vào', '12.500 kg'], ['Đã chuyển tái chế', '10.300 kg'], ['Đang phân loại / tồn', '2.200 kg'], ['Mục tiêu tháng', '82,4% / 90%']], notice: 'Tỷ lệ = nhựa đã chuyển tái chế / tổng nhựa đầu vào trong cùng kỳ.', nav: true, navActive: 'overview' },
  '081': { group: 'TRẠM TÁI CHẾ • Phân tích hệ sinh thái', title: 'Tăng trưởng vòng xanh', chips: ['6 tháng', '12 tháng', 'Xuất báo cáo'], rows: [['Hộ gia đình', '12.480 • ↑ 18,5% so với kỳ trước'], ['Ve Ve', '186 • ↑ 24 đối tác mới']], chart: [32, 48, 55, 70, 86, 94], section: 'Hộ gia đình mới', rows2: [['Tỷ lệ đặt gom lại', '68,2%'], ['Đơn hoàn thành', '94,6%'], ['Khối lượng mỗi hộ', '8,2 kg / tháng']], badge: 'PHẠM VI: ĐÀ NẴNG', footer: 'Tổng hợp tài khoản và giao dịch được xác thực, đến 25/10/2026.', nav: true, navActive: 'overview' },
  '082': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Mạng lưới điểm thu', badge: 'GIAI ĐOẠN 2 • THÙNG RÁC IoT', chips: ['Tất cả · 24', 'Đầy · 4', 'Trống · 20'], quick: [['Lịch sử dọn dẹp', '086'], ['Thêm điểm thu', '087'], ['Xem 4 cảnh báo', '084']], map: true, rows: [['Cần thu gom', '04 • Xem 4 cảnh báo'], ['Đang kết nối', '23/24'], ['ĐT-018 · Công viên 29/3', 'Đầy 92% • Nhựa • Cập nhật 10:28']], notice: 'Chấm đỏ: trên 85% • Chấm xanh: còn sức chứa. Số liệu cảm biến minh họa.', nav: true, navActive: 'points' },
  '083': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Điểm thu Công viên 29/3', badge: 'GIAI ĐOẠN 2 • ĐT-018', map: true, hero: 'Mức đầy hiện tại • 92%', rows: [['Địa chỉ', 'Điện Biên Phủ, Thanh Khê, Đà Nẵng'], ['Vật liệu tiếp nhận', 'Nhựa PET'], ['Sức chứa tối đa', '120 kg'], ['Pin cảm biến', '86%'], ['Nhiệt độ', '31°C'], ['Lần gom gần nhất', '24/10 • 16:30'], ['Tín hiệu cuối', '25/10 • 10:28'], ['Kết nối', 'Ổn định']], primary: 'Điều phối thu gom', next: '085', secondary: 'Quay lại mạng lưới', secondaryNext: '082' },
  '084': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Cảnh báo cần xử lý', badge: 'GIAI ĐOẠN 2 • 4 ĐIỂM GẦN ĐẦY', notice: '2 điểm trên 95% cần ưu tiên điều phối để tránh quá tải trong giờ cao điểm.', chips: ['Chưa xử lý · 4', 'Đã điều phối', 'Đã xử lý'], section: 'Ưu tiên cao', rows: [['ĐT-007 · Chợ Hàn · 98%', 'Giấy • Cảm biến lúc 10:30'], ['ĐT-012 · Cầu Rồng · 96%', 'Nhựa • Cảm biến lúc 10:29']], section2: 'Cần thu gom sớm', rows2: [['ĐT-018 · Công viên 29/3 · 92%', 'Nhựa • 10:28'], ['ĐT-021 · Hùng Vương · 88%', 'Kim loại • 10:28']], primary: 'Điều phối xe khu vực', next: '085', nav: true, navActive: 'points' },
  '085': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Điều phối xe khu vực', badge: 'GIAI ĐOẠN 2 • ƯU TIÊN ĐIỂM ĐẦY', map: true, fields: [['Đội xe được phân công', 'Xe tải 51D-284.16 • Lê Quốc Bảo   ⌄'], ['Thời gian bắt đầu', 'Hôm nay, 11:00']], section: 'Lộ trình đề xuất • 3 điểm', rows: [['Điểm 1', 'Chợ Hàn • 98%'], ['Điểm 2', 'Cầu Rồng • 96%'], ['Điểm 3', 'Công viên 29/3 • 92%'], ['Tổng hành trình', '6,8 km • 42 phút']], notice: 'Tải dự kiến 286 / 500 kg. Tài xế sẽ nhận thông báo và xác nhận lộ trình.', primary: 'Gửi lệnh điều phối', next: '086', secondary: 'Quay lại điểm thu', secondaryNext: '082' },
  '086': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Nhật ký dọn điểm thu', badge: 'GIAI ĐOẠN 2 • NHẬT KÝ ĐỐI SOÁT', chips: ['Hôm nay', 'Điểm thu', 'Đội xe'], hero: '18 điểm đã dọn • 684 kg', section: 'ĐT-018 · Công viên 29/3 • HOÀN THÀNH', rows: [['Thời gian', '24/10 • 16:30'], ['Người thực hiện', 'Lê Quốc Bảo'], ['Khối lượng thực tế', '98,5 kg'], ['Mức đầy sau dọn', '4%']], rows2: [['ĐT-007 · Chợ Hàn', '24/10 • 15:10 • 112,0 kg • Xem ảnh'], ['ĐT-012 · Cầu Rồng', '24/10 • 14:20 • 86,0 kg • Xem ảnh']], footer: 'Mỗi lượt hoàn tất có ảnh và khối lượng xác nhận.', nav: true, navActive: 'points' },
  '087': { group: 'TRẠM TÁI CHẾ • IoT • Giai đoạn 2', title: 'Thêm điểm thu mới', badge: 'GIAI ĐOẠN 2 • CẤU HÌNH CẢM BIẾN', fields: [['Tên điểm thu', 'Điểm xanh Hùng Vương'], ['Địa chỉ', '112 Hùng Vương, Hải Châu, Đà Nẵng']], map: true, chips: ['Nhựa PET', 'Giấy', 'Kim loại'], rows: [['Sức chứa', '120 kg'], ['Mã cảm biến', 'IOT-DN-024']], notice: 'Ngưỡng cảnh báo mặc định 85%. Điểm mới sẽ hiển thị sau khi cảm biến kết nối thành công.', primary: 'Tạo điểm thu', next: '082', secondary: 'Quay lại', secondaryNext: '082' },
  '088': { group: 'TRẠM TÁI CHẾ • Nhập kho • 1/4', title: 'Quét mã nhận bàn giao', badge: 'TRẠM ECO-DN • PHIÊN NHẬN 10:30', qr: true, hero: 'Đưa mã QR vào khung', rows: [['Mã chuyến xe', 'CX-0256'], ['Ve Ve', 'VV-0032 • CX-0256']], notice: 'Quét mã từ ứng dụng Ve Ve để liên kết đúng người bàn giao và danh sách đơn nguồn.', primary: 'Xác nhận mã chuyến xe', next: '089', secondary: 'Quay lại', secondaryNext: '092' },
  '089': { group: 'TRẠM TÁI CHẾ • Nhập kho • 2/4', title: 'Phân loại đầu vào', avatar: 'TS', profile: 'Lê Thị Nhật Vy • Ve Ve • 4,9 ★ • 328 chuyến', badge: 'CHUYẾN CX-0256 • 5 KIỆN', subtitle: 'Đối chiếu vật liệu thực nhận theo từng kiện.', rows: [['Nhựa PET · 12,5 kg', '2 túi • Trong, sạch • Nhóm 01'], ['Giấy & carton · 13,0 kg', '2 kiện • Khô • Đã gấp phẳng'], ['Lon nhôm · 3,0 kg', '1 túi • Đã ép dẹt']], fields: [['Chất lượng sơ bộ', 'Đạt • Tạp chất dưới 2%   ⌄']], notice: 'Nếu sai nhóm vật liệu, hãy chỉnh trước khi xác nhận khối lượng. Giữ lại ảnh kiện để đối soát.', primary: 'Tiếp tục cân nhập kho', next: '090', secondary: 'Quay lại', secondaryNext: '088' },
  '090': { group: 'TRẠM TÁI CHẾ • Nhập kho • 3/4', title: 'Xác nhận số cân nhập', badge: 'PHIẾU NHẬP NK-1025-056', fields: [['Nhựa PET thực nhận (kg)', '12,5'], ['Giấy & carton thực nhận (kg)', '13,0'], ['Lon nhôm thực nhận (kg)', '3,0']], rows: [['Tổng khối lượng cân', '28,5 kg'], ['Ve Ve khai báo', '28,5 kg'], ['Chênh lệch', '0,0 kg • Khớp'], ['Cân sử dụng', 'Cân điện tử DN-02']], notice: '☑ Nhân viên và Ve Ve đã đối chiếu số cân. Xác nhận sẽ cập nhật tồn kho của trạm.', footer: 'Người xác nhận: Lê Thị Hương • 25/10/2026, 10:30.', primary: 'Xác nhận nhập 28,5 kg', next: '091', secondary: 'Quay lại', secondaryNext: '089' },
  '091': { group: 'TRẠM TÁI CHẾ • Nhập kho • 4/4', title: 'Đối soát tiền & điểm', avatar: 'TS', profile: 'Lê Thị Nhật Vy • Ve Ve • 4,9 ★ • 328 chuyến', badge: 'NK-1025-056 • ĐÃ NHẬP 28,5 KG', hero: 'Hỗ trợ bàn giao tại trạm', rows: [['Phí vận chuyển chuyến', '12.000đ'], ['Điểm thưởng bàn giao', '285 Eco-Coins'], ['Ví nhận', 'Ve Ve • VV-0032'], ['Thu nhập thu gom', 'Đã cộng theo từng đơn']], fields: [['Ghi chú đối soát', 'Đủ 5 kiện, cân khớp số khai báo.']], notice: 'Khoản hỗ trợ chuyến này chưa được cộng. Xác nhận một lần để tránh ghi nhận trùng.', footer: 'Sau xác nhận, biên nhận sẽ được gửi đến Ve Ve và lưu trong lịch sử nhập kho.', primary: 'Xác nhận cộng 12.000đ & 285 điểm', next: '092' },
  '092': { group: 'TRẠM TÁI CHẾ • Nhật ký nhà máy', title: 'Sổ nhập kho', fields: [['Tìm phiếu nhập', 'Ve Ve / Mã phiếu, tên người bàn giao…']], chips: ['Hôm nay', 'Đã xác nhận', 'Chờ xử lý'], hero: '24 lượt nhập • 684 kg', quick: [['Nhận bàn giao mới', '088'], ['Báo cáo chất lượng', '093']], badge: 'ĐÃ XÁC NHẬN', rows: [['NK-1025-056 · Lê Thị Nhật Vy', '25/10 • 10:30 • Nhựa, giấy, lon • 28,5 kg • Người duyệt Lê Thị Hương'], ['NK-1025-055 · Đức Long', '10:15 • 32,0 kg • Đã đối soát'], ['NK-1025-054 · Lê Thị Nhật Vy', '09:50 • 24,5 kg • Đã đối soát']], nav: true, navActive: 'warehouse' },
  '093': { group: 'TRẠM TÁI CHẾ • Báo cáo nhập kho', title: 'Chất lượng vật liệu', chips: ['Tuần này', 'Trạm Hải Châu'], rows: [['Lô đạt chuẩn', '96,2% • ↑ 2,1 điểm %'], ['Tạp chất', '1,8% • Dưới ngưỡng 3%']], chart: [92, 94, 93, 97, 95, 98, 96], section: 'Lô đạt chuẩn theo ngày', section2: 'Cần theo dõi', rows2: [['Nhựa lẫn thực phẩm', '3 lô • 18,5 kg'], ['Giấy bị ẩm', '2 lô • 9,0 kg'], ['Đã yêu cầu phân loại lại', '5 / 5 lô']], notice: 'Báo cáo dựa trên kiểm tra đầu vào của trạm. Lô không đạt được lưu riêng để xử lý, không gộp vào vật liệu sạch.', nav: true, navActive: 'warehouse' },
  '094': { group: 'TRẠM TÁI CHẾ • Hệ thống', title: 'Quản lý hộ gia đình', fields: [['Tìm tài khoản', 'Tên, số điện thoại hoặc mã hộ…']], rows: [['Tài khoản', '12.480'], ['Mới trong tuần', '186']], section: 'Lối tắt nhanh', subtitle: 'Nhóm lối tắt dành cho quản trị hệ thống và đối tác Ve Ve.', quick: [['Quản lý Ve Ve', '095'], ['Kho voucher', '097'], ['Gửi thông báo', '099'], ['Cài đặt hệ thống', '100']], chips: ['Tất cả', 'Hoạt động', 'Tạm khóa'], section2: 'Thành viên gần đây', rows2: [['Lê Thị Nhật Vy · Hoạt động', 'HG-0128 • 0912 ••• 678 • Hải Châu'], ['Lê Thị Nhật Vy · Hoạt động', 'HG-0130 • 0903 ••• 281 • Thanh Khê'], ['Lê Thị Nhật Vy · Tạm khóa', 'HG-0136 • 0986 ••• 417 • Hải Châu']], notice: 'Thông tin liên hệ được che bớt theo quyền truy cập. Mọi thay đổi trạng thái đều lưu nhật ký.', nav: true, navActive: 'system' },
  '095': { group: 'TRẠM TÁI CHẾ • Hệ thống', title: 'Quản lý đối tác Ve Ve', rows: [['Đối tác', '186'], ['Chờ duyệt', '08']], fields: [['Tìm đối tác', 'Tên, mã Ve Ve hoặc số điện thoại…']], chips: ['Tất cả', 'Chờ duyệt · 8', 'Đã khóa'], section: 'Danh sách đối tác', rows2: [['Lê Thị Nhật Vy • VV-0032 · Đã duyệt', '4,9 ★ • Hải Châu • 328 đơn hoàn tất'], ['Lê Thị Nhật Vy • VV-0185 · Chờ duyệt', 'Gửi hồ sơ 25/10 • Sơn Trà'], ['Lê Thị Nhật Vy • VV-0041 · Đã duyệt', '4,8 ★ • Thanh Khê • 216 đơn hoàn tất']], badge: '8 HỒ SƠ CẦN KIỂM TRA TRONG HÔM NAY', footer: 'Chọn hồ sơ để kiểm tra CCCD, phương tiện và vùng hoạt động.', nav: true, navActive: 'system' },
  '096': { group: 'TRẠM TÁI CHẾ • Hệ thống', title: 'Xét duyệt tài khoản', avatar: 'TS', profile: 'Lê Thị Nhật Vy • VV-0185 • Đăng ký ngày 25/10/2026', badge: 'CHỜ XÉT DUYỆT', rows: [['CCCD & ảnh chân dung · Đạt', 'Đã đối chiếu, thông tin trùng khớp'], ['Phương tiện & khu vực · Đạt', 'Xe máy 43-S2 182.45 • Sơn Trà']], fields: [['Ghi chú xét duyệt', 'Giấy tờ rõ nét, đủ điều kiện hoạt động.']], secondary: 'Từ chối hồ sơ', notice: 'Từ chối hồ sơ sẽ yêu cầu nhập lý do và xác nhận trước khi thực hiện. Thao tác này chưa áp dụng ngay khi nhấn nút.', primary: 'Phê duyệt đối tác', next: '095' },
  '097': { group: 'TRẠM TÁI CHẾ • Quản lý voucher', title: 'Kho ưu đãi xanh', rows: [['Voucher đang mở', '24'], ['Lượt đổi tháng', '1.286']], chips: ['Đang phát hành', 'Sắp hết', 'Tạm dừng'], badge: 'ĐANG PHÁT HÀNH', hero: 'Lá Coffee · Giảm 30.000đ', rows2: [['Giá điểm', '1.200 Eco-Coins'], ['Số lượng còn', '128 / 500'], ['Hiệu lực đến', '06/11/2026'], ['GreenMart · Giảm 15%', 'Mở • 1.800 điểm • Còn 86 voucher'], ['Nhà Xanh · Túi vải', 'Sắp hết • 2.000 điểm • Còn 12 voucher']], primary: 'Chỉnh sửa ưu đãi', next: '098', secondary: 'Tạo chiến dịch đổi điểm', secondaryNext: '098', nav: true, navActive: 'system' },
  '098': { group: 'TRẠM TÁI CHẾ • Quản lý phần thưởng', title: 'Tạo chiến dịch đổi điểm', fields: [['Tên chiến dịch', 'Tháng 11 • Đổi xanh nhận quà'], ['Thời gian diễn ra', '01/11/2026 – 30/11/2026'], ['Ưu đãi áp dụng', 'Lá Coffee · Giảm 30.000đ   ⌄'], ['Điểm đổi / Số lượng', '1.000 Eco-Coins   /   300 voucher']], section: 'Đối tượng tham gia', chips: ['Tất cả hộ', 'Thành viên mới', 'Cấp 3 trở lên'], rows: [['Ngân sách điểm tối đa', '300.000 Eco-Coins'], ['Giới hạn mỗi thành viên', '1 voucher / chiến dịch']], notice: 'Chiến dịch được mở tự động theo lịch. Nội dung cần được kiểm tra trước khi phát hành.', primary: 'Lưu & lên lịch chiến dịch', next: '097', secondary: 'Quay lại kho ưu đãi', secondaryNext: '097' },
  '099': { group: 'TRẠM TÁI CHẾ • Truyền thông hệ thống', title: 'Gửi thông báo đẩy', chips: ['Hộ gia đình', 'Ve Ve', 'Tất cả'], fields: [['Tiêu đề thông báo', 'Cuối tuần, gom xanh nhận quà'], ['Nội dung', 'Đặt lịch thu gom từ 5 kg và khám phá ưu đãi mới tại Chợ quà xanh của EcoZy.'], ['Trang đích khi chạm', 'Chợ quà xanh   ⌄']], section: 'XEM TRƯỚC THÔNG BÁO', hero: 'EcoZy • Bây giờ\nCuối tuần, gom xanh nhận quà\nĐặt lịch thu gom từ 5 kg và khám phá ưu đãi mới tại Chợ quà xanh của EcoZy.', rows: [['Lịch gửi', '26/10/2026 • 08:00']], footer: 'Dự kiến 8.240 người đã cho phép nhận ưu đãi.', primary: 'Lên lịch gửi thông báo', next: '094' },
  '100': { group: 'TRẠM TÁI CHẾ • Quản trị tổ chức', title: 'Cài đặt hệ thống', badge: 'ECO-DN • QUẢN TRỊ TRẠM', hero: 'Trạm tái chế Hải Châu', subtitle: 'Lê Thị Hương • Quyền quản lý vận hành', rows: [['Giờ tiếp nhận', '07:00–18:00 • Thứ 2–Chủ nhật'], ['Ngưỡng cảnh báo thùng đầy', '85% sức chứa   ⌄'], ['Xác thực hai bước', 'Bắt buộc với tài khoản quản trị'], ['Tự động đồng bộ IoT', 'Chu kỳ 5 phút • Giai đoạn 2'], ['Báo cáo qua email', 'Gửi tổng hợp lúc 18:30 mỗi ngày'], ['Phân quyền & nhật ký', '8 tài khoản • Kiểm tra hoạt động hệ thống']], notice: 'Thay đổi cấu hình được ghi nhận theo tài khoản quản trị và thời gian thực hiện.', primary: 'Lưu cấu hình', next: '078', secondary: 'Quay lại tổng quan', secondaryNext: '078', nav: true, navActive: 'system' },
};

const mainScreens = new Set(['078', '079', '080', '081', '082', '084', '086', '092', '093', '094', '095', '097', '100']);
const backTargets = { '077': '076', '083': '082', '085': '084', '087': '082', '088': '092', '089': '088', '090': '089', '091': '090', '096': '095', '098': '097', '099': '094', '100': '094' };

export default function AdminFlow({ onExit }) {
  const [screen, setScreen] = useState('076');
  const [activeFilters, setActiveFilters] = useState({});
  const data = screens[screen];
  const isMain = mainScreens.has(screen);

  const navigate = (target) => {
    if (!target) return;
    if (screen === '100' && target === '076') {
      onExit?.();
      return;
    }
    setScreen(target);
  };

  const renderRow = ([label, detail], index) => (
    <TouchableOpacity key={`${label}-${index}`} style={styles.row} onPress={() => {
      if (label.includes('ĐT-018') || label.includes('Công viên 29/3')) navigate('083');
      else if (label.includes('ĐT-007') || label.includes('ĐT-012') || label.includes('Điều xe')) navigate('085');
      else if (label.includes('VV-0185')) navigate('096');
      else if (label.includes('NK-1025')) navigate('091');
      else if (label.includes('Lê Thị Nhật Vy') && screen === '095') navigate('096');
    }}>
      <View style={styles.rowText}><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowDetail}>{detail}</Text></View>
      <MaterialCommunityIcons name="chevron-right" size={19} color={THEME.colors.mint} />
    </TouchableOpacity>
  );

  const renderChips = (items) => (
    <View style={styles.chips}>{items.map((item, index) => {
      const key = `${screen}-${item}`;
      const selected = activeFilters[key] ?? index === 0;
      return <TouchableOpacity key={item} style={[styles.chip, selected && styles.chipSelected]} onPress={() => setActiveFilters((current) => ({ ...current, [key]: !selected }))}><Text style={[styles.chipText, selected && styles.chipTextSelected]}>{item}</Text></TouchableOpacity>;
    })}</View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.statusLine}><Text style={styles.time}>9:41</Text><Text style={styles.domain}>● vận hành.ecozy.vn</Text></View>
        <Text style={styles.context}>{screen} / {data.group}</Text>
        <Text style={styles.title}>{data.title}</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {backTargets[screen] ? <TouchableOpacity style={styles.backButton} onPress={() => navigate(backTargets[screen])}><MaterialCommunityIcons name="arrow-left" size={17} color={THEME.colors.mint} /><Text style={styles.backText}>Quay lại</Text></TouchableOpacity> : null}
        {data.badge ? <Text style={styles.badge}>{data.badge}</Text> : null}
        {data.hero ? <View style={[styles.hero, screen === '076' && styles.heroLarge]}><Text style={[styles.heroText, screen === '076' && styles.heroTextLarge]}>{data.hero}</Text>{data.amount ? <Text style={styles.heroAmount}>{data.amount}</Text> : null}</View> : null}
        {data.subtitle ? <Text style={styles.subtitle}>{data.subtitle}</Text> : null}
        {data.map ? <View style={styles.map}><View style={styles.roadA} /><View style={styles.roadB} /><MaterialCommunityIcons name="map-marker" size={30} color={THEME.colors.mint} /><Text style={styles.street}>Nguyễn Thị Minh Khai</Text><Text style={styles.city}>ĐÀ NẴNG</Text><Text style={styles.mapLegend}>● Đầy   ● Còn trống • Minh họa</Text></View> : null}
        {data.progress ? <View style={styles.progress}><View style={[styles.progressFill, { width: `${data.progress}%` }]} /></View> : null}
        {data.chart ? <View style={styles.chart}><Text style={styles.section}>{data.section}</Text><View style={styles.bars}>{data.chart.map((h, i) => <View key={i} style={styles.barColumn}><View style={[styles.bar, { height: h }]} /><Text style={styles.barLabel}>{(data.chart.length === 4 ? ['T1', 'T2', 'T3', 'T4'] : data.chart.length === 6 ? ['T5', 'T6', 'T7', 'T8', 'T9', 'T10'] : ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'])[i]}</Text></View>)}</View><Text style={styles.caption}>Đơn vị: dữ liệu minh họa</Text></View> : null}
        {data.chips ? renderChips(data.chips) : null}
        {data.quick ? <View style={styles.quickGrid}>{data.quick.map(([label, target]) => <TouchableOpacity key={label} style={styles.quick} onPress={() => navigate(target)}><Text style={styles.quickText}>{label}</Text><MaterialCommunityIcons name="arrow-right" size={16} color={THEME.colors.mint} /></TouchableOpacity>)}</View> : null}
        {data.section ? <Text style={styles.section}>{data.section}</Text> : null}
        {data.rows ? <View style={styles.card}>{data.rows.map(renderRow)}</View> : null}
        {data.section2 ? <Text style={styles.section}>{data.section2}</Text> : null}
        {data.rows2 ? <View style={styles.card}>{data.rows2.map(renderRow)}</View> : null}
        {data.fields ? <View style={styles.card}>{data.fields.map(([label, value]) => <View style={styles.field} key={label}><Text style={styles.fieldLabel}>{label}</Text><TextInput style={styles.fieldInput} defaultValue={value} secureTextEntry={label.toLowerCase().includes('mật khẩu')} /></View>)}</View> : null}
        {data.qr ? <View style={styles.qrCard}><Text style={styles.qrTitle}>{data.hero}</Text><MaterialCommunityIcons name="qrcode-scan" size={150} color={THEME.colors.mint} /><Text style={styles.qrCode}>VV-0032 • CX-0256</Text><Text style={styles.caption}>Mã QR minh họa • không dùng để giao dịch</Text></View> : null}
        {data.notice ? <View style={styles.notice}><MaterialCommunityIcons name="information-outline" size={17} color={THEME.colors.mint} /><Text style={styles.noticeText}>{data.notice}</Text></View> : null}
        {data.footer ? <Text style={styles.footer}>{data.footer}</Text> : null}
        {data.primary ? <TouchableOpacity style={styles.primary} onPress={() => {
          if (screen === '076' && data.next === '078') navigate('078');
          else if (screen === '096') Alert.alert('Đã phê duyệt', 'Đối tác đã được cấp quyền nhận chuyến.', [{ text: 'Đóng', onPress: () => navigate('095') }]);
          else if (screen === '100' && data.primary === 'Lưu cấu hình') { Alert.alert('Đã lưu', 'Cấu hình trạm đã được cập nhật.'); navigate('078'); }
          else navigate(data.next);
        }}><Text style={styles.primaryText}>{data.primary}</Text></TouchableOpacity> : null}
        {data.secondary ? <TouchableOpacity style={styles.secondary} onPress={() => screen === '096' ? Alert.alert('Từ chối hồ sơ', 'Vui lòng nhập lý do từ chối trước khi xác nhận.') : navigate(data.secondaryNext)}><Text style={styles.secondaryText}>{data.secondary}</Text></TouchableOpacity> : null}
        <View style={{ height: 20 }} />
      </ScrollView>
      {data.nav || isMain ? <View style={styles.nav}>{[['Tổng quan', '078', 'view-dashboard-outline', 'overview'], ['Điểm thu', '082', 'map-marker-multiple-outline', 'points'], ['Nhập kho', '092', 'archive-outline', 'warehouse'], ['Hệ thống', '094', 'cog-outline', 'system']].map(([label, target, icon, key]) => <TouchableOpacity key={key} style={styles.navItem} onPress={() => navigate(target)}><MaterialCommunityIcons name={icon} size={20} color={data.navActive === key ? THEME.colors.mint : THEME.colors.textSub} /><Text style={styles.navText}>{label}</Text></TouchableOpacity>)}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  header: { paddingTop: 10, paddingHorizontal: 20, paddingBottom: 14 },
  statusLine: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { color: '#FFF', fontSize: 14, fontWeight: '700' },
  domain: { color: THEME.colors.mintLight, fontSize: 10, fontWeight: '700' },
  context: { color: THEME.colors.mintLight, fontSize: 10, fontWeight: '800', marginTop: 18, marginBottom: 8 },
  title: { color: '#FFF', fontSize: 24, fontWeight: '800' },
  backButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, paddingVertical: 6, marginBottom: 7 },
  backText: { color: THEME.colors.mintLight, fontSize: 12, fontWeight: '700' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 4, paddingBottom: 18 },
  badge: { color: THEME.colors.mint, fontSize: 10, fontWeight: '900', marginBottom: 9 },
  hero: { backgroundColor: THEME.colors.surface, borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: THEME.colors.border },
  heroLarge: { backgroundColor: THEME.colors.forestDark, paddingVertical: 22 },
  heroText: { color: THEME.colors.textDark, fontSize: 17, lineHeight: 24, fontWeight: '800' },
  heroTextLarge: { color: '#FFF', fontSize: 22, lineHeight: 29 },
  heroAmount: { color: THEME.colors.mint, fontSize: 31, fontWeight: '900', marginTop: 6 },
  subtitle: { color: THEME.colors.textSub, fontSize: 12, lineHeight: 18, marginBottom: 12 },
  map: { height: 178, alignItems: 'center', justifyContent: 'center', backgroundColor: '#526B4B', borderRadius: 16, overflow: 'hidden', marginBottom: 12 },
  roadA: { position: 'absolute', width: '130%', height: 13, backgroundColor: '#91A17A', transform: [{ rotate: '-22deg' }] },
  roadB: { position: 'absolute', width: '130%', height: 9, backgroundColor: '#82946F', transform: [{ rotate: '29deg' }] },
  street: { position: 'absolute', left: 12, bottom: 42, color: '#FFF', fontSize: 10, fontWeight: '800' },
  city: { position: 'absolute', right: 12, bottom: 25, color: '#FFF', fontSize: 10, fontWeight: '800' },
  mapLegend: { position: 'absolute', left: 12, bottom: 8, color: '#FFF', fontSize: 9 },
  progress: { height: 7, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden', marginBottom: 12 },
  progressFill: { height: '100%', backgroundColor: THEME.colors.mint, borderRadius: 4 },
  chart: { backgroundColor: THEME.colors.surface, borderRadius: 15, padding: 13, marginBottom: 12 },
  bars: { height: 113, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', marginTop: 12 },
  barColumn: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: { width: 18, backgroundColor: THEME.colors.mint, borderRadius: 4, marginBottom: 6 },
  barLabel: { color: THEME.colors.textSub, fontSize: 9 },
  caption: { color: THEME.colors.textSub, fontSize: 10, marginTop: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 12 },
  chip: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7 },
  chipSelected: { backgroundColor: THEME.colors.forestDark, borderColor: THEME.colors.mint },
  chipText: { color: THEME.colors.textSub, fontSize: 10, fontWeight: '700' },
  chipTextSelected: { color: THEME.colors.mintLight },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  quick: { width: '48%', minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: THEME.colors.surface, borderRadius: 11, paddingHorizontal: 10 },
  quickText: { color: THEME.colors.textDark, fontSize: 10, fontWeight: '700' },
  section: { color: THEME.colors.textDark, fontSize: 14, fontWeight: '800', marginBottom: 8, marginTop: 2 },
  card: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 15, paddingHorizontal: 12, paddingVertical: 2, marginBottom: 12 },
  row: { minHeight: 49, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(225,235,215,0.15)', paddingVertical: 7 },
  rowText: { flex: 1, paddingRight: 7 },
  rowLabel: { color: THEME.colors.textDark, fontSize: 11, lineHeight: 16, fontWeight: '800' },
  rowDetail: { color: THEME.colors.textSub, fontSize: 10, lineHeight: 15, marginTop: 2 },
  field: { paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: 'rgba(225,235,215,0.15)' },
  fieldLabel: { color: THEME.colors.textSub, fontSize: 10, fontWeight: '700' },
  fieldInput: { minHeight: 32, color: THEME.colors.textDark, fontSize: 12, paddingVertical: 4 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 7, backgroundColor: 'rgba(191,225,155,0.16)', borderRadius: 12, padding: 11, marginBottom: 11 },
  noticeText: { flex: 1, color: '#F1F6EC', fontSize: 10, lineHeight: 16 },
  footer: { color: THEME.colors.textSub, fontSize: 10, lineHeight: 15, marginBottom: 11 },
  primary: { minHeight: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: '#C6E5A3', borderRadius: 13, marginBottom: 6 },
  primaryText: { color: '#183D2A', fontSize: 12, fontWeight: '900', textAlign: 'center', paddingHorizontal: 9 },
  secondary: { minHeight: 39, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: THEME.colors.mintLight, fontSize: 11, fontWeight: '700' },
  qrCard: { alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 16, padding: 14, marginBottom: 12 },
  qrTitle: { color: THEME.colors.textDark, fontSize: 15, fontWeight: '800', marginBottom: 6 },
  qrCode: { color: THEME.colors.mint, fontSize: 12, fontWeight: '900' },
  nav: { height: 60, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#3B5445', borderTopWidth: 1, borderTopColor: THEME.colors.border },
  navItem: { alignItems: 'center', justifyContent: 'center', minWidth: 64 },
  navText: { color: THEME.colors.textSub, fontSize: 9, marginTop: 2 },
});
