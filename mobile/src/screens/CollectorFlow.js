import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';

const screens = {
  '046': { group: 'Gia nhập đội ngũ', title: 'Đồng hành cùng Ve Ve', badge: 'ĐỐI TÁC THU GOM ECOZY', hero: 'Mỗi chuyến đi,\nthêm một vòng xanh.', subtitle: 'Chủ động thời gian. Thu nhập minh bạch.', fields: [['Số điện thoại đối tác', '0908 222 456'], ['Mật khẩu', '••••••••••']], notice: 'Đây là cổng riêng cho người thu gom Ve Ve. Tài khoản cần được xác thực trước khi nhận đơn.', primary: 'Đăng nhập Ve Ve', secondary: 'Chưa có tài khoản? Đăng ký đối tác', next: '051', secondaryNext: '047' },
  '047': { group: 'Hồ sơ đối tác • 1/3', title: 'Xác minh danh tính', badge: 'BẢO MẬT THÔNG TIN CÁ NHÂN', subtitle: 'Dùng CCCD còn hiệu lực, chụp rõ nét và đủ bốn góc.', rows: [['Họ tên trên CCCD', 'Lê Thị Nhật Vy'], ['Số CCCD', '0790 •••• •456'], ['Mặt trước CCCD', '✓ Đã tải lên • Ảnh rõ nét'], ['Mặt sau CCCD', '✓ Đã tải lên • Đủ thông tin'], ['Ảnh chân dung xác thực', 'Chụp khuôn mặt trong điều kiện đủ sáng']], notice: 'Giấy tờ chỉ được sử dụng để xác minh đối tác và không hiển thị công khai cho khách hàng.', primary: 'Gửi thông tin xác thực', next: '048' },
  '048': { group: 'Hồ sơ đối tác • 2/3', title: 'Khu vực hoạt động', map: true, subtitle: 'Chọn quận bạn muốn nhận đơn', chips: ['Hải Châu ✓', 'Thanh Khê', 'Sơn Trà', 'Liên Chiểu'], rows: [['Khu vực chính', 'Hải Châu'], ['Bán kính nhận đơn', '3 km'], ['Phương tiện', 'Xe máy • Tối đa 40 kg']], notice: 'Bạn có thể thay đổi khu vực khi không có đơn đang thực hiện.', primary: 'Lưu khu vực hoạt động', next: '049' },
  '049': { group: 'Hồ sơ đối tác • 3/3', title: 'Sẵn sàng lăn bánh', hero: 'Thu gom đúng cách.\nVững tay mỗi chuyến.', subtitle: '4 điều cần nhớ để bắt đầu cùng Ve Ve.', rows: [['1. Bật trạng thái sẵn sàng', 'Nhận yêu cầu quanh khu vực đã đăng ký.'], ['2. Theo lộ trình đề xuất', 'Gọi cho khách trước khi đến điểm hẹn.'], ['3. Cân và chụp xác nhận', 'Thông báo khối lượng thực tế cho khách.'], ['4. Bàn giao đúng trạm', 'Quét QR, đối soát để nhận thu nhập.']], notice: 'Luôn dừng xe an toàn trước khi thao tác trên ứng dụng.', primary: 'Tôi đã hiểu, tiếp tục', next: '050' },
  '050': { group: 'Xét duyệt đối tác', title: 'Hồ sơ đang được duyệt', icon: 'clipboard-check-outline', hero: 'Đã nhận hồ sơ của bạn', subtitle: 'Cảm ơn Lê Thị Nhật Vy đã gia nhập Ve Ve. Chúng tôi đang kiểm tra thông tin trước chuyến đi đầu tiên.', badge: 'DỰ KIẾN TRONG 24 GIỜ', rows: [['✓', 'Đã nhận CCCD và ảnh xác thực'], ['2', 'Đang kiểm tra hồ sơ đối tác'], ['3', 'Thông báo kết quả qua SMS'], ['Mã hồ sơ', 'VV-261025-032'], ['Ngày gửi', '25/10/2026 • 08:30']], notice: 'Bạn chưa thể nhận đơn trong thời gian chờ duyệt. Chúng tôi sẽ thông báo ngay khi có kết quả.', primary: 'Tiếp tục', secondary: 'Liên hệ hỗ trợ', next: '051', secondaryNext: '054' },
  '051': { group: 'Trang chủ Ve Ve', title: 'Chào Lê Thị Nhật Vy!', avatar: 'TS', profile: 'Lê Thị Nhật Vy • Ve Ve • 4,9 ★ • 328 chuyến', status: 'Đang sẵn sàng nhận đơn • Khu vực Hải Châu • Bán kính 3 km', map: true, rows: [['Đơn hôm nay', '06 • 5 hoàn thành • 1 đang nhận'], ['Thu nhập', '285.000đ • Đã cập nhật 09:41']], badge: 'Khu vực đang có nhu cầu cao', subtitle: 'Hải Châu, Đà Nẵng có 4 đơn phù hợp. Giữ trực tuyến để nhận đề xuất.', primary: 'Xem đơn quanh đây', next: '052', nav: true, navActive: 'orders', quick: [['Thu nhập', '064'], ['Chuyến xe', '073'], ['Cá nhân', '075'], ['An toàn', '054']] },
  '052': { group: 'Radar thu gom', title: 'Đơn quanh đây', chips: ['Trong 3 km', '5–10 kg', 'Gần nhất'], map: true, badge: '4 ĐƠN PHÙ HỢP TRONG KHU VỰC', rows: [['24 Nguyễn Thị Minh Khai', '35.000đ • 8,5 kg • Nhựa PET, giấy • 1,2 km'], ['112 Hùng Vương', '28.000đ • 6,0 kg • Giấy, lon nhôm • 1,8 km']], notice: 'Thu nhập hiển thị là dự kiến. Đơn được cập nhật sau mỗi 30 giây.', primary: 'Xem đơn mới • ECO-0842', next: '055', secondary: 'Thu nhập', secondaryNext: '064', nav: true, navActive: 'orders' },
  '053': { group: 'Thu nhập dự kiến', title: 'Mục tiêu hôm nay', hero: '320.000đ', subtitle: '25/10 • Bao gồm 1 đơn đang thực hiện', progress: 80, rows: [['Mục tiêu ngày', '320.000 / 400.000đ'], ['Đã hoàn thành', '285.000đ'], ['Đơn đang nhận', '35.000đ'], ['Thưởng dự kiến', 'Chưa bao gồm'], ['Đã gom', '42 kg'], ['Đơn hoàn tất', '05']], badge: 'CÒN 80.000Đ ĐỂ ĐẠT MỤC TIÊU', rows2: [['Khung giờ nhiều đơn', '09:00–11:00 và 16:00–18:00']], notice: 'Thu nhập dự kiến có thể thay đổi khi đơn được đối soát.', primary: 'Xem đơn quanh đây', next: '052', nav: true, navActive: 'income' },
  '054': { group: 'An toàn Ve Ve', title: 'Hỗ trợ khẩn cấp', icon: 'shield-alert-outline', hero: 'An toàn là trên hết', subtitle: 'Dừng xe ở nơi an toàn. Nếu có nguy hiểm tức thời, hãy gọi cơ quan khẩn cấp.', rows: [['Vị trí GPS', '24 Nguyễn Thị Minh Khai, Hải Châu • Cập nhật 09:41'], ['Đơn đang thực hiện', '#ECO-0842'], ['Liên hệ khẩn cấp', 'Lê Thị Nhật Vy • 0903 ••• 128'], ['Cấp cứu y tế', '115 • Dịch vụ khẩn cấp quốc gia'], ['Công an', '113 • Khi có đe dọa an ninh, an toàn']], notice: 'Gửi vị trí và mã đơn cho đội hỗ trợ khi cần thiết.', primary: 'Gọi đội hỗ trợ EcoZy', secondary: 'Quay lại', next: '051', nav: false },
  '055': { group: 'Đề xuất đơn mới', title: 'Đơn quanh đây', map: true, badge: 'ĐƠN MỚI • CÁCH BẠN 1,2 KM', hero: 'Thu gom tại Hải Châu', rows: [['Địa chỉ', '24 Nguyễn Thị Minh Khai, Hải Châu, Đà Nẵng'], ['Vật liệu / khối lượng', 'Nhựa, giấy • 8,5 kg'], ['Thu nhập dự kiến', '35.000đ'], ['Thời gian phản hồi', 'Còn 18 giây']], notice: 'Bạn đang trực tuyến. Đơn này phù hợp với tải trọng còn lại của xe.', primary: 'Xem & nhận', next: '056', secondary: 'Bỏ qua', secondaryNext: '052' },
  '056': { group: 'Xử lý đơn', title: 'Chi tiết đơn #ECO-0842', map: true, rows: [['Người gửi', 'Lê Thị Nhật Vy'], ['Địa chỉ', '24 Nguyễn Thị Minh Khai, Hải Châu, Đà Nẵng'], ['Khối lượng dự kiến', '8,5 kg'], ['Vật liệu', 'Nhựa PET, giấy'], ['Khung giờ', '25/10 • 09:00–11:00'], ['Cách vị trí hiện tại', '1,2 km • 8 phút'], ['Thu nhập dự kiến', '35.000đ'], ['Liên hệ khách', '0912 ••• 678']], notice: 'Ghi chú của khách: Cổng màu xanh, vui lòng gọi trước 5 phút. Rác đã được phân loại thành 2 túi.', footer: 'Thông tin liên hệ chỉ sử dụng để xử lý đơn thu gom.', primary: 'Tiếp tục nhận đơn', next: '057' },
  '057': { group: 'Phản hồi đơn', title: 'Nhận chuyến xanh này?', badge: 'ĐƠN ĐƯỢC GIỮ TRONG 18 GIÂY', hero: '35.000đ', subtitle: 'Thu nhập dự kiến • 1,2 km • 8,5 kg • Hải Châu', section: 'Kiểm tra trước khi nhận', rows: [['✓', 'Xe còn tải trọng phù hợp'], ['✓', 'Có thể đến trong khung 09:00–11:00'], ['3', 'Đã xem địa chỉ và ghi chú'], ['Mã đơn', '#ECO-0842'], ['Người gửi', 'Lê Thị Nhật Vy']], notice: 'Nếu từ chối, đơn sẽ chuyển đến đối tác khác. Chỉ nhận đơn khi bạn có thể thu gom đúng hẹn.', primary: 'Chấp nhận đơn • 35.000đ', next: '058', secondary: 'Từ chối đơn', secondaryNext: '052' },
  '058': { group: 'Chỉ đường', title: 'Lộ trình đến khách', map: true, badge: '↱ 200 m nữa, rẽ phải', rows: [['LỘ TRÌNH ĐỀ XUẤT', '1,2 KM'], ['Dự kiến đến', '09:49 • Còn 8 phút'], ['Điểm đến', '24 Nguyễn Thị Minh Khai, Hải Châu']], notice: 'Lộ trình minh họa. Tuân thủ biển báo và không thao tác khi đang lái xe.', primary: 'Tôi đã đến nơi', next: '059' },
  '059': { group: 'Thông báo đến nơi', title: 'Đã tới điểm thu gom', icon: 'map-marker-check-outline', hero: 'Bạn đã đến nơi', subtitle: 'Khách đã được thông báo. Vui lòng kiểm tra địa chỉ và liên hệ trước khi cân.', avatar: 'TS', profile: 'Lê Thị Nhật Vy • Khách hàng • 0912 ••• 678', rows: [['Địa chỉ', '24 Nguyễn Thị Minh Khai, Hải Châu'], ['GỌI KHÁCH', 'Nhắn tin'], ['ĐÃ GỬI THÔNG BÁO', '09:49']], notice: 'Ghi chú: Cổng màu xanh. 2 túi nhựa và giấy đã chuẩn bị sẵn. Chờ khách tối thiểu 10 phút trước khi báo không có mặt.', primary: 'Bắt đầu cân rác', next: '060', secondary: 'Khách chưa có mặt? Báo sự cố', secondaryNext: '063' },
  '060': { group: 'Xác nhận khối lượng', title: 'Cân thực tế tại điểm gom', badge: 'ĐƠN #ECO-0842 • ĐANG THU GOM', subtitle: 'Cân riêng từng loại, nhập số đo và xác nhận cùng khách hàng.', fields: [['Nhựa PET (kg)', '3,5'], ['Giấy & carton (kg)', '5,0']], rows: [['Tổng khối lượng thực tế', '8,5 kg'], ['Ước tính ban đầu', '8,5 kg'], ['Tiền vật liệu cho khách', '38.500đ'], ['Điểm cho khách', '850 Eco-Coins']], notice: '☑ Khách hàng đã xem và đồng ý với số cân. Không bao gồm túi đựng hoặc tạp chất.', footer: 'Nhựa PET 6.000đ/kg • Giấy 3.500đ/kg.', primary: 'Xác nhận 8,5 kg', next: '061' },
  '061': { group: 'Bằng chứng bàn giao', title: 'Ảnh xác nhận thu gom', badge: 'ẢNH ĐÃ CHỤP • 09:58', rows: [['Mã đơn', '#ECO-0842'], ['Khối lượng', '8,5 kg • 2 túi'], ['Vị trí', '24 Nguyễn Thị Minh Khai, Hải Châu'], ['Thêm góc chụp', '+ • Tối đa 3 ảnh, thấy rõ rác và số cân']], notice: 'Tránh chụp khuôn mặt, giấy tờ hoặc không gian riêng tư của khách.', footer: 'Ảnh được lưu để đối soát chất lượng và xử lý khiếu nại.', primary: 'Gửi ảnh & hoàn thành', next: '062', secondary: 'Chụp lại ảnh', secondaryNext: '061' },
  '062': { group: 'Hoàn thành đơn', title: 'Thêm một chuyến xanh', icon: 'check-decagram-outline', hero: 'Thu gom thành công!', subtitle: 'Cảm ơn Lê Thị Nhật Vy. 8,5 kg tài nguyên đã sẵn sàng cho vòng đời mới.', badge: 'THU NHẬP CHUYẾN NÀY', amount: '+35.000đ', rows: [['Mã đơn', '#ECO-0842'], ['Hoàn thành', '25/10/2026 • 10:05'], ['Tải trọng xe hiện tại', '28,5 / 40 kg'], ['Sức chứa phương tiện', '71%']], notice: 'Gần đầy tải? Tạo chuyến bàn giao đến trạm tái chế gần nhất.', primary: 'Tiếp tục nhận đơn', next: '051', secondary: 'Xem chi tiết giao dịch', secondaryNext: '069', quick: [['Tạo chuyến bàn giao', '070']] },
  '063': { group: 'Báo cáo sự cố', title: 'Khách không có nhà', badge: 'ĐƠN #ECO-0842 • ĐÃ CHỜ 10 PHÚT', rows: [['✓', 'Đã đến đúng địa chỉ lúc 09:49'], ['✓', 'Đã gọi khách 2 lần, không phản hồi'], ['3', 'Đã gửi tin nhắn thông báo']], fields: [['Mô tả tình huống', 'Cổng đóng, đã gọi lúc 09:50 và 09:55 nhưng khách chưa nghe máy.']], rows2: [['Ảnh tại điểm hẹn', 'Thêm • Đính kèm 1 ảnh cổng nhà, tránh thông tin riêng']], notice: 'Sau khi gửi, bộ phận hỗ trợ sẽ kiểm tra và liên hệ khách. Không tự ý ghi nhận thu gom thành công.', footer: 'Vị trí GPS được đính kèm báo cáo để đối soát.', primary: 'Gửi báo cáo sự cố', next: '052', secondary: 'Quay lại', secondaryNext: '059' },
  '064': { group: 'Tài chính Ve Ve', title: 'Ví & thu nhập', badge: 'SỐ DƯ CÓ THỂ RÚT', amount: '1.285.000đ', subtitle: 'Đã đối soát • Không gồm giao dịch đang chờ', chips: ['Tuần này', 'Tháng này', 'Tùy chọn'], section: 'Thu nhập trong tuần', chart: [40, 65, 52, 80, 70, 94, 85], rows: [['Tổng thu tuần', '2.430.000đ'], ['Số đơn hoàn thành', '48 đơn'], ['Khối lượng đã thu', '286 kg']], primary: 'Rút tiền về ngân hàng', next: '067', secondary: 'Lịch sử rút tiền', secondaryNext: '065', quick: [['Liên kết nhận tiền', '066'], ['Biến động số dư', '068']], nav: true, navActive: 'income' },
  '065': { group: 'Ví Ve Ve', title: 'Lịch sử rút tiền', chips: ['Tất cả', 'Đang xử lý', 'Thành công'], badge: 'THÁNG 10, 2026', rows: [['ĐANG XỬ LÝ • 500.000đ', 'Ngày yêu cầu • 25/10 • 09:20\nVietcombank •• 4826 • RT-251025-026'], ['ĐÃ CHUYỂN THÀNH CÔNG • 1.000.000đ', 'Hoàn tất • 22/10 • 15:40\nVietcombank •• 4826'], ['Rút 800.000đ', '18/10 • 10:15 • Vietcombank']], footer: 'Các yêu cầu hợp lệ thường được xử lý trong 1–2 ngày làm việc.', primary: 'Rút tiền mới', next: '067', nav: true, navActive: 'income' },
  '066': { group: 'Ngân hàng & ví', title: 'Liên kết nhận tiền', chips: ['Ngân hàng', 'Ví điện tử'], badge: 'NHẬN THU NHẬP AN TOÀN', hero: 'Liên kết tài khoản chính chủ', subtitle: 'Tên chủ tài khoản phải trùng với CCCD đã xác minh.', fields: [['Ngân hàng', 'Vietcombank   ⌄'], ['Số tài khoản', '1028 7848 26'], ['Tên chủ tài khoản', 'NGUYỄN THÁI SƠN'], ['Chi nhánh (không bắt buộc)', 'Đà Nẵng   ⌄']], notice: 'EcoZy không yêu cầu mật khẩu ngân hàng hoặc mã OTP ngân hàng để liên kết tài khoản.', primary: 'Xác thực & liên kết', next: '067' },
  '067': { group: 'Ví Ve Ve', title: 'Rút tiền về tài khoản', badge: 'SỐ DƯ KHẢ DỤNG', amount: '1.285.000đ', fields: [['Số tiền muốn rút', '500.000đ']], chips: ['200.000đ', '● 500.000đ', 'Tất cả'], section: 'Nhận tiền qua Vietcombank', rows: [['Chủ tài khoản', 'NGUYỄN THÁI SƠN'], ['Số tài khoản', '•••• 4826'], ['Phí rút', '0đ'], ['Số tiền thực nhận', '500.000đ']], notice: 'Thời gian xử lý dự kiến 1–2 ngày làm việc. Số dư tối thiểu để rút là 100.000đ.', footer: 'Kiểm tra số tài khoản trước khi xác nhận. Bạn sẽ nhận OTP để hoàn tất yêu cầu.', primary: 'Xác nhận rút 500.000đ', next: '065' },
  '068': { group: 'Thông báo ví', title: 'Biến động số dư', chips: ['Tất cả', 'Chưa đọc · 2'], badge: 'HÔM NAY', rows: [['+35.000đ vào ví Ve Ve • Mới', '10:05 • Hoàn thành đơn #ECO-0842'], ['Đang xử lý rút 500.000đ • Mới', '09:20 • Yêu cầu RT-251025-026'], ['+50.000đ thưởng tuần', '08:00 • Hoàn thành 40 đơn hợp lệ'], ['Đã chuyển 1.000.000đ', '22/10 • Vietcombank •• 4826'], ['+28.000đ thu gom', '22/10 • Đơn #ECO-0820']], notice: 'Nếu không nhận ra một giao dịch, vui lòng liên hệ hỗ trợ ngay để kiểm tra.', footer: 'Thông báo lưu trong 90 ngày gần nhất.', primary: 'Xem giao dịch mới nhất', next: '069', nav: true, navActive: 'income' },
  '069': { group: 'Ví Ve Ve', title: 'Chi tiết giao dịch', amount: '+35.000đ', subtitle: 'Thu nhập thu gom đã được cộng vào số dư khả dụng.', badge: 'GIAO DỊCH THÀNH CÔNG', rows: [['Mã giao dịch', 'GD-251025-0842'], ['Mã đơn liên quan', '#ECO-0842'], ['Thời gian', '25/10/2026 • 10:05'], ['Phí thu gom', '30.000đ'], ['Hỗ trợ quãng đường', '5.000đ'], ['Tổng thu nhập', '35.000đ'], ['Số dư trước', '1.250.000đ'], ['Số dư sau', '1.285.000đ']], footer: 'Cần đối soát? Liên hệ hỗ trợ với mã giao dịch ở trên.', primary: 'Xác nhận', next: '064' },
  '070': { group: 'Chuyến xe đến trạm', title: 'Tạo chuyến bàn giao', badge: 'TẢI TRỌNG ĐANG CHỞ', amount: '28,5 / 40 kg', subtitle: '6 đơn đã thu gom • Sẵn sàng bàn giao', rows: [['Nhựa PET', '12,5 kg'], ['Giấy & carton', '13,0 kg'], ['Lon nhôm', '3,0 kg'], ['Tổng số kiện', '5 túi / thùng']], fields: [['Phương tiện', 'Xe máy • 59-C2 482.16   ⌄'], ['Ghi chú bàn giao', 'Vật liệu đã phân loại, khô và sạch.']], notice: 'Khối lượng sẽ được trạm cân và đối soát khi nhận. Kiểm tra tất cả kiện trước khi di chuyển.', primary: 'Chọn trạm tiếp nhận', next: '071' },
  '071': { group: 'Chọn nhà máy', title: 'Trạm nào gần bạn?', map: true, chips: ['Gần nhất', 'Đang mở', 'Nhận mọi loại'], badge: 'ĐỀ XUẤT THEO VẬT LIỆU ĐANG CHỞ', rows: [['Trạm tái chế Hải Châu • ●', '1,8 km • 07:00–18:00 • Nhựa, giấy, lon'], ['Trạm xanh Sơn Trà • ○', '4,2 km • 08:00–17:30 • Nhựa, giấy'], ['Điểm tiếp nhận Thanh Khê • Đầy', '3,6 km • Tạm đủ tải • Mở lại 14:00']], notice: 'Trạm Hải Châu còn khả năng tiếp nhận 850 kg hôm nay.', footer: 'Thông tin công suất minh họa • Cập nhật 10:10.', primary: 'Đến trạm Hải Châu', next: '072' },
  '072': { group: 'Bàn giao nhà máy', title: 'Quét QR tại trạm', badge: 'CHUYẾN #CX-0256 • TRẠM ĐÀ NẴNG', qr: true, hero: 'Đưa mã QR vào khung', subtitle: 'Hướng camera vào QR do nhân viên trạm cung cấp để bắt đầu đối soát.', rows: [['Mã chuyến', 'TRAM-DN • CX-0256']], notice: 'QR minh họa cho điểm bàn giao. Khối lượng chỉ được ghi nhận sau khi trạm xác nhận cân.', primary: 'Quét mã bàn giao', next: '073', secondary: 'Quay lại', secondaryNext: '071' },
  '073': { group: 'Lịch sử bàn giao', title: 'Những chuyến đã đi', hero: '18 chuyến tháng này', subtitle: 'Đã bàn giao • 486 kg', chips: ['Tất cả', 'Đã đối soát', 'Chờ xác nhận'], rows: [['ĐÃ ĐỐI SOÁT • #CX-0256 · Trạm Hải Châu', 'Ngày bàn giao • 25/10 • 10:30\nKhối lượng • 28,5 kg • Người nhận Lê Thị Hương'], ['ĐÃ ĐỐI SOÁT • #CX-0248 · Trạm Hải Châu', 'Ngày bàn giao • 24/10 • 16:20\nKhối lượng • 35,0 kg']], footer: 'Lịch sử giúp đối chiếu tổng khối lượng và thu nhập tại trạm.', primary: 'Đánh giá trạm Hải Châu', next: '074', nav: true, navActive: 'rides' },
  '074': { group: 'Đánh giá nhà máy', title: 'Trạm đón bạn thế nào?', badge: 'CHUYẾN #CX-0256 ĐÃ HOÀN TẤT', hero: 'Trạm tái chế Hải Châu', rows: [['Địa chỉ', '180 Cao Thắng, Hải Châu'], ['Bàn giao', '28,5 kg • 10:30']], section: 'Trải nghiệm tại trạm của bạn', rating: true, chips: ['Cân minh bạch', 'Tiếp nhận nhanh', 'Thân thiện'], fields: [['Nhận xét', 'Nhân viên hỗ trợ nhanh, đối soát rõ ràng theo từng loại vật liệu.']], notice: 'Phản hồi của bạn giúp cải thiện chất lượng tiếp nhận tại trạm.', primary: 'Gửi đánh giá', next: '073', secondary: 'Để sau', secondaryNext: '073' },
  '075': { group: 'Cài đặt Ve Ve', title: 'Hồ sơ đối tác', avatar: 'TS', profile: 'Lê Thị Nhật Vy • Ve Ve • 4,9 ★ • 328 chuyến', badge: 'ĐÃ XÁC THỰC • ĐỐI TÁC VV-0032', rows: [['Đánh giá', '4,9 ★'], ['Tổng số đơn', '328'], ['Giấy tờ & phương tiện', 'CCCD đã duyệt • 59-C2 482.16'], ['Khu vực hoạt động', 'Hải Châu, Đà Nẵng'], ['Tài khoản nhận tiền', 'Vietcombank •• 4826'], ['An toàn & hỗ trợ', 'Liên hệ khẩn cấp và trung tâm trợ giúp'], ['Âm báo đơn mới', 'Bật âm thanh khi có đơn phù hợp']], primary: 'Đăng xuất tài khoản', secondary: 'Thiết lập khu vực', secondaryNext: '048', nav: true, navActive: 'profile' },
};

const operationalScreens = new Set(['051', '052', '053', '064', '065', '068', '073', '075']);

export default function CollectorFlow({ onExit }) {
  const [screen, setScreen] = useState('046');
  const [selectedChips, setSelectedChips] = useState({});
  const data = screens[screen];
  const isOperational = operationalScreens.has(screen);

  const go = (next) => {
    if (!next) return;
    if (screen === '046' && next === '051') {
      setScreen('051');
      return;
    }
    if (screen === '075' && next === '046') {
      onExit?.();
      return;
    }
    setScreen(next);
  };

  const renderRow = ([label, detail], index) => (
    <TouchableOpacity key={`${label}-${index}`} style={styles.row} onPress={() => {
      if (label.includes('Lịch sử')) go('065');
      else if (label.includes('Liên kết') || label.includes('Tài khoản nhận tiền')) go('066');
      else if (label.includes('Khu vực')) go('048');
      else if (label.includes('An toàn')) go('054');
      else if (label.includes('Trạm') || label.includes('nhà máy')) go('071');
    }}>
      <View style={styles.rowText}><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowDetail}>{detail}</Text></View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={THEME.colors.mint} />
    </TouchableOpacity>
  );

  const renderChips = (items) => (
    <View style={styles.chipRow}>{items.map((item, index) => {
      const key = `${screen}-${item}`;
      const active = selectedChips[key] ?? index === 0;
      return <TouchableOpacity key={item} style={[styles.chip, active && styles.chipActive]} onPress={() => setSelectedChips((current) => ({ ...current, [key]: !active }))}><Text style={[styles.chipText, active && styles.chipTextActive]}>{item}</Text></TouchableOpacity>;
    })}</View>
  );

  const renderPrimary = () => {
    if (screen === '075') {
      Alert.alert('Đăng xuất tài khoản', 'Đã quay về cổng Ve Ve.', [{ text: 'Đóng', onPress: () => go('046') }]);
      return;
    }
    go(data.next);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.statusRow}><Text style={styles.time}>9:41</Text><Text style={styles.statusIcons}>●  ◉  ▰</Text></View>
        <View style={styles.context}><View style={styles.liveDot} /><Text style={styles.contextText}>{screen} / VE VE  •  {data.group}</Text></View>
        <Text style={styles.title}>{data.title}</Text>
      </View>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {data.avatar ? <View style={styles.profileRow}><View style={styles.avatar}><Text style={styles.avatarText}>{data.avatar}</Text></View><Text style={styles.profileText}>{data.profile}</Text></View> : null}
        {data.status ? <View style={styles.online}><View style={styles.onlineDot} /><Text style={styles.onlineText}>{data.status}</Text></View> : null}
        {data.badge ? <Text style={styles.eyebrow}>{data.badge}</Text> : null}
        {data.hero ? <View style={[styles.hero, screen === '046' && styles.heroLarge]}><Text style={[styles.heroText, screen === '046' && styles.heroTextLarge]}>{data.hero}</Text>{data.amount ? <Text style={styles.heroAmount}>{data.amount}</Text> : null}</View> : null}
        {data.subtitle ? <Text style={styles.subtitle}>{data.subtitle}</Text> : null}
        {data.map ? <View style={styles.map}><View style={styles.mapRoadOne} /><View style={styles.mapRoadTwo} /><View style={styles.mapPin}><MaterialCommunityIcons name="map-marker" size={29} color={THEME.colors.mint} /></View><Text style={styles.mapStreet}>Nguyễn Thị Minh Khai</Text><Text style={styles.mapCity}>ĐÀ NẴNG</Text><Text style={styles.mapScale}>━━ 200 m • Bản đồ minh họa</Text></View> : null}
        {data.progress ? <View style={styles.progress}><View style={[styles.progressFill, { width: `${data.progress}%` }]} /></View> : null}
        {data.chart ? <View style={styles.chart}><Text style={styles.chartTitle}>{data.section}</Text><View style={styles.barRow}>{data.chart.map((value, i) => <View key={i} style={styles.barCol}><View style={[styles.bar, { height: value }]} /><Text style={styles.barLabel}>{['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'][i]}</Text></View>)}</View><Text style={styles.chartCaption}>Đơn vị: nghìn đồng • Dữ liệu minh họa</Text></View> : null}
        {data.chips ? renderChips(data.chips) : null}
        {data.section ? <Text style={styles.section}>{data.section}</Text> : null}
        {data.rows ? <View style={styles.card}>{data.rows.map(renderRow)}</View> : null}
        {data.rows2 ? <View style={styles.card}>{data.rows2.map(renderRow)}</View> : null}
        {data.fields ? <View style={styles.card}>{data.fields.map(([label, value]) => <View key={label} style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput style={styles.fieldInput} defaultValue={value} /></View>)}</View> : null}
        {data.qr ? <View style={styles.qrCard}><Text style={styles.qrHeading}>{data.hero}</Text><MaterialCommunityIcons name="qrcode-scan" size={150} color={THEME.colors.mint} /><Text style={styles.qrCode}>TRAM-DN • CX-0256</Text><Text style={styles.qrFoot}>Mã QR minh họa • không dùng để giao dịch</Text></View> : null}
        {data.rating ? <View style={styles.ratingCard}><View style={styles.stars}><Text style={styles.starText}>★★★★★</Text></View><Text style={styles.ratingLabel}>Rất hài lòng</Text></View> : null}
        {data.notice ? <View style={styles.notice}><MaterialCommunityIcons name="information-outline" size={18} color={THEME.colors.mint} /><Text style={styles.noticeText}>{data.notice}</Text></View> : null}
        {data.footer ? <Text style={styles.footerText}>{data.footer}</Text> : null}
        {data.quick ? <View style={styles.quickGrid}>{data.quick.map(([label, target]) => <TouchableOpacity key={label} style={styles.quickButton} onPress={() => go(target)}><Text style={styles.quickText}>{label}</Text><MaterialCommunityIcons name="arrow-right" size={16} color={THEME.colors.mint} /></TouchableOpacity>)}</View> : null}
        {data.primary ? <TouchableOpacity style={styles.primary} onPress={renderPrimary}><Text style={styles.primaryText}>{data.primary}</Text></TouchableOpacity> : null}
        {data.secondary ? <TouchableOpacity style={styles.secondary} onPress={() => screen === '054' ? Alert.alert('Đội hỗ trợ EcoZy', 'Đang kết nối đội hỗ trợ trực ca.') : go(data.secondaryNext)}><Text style={styles.secondaryText}>{data.secondary}</Text></TouchableOpacity> : null}
        {screen === '051' || screen === '052' ? <TouchableOpacity style={styles.secondary} onPress={() => go('053')}><Text style={styles.secondaryText}>Mục tiêu hôm nay</Text></TouchableOpacity> : null}
        <View style={{ height: 24 }} />
      </ScrollView>
      {isOperational ? <View style={styles.bottomNav}>{[['Nhận đơn', '052', 'clipboard-list-outline'], ['Thu nhập', '064', 'wallet-outline'], ['Chuyến xe', '073', 'truck-outline'], ['Cá nhân', '075', 'account-outline']].map(([label, target, icon]) => <TouchableOpacity key={target} style={styles.navItem} onPress={() => go(target)}><MaterialCommunityIcons name={icon} size={21} color={data.navActive === (target === '052' ? 'orders' : target === '064' ? 'income' : target === '073' ? 'rides' : 'profile') ? THEME.colors.mint : THEME.colors.textSub} /><Text style={styles.navText}>{label}</Text></TouchableOpacity>)}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 15 },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { color: '#FFF', fontSize: 14, fontWeight: '700' },
  statusIcons: { color: '#FFF', fontSize: 13 },
  context: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 18, marginBottom: 8, backgroundColor: 'rgba(25, 55, 37, 0.42)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 16 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: THEME.colors.mint, marginRight: 7 },
  contextText: { color: THEME.colors.mintLight, fontSize: 10, fontWeight: '800' },
  title: { color: '#FFF', fontSize: 25, fontWeight: '800' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 5, paddingBottom: 18 },
  eyebrow: { color: THEME.colors.mint, fontSize: 11, fontWeight: '900', marginBottom: 8 },
  hero: { backgroundColor: THEME.colors.surface, borderRadius: 18, padding: 17, marginBottom: 12, borderWidth: 1, borderColor: THEME.colors.border },
  heroLarge: { backgroundColor: THEME.colors.forestDark, paddingVertical: 22 },
  heroText: { color: THEME.colors.textDark, fontSize: 19, lineHeight: 26, fontWeight: '800' },
  heroTextLarge: { color: '#FFF', fontSize: 25, lineHeight: 33 },
  heroAmount: { color: THEME.colors.mint, fontSize: 30, fontWeight: '900', marginTop: 8 },
  subtitle: { color: THEME.colors.textSub, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  profileRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, padding: 13, borderRadius: 16, marginBottom: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, marginRight: 10 },
  avatarText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  profileText: { flex: 1, color: THEME.colors.textDark, fontSize: 12, lineHeight: 18, fontWeight: '700' },
  online: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 14, padding: 12, marginBottom: 12 },
  onlineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#BFE19B', marginRight: 8 },
  onlineText: { flex: 1, color: THEME.colors.textDark, fontSize: 11, fontWeight: '700' },
  map: { height: 205, borderRadius: 18, backgroundColor: '#536B4B', overflow: 'hidden', alignItems: 'center', justifyContent: 'center', marginBottom: 12, position: 'relative' },
  mapRoadOne: { position: 'absolute', width: '130%', height: 14, backgroundColor: '#91A17A', transform: [{ rotate: '-22deg' }] },
  mapRoadTwo: { position: 'absolute', width: '130%', height: 10, backgroundColor: '#81946E', transform: [{ rotate: '33deg' }] },
  mapPin: { zIndex: 2, marginBottom: 40 },
  mapStreet: { position: 'absolute', left: 14, bottom: 55, color: '#FFF', fontSize: 11, fontWeight: '800' },
  mapCity: { position: 'absolute', right: 14, bottom: 36, color: '#F3F4EA', fontSize: 10, fontWeight: '800' },
  mapScale: { position: 'absolute', left: 14, bottom: 13, color: '#FFF', fontSize: 10, fontWeight: '700' },
  progress: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden', marginBottom: 13 },
  progressFill: { height: '100%', backgroundColor: THEME.colors.mint, borderRadius: 4 },
  chart: { backgroundColor: THEME.colors.surface, borderRadius: 17, padding: 14, marginBottom: 12 },
  chartTitle: { color: THEME.colors.textDark, fontSize: 14, fontWeight: '800' },
  barRow: { height: 126, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'flex-end', paddingTop: 12 },
  barCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  bar: { width: 18, backgroundColor: THEME.colors.mint, borderRadius: 5, marginBottom: 7 },
  barLabel: { color: THEME.colors.textSub, fontSize: 9 },
  chartCaption: { color: THEME.colors.textSub, fontSize: 10, marginTop: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 12 },
  chip: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, paddingHorizontal: 11, paddingVertical: 8, borderRadius: 18 },
  chipActive: { backgroundColor: THEME.colors.forestDark, borderColor: THEME.colors.mint },
  chipText: { color: THEME.colors.textSub, fontSize: 11, fontWeight: '700' },
  chipTextActive: { color: THEME.colors.mintLight },
  section: { color: THEME.colors.textDark, fontSize: 15, fontWeight: '800', marginBottom: 8 },
  card: { backgroundColor: THEME.colors.surface, borderRadius: 16, paddingHorizontal: 13, paddingVertical: 3, marginBottom: 12, borderWidth: 1, borderColor: THEME.colors.border },
  row: { minHeight: 53, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: 'rgba(225, 235, 215, 0.16)', paddingVertical: 8 },
  rowText: { flex: 1, paddingRight: 8 },
  rowLabel: { color: THEME.colors.textDark, fontSize: 12, lineHeight: 17, fontWeight: '800' },
  rowDetail: { color: THEME.colors.textSub, fontSize: 11, lineHeight: 16, marginTop: 2 },
  field: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(225, 235, 215, 0.16)' },
  fieldLabel: { color: THEME.colors.textSub, fontSize: 11, fontWeight: '700' },
  fieldInput: { minHeight: 34, color: THEME.colors.textDark, fontSize: 13, paddingVertical: 5 },
  qrCard: { alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 18, padding: 16, marginBottom: 12 },
  qrHeading: { color: THEME.colors.textDark, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  qrCode: { color: THEME.colors.mint, fontSize: 13, fontWeight: '900' },
  qrFoot: { color: THEME.colors.textSub, fontSize: 10, marginTop: 6 },
  ratingCard: { alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 16, padding: 17, marginBottom: 12 },
  stars: { marginVertical: 7 },
  starText: { color: '#F6D36D', fontSize: 28 },
  ratingLabel: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '800' },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: 'rgba(191, 225, 155, 0.18)', borderRadius: 13, padding: 12, marginBottom: 12 },
  noticeText: { flex: 1, color: '#F0F5E9', fontSize: 11, lineHeight: 17 },
  footerText: { color: THEME.colors.textSub, fontSize: 10, lineHeight: 15, marginBottom: 12 },
  primary: { minHeight: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: '#C6E5A3', borderRadius: 14, marginBottom: 7 },
  primaryText: { color: '#183D2A', fontSize: 14, fontWeight: '900', textAlign: 'center', paddingHorizontal: 10 },
  secondary: { minHeight: 42, alignItems: 'center', justifyContent: 'center' },
  secondaryText: { color: THEME.colors.mintLight, fontSize: 12, fontWeight: '700' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  quickButton: { width: '48%', minHeight: 43, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: THEME.colors.surface, borderRadius: 12, paddingHorizontal: 11 },
  quickText: { color: THEME.colors.textDark, fontSize: 11, fontWeight: '700' },
  bottomNav: { height: 62, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#3B5445', borderTopWidth: 1, borderTopColor: THEME.colors.border },
  navItem: { alignItems: 'center', justifyContent: 'center', minWidth: 65 },
  navText: { color: THEME.colors.textSub, fontSize: 9, marginTop: 2 },
});
