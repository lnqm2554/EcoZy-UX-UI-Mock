import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../../theme';
import EcoHeader from '../../components/EcoHeader';

export default function OrderTrackingFlow({ onBackHome }) {
  // Screens: '021' (Confirm Summary), '022' (Searching Ve Ve), '024' (Ve Ve Arriving), '025' (Feedback)
  const [subStep, setSubStep] = useState('021');
  const [rating, setRating] = useState(5);
  const [cancelReason, setCancelReason] = useState('Tôi muốn đổi thời gian');

  // SCREEN 021: Kiểm tra lịch thu gom (Figma 021)
  if (subStep === '021') {
    return (
      <View style={styles.container}>
        <EcoHeader contextCode="021 / HỘ GIA ĐÌNH • ĐẶT GOM • 4/4" title="Kiểm tra lịch thu gom" />
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <View style={styles.badgeLabelRow}>
            <Text style={styles.badgeLabel}>LỊCH GOM MỚI</Text>
          </View>

          {/* SENDER & PICKUP INFO */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Thông tin thu gom</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Người gửi</Text>
              <Text style={styles.rowVal}>Lê Thị Nhật Vy</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Địa chỉ</Text>
              <Text style={styles.rowVal}>24 Nguyễn Thị Minh Khai, Hải Châu</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Khối lượng dự kiến</Text>
              <Text style={styles.rowVal}>8,5 kg</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Vật liệu</Text>
              <Text style={styles.rowVal}>Nhựa PET, giấy bìa</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Khung giờ</Text>
              <Text style={[styles.rowVal, { color: THEME.colors.forest, fontWeight: '800' }]}>
                Hôm nay • 15:30
              </Text>
            </View>
          </View>

          {/* VALUE ESTIMATION */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Giá trị dự kiến</Text>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Tiền vật liệu</Text>
              <Text style={styles.rowVal}>38.500đ</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Phí dịch vụ thu gom</Text>
              <Text style={[styles.rowVal, { color: THEME.colors.mint, fontWeight: '800' }]}>0đ (Miễn phí)</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>Điểm nhận thêm</Text>
              <Text style={[styles.rowVal, { color: THEME.colors.forest, fontWeight: '900', fontSize: 16 }]}>
                +850 Eco-Coins
              </Text>
            </View>
          </View>

          <Text style={styles.disclaimer}>
            ⓘ Giá trị cuối cùng được tính theo loại và khối lượng cân thực tế khi người thu gom tiếp nhận.
          </Text>

          <TouchableOpacity style={styles.primaryBtn} onPress={() => setSubStep('022')}>
            <Text style={styles.primaryBtnText}>Xác nhận điều phối Ve Ve</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={onBackHome}>
            <Text style={styles.secondaryBtnText}>Hủy bỏ & Quay lại</Text>
          </TouchableOpacity>
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    );
  }

  // SCREEN 022: Đang tìm Ve Ve gần bạn (Figma 022)
  if (subStep === '022') {
    return (
      <View style={styles.container}>
        <EcoHeader contextCode="022 / HỘ GIA ĐÌNH • ĐIỀU PHỐI" title="Đang tìm Ve Ve gần bạn" />
        <View style={styles.centerWrap}>
          <View style={styles.pulseRadar}>
            <MaterialCommunityIcons name="radar" size={72} color={THEME.colors.forest} />
          </View>
          <Text style={styles.radarTitle}>Hệ thống đang kết nối đối tác gần nhất...</Text>
          <Text style={styles.radarSub}>Khu vực Hải Châu, Đà Nẵng • Bán kính 1.5 km</Text>

          <TouchableOpacity style={styles.primaryBtn} onPress={() => setSubStep('024')}>
            <Text style={styles.primaryBtnText}>Mô phỏng: Đã tìm thấy Ve Ve (8 phút)</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // SCREEN 024: Ve Ve đang đến (Figma 024)
  if (subStep === '024') {
    return (
      <View style={styles.container}>
        <EcoHeader contextCode="024 / HỘ GIA ĐÌNH • THEO DÕI" title="Ve Ve đang đến" />
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          {/* MAP TRACKING */}
          <View style={styles.trackingMap}>
            <View style={styles.mapBadge}>
              <View style={styles.dot} />
              <Text style={styles.mapBadgeText}>DỰ KIẾN ĐẾN TRONG 8 PHÚT</Text>
            </View>
            <MaterialCommunityIcons name="moped-electric" size={54} color={THEME.colors.mint} />
            <Text style={styles.mapDist}>Khoảng cách: 450 m</Text>
          </View>

          {/* COLLECTOR CARD */}
          <View style={styles.collectorCard}>
            <View style={styles.collectorAvatar}>
              <Text style={styles.collectorAvatarText}>TS</Text>
            </View>
            <View style={styles.collectorInfo}>
              <Text style={styles.collectorName}>Chú Thành - Ve Ve Đội 1</Text>
              <Text style={styles.collectorStats}>Ve Ve • 4,9 ★ • 328 chuyến thu gom</Text>
            </View>
            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => Alert.alert('Gọi Ve Ve', 'Đang kết nối số 0905-123-456...')}
            >
              <MaterialCommunityIcons name="phone" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>

          {/* COMPLETE SIMULATION */}
          <TouchableOpacity style={styles.primaryBtn} onPress={() => setSubStep('025')}>
            <Text style={styles.primaryBtnText}>Mô phỏng: Đã thu gom xong → Đánh giá</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setSubStep('023')}>
            <Text style={styles.secondaryBtnText}>Hủy lịch thu gom</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryBtn} onPress={onBackHome}>
            <Text style={styles.secondaryBtnText}>Về trang chủ</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  if (subStep === '023') {
    const reasons = ['Tôi muốn đổi thời gian', 'Chưa đủ khối lượng rác', 'Tôi đã nhập sai địa chỉ', 'Lý do khác'];
    return (
      <View style={styles.container}>
        <EcoHeader contextCode="023 / HỘ GIA ĐÌNH • QUẢN LÝ ĐƠN" title="Hủy lịch thu gom?" />
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <View style={styles.cancelOrderBadge}><Text style={styles.badgeLabel}>ĐƠN #ECO-0842</Text></View>
          <Text style={styles.cancelPrompt}>Cho chúng tôi biết lý do để phục vụ bạn tốt hơn.</Text>
          <View style={styles.card}>
            {reasons.map((reason) => (
              <TouchableOpacity key={reason} style={styles.cancelReasonRow} onPress={() => setCancelReason(reason)}>
                <MaterialCommunityIcons name={cancelReason === reason ? 'radiobox-marked' : 'radiobox-blank'} size={21} color={cancelReason === reason ? THEME.colors.forest : THEME.colors.textSub} />
                <Text style={styles.cancelReasonText}>{reason}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.cancelNoteLabel}>Ghi chú (không bắt buộc)</Text>
          <View style={styles.cancelNote}><Text style={styles.rowLabel}>Tôi có việc đột xuất, sẽ đặt lại sau.</Text></View>
          <Text style={styles.disclaimer}>ⓘ Đơn chưa có người nhận nên bạn có thể hủy miễn phí. Điểm của bạn không bị ảnh hưởng.</Text>
          <TouchableOpacity style={styles.cancelConfirmBtn} onPress={onBackHome}>
            <Text style={styles.primaryBtnText}>Xác nhận hủy đơn</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setSubStep('024')}>
            <Text style={styles.secondaryBtnText}>Giữ lại lịch thu gom</Text>
          </TouchableOpacity>
          <View style={{ height: 35 }} />
        </ScrollView>
      </View>
    );
  }

  // SCREEN 025: Bạn hài lòng chứ? (Figma 025 Feedback)
  return (
    <View style={styles.container}>
      <EcoHeader contextCode="025 / HỘ GIA ĐÌNH • ĐÁNH GIÁ" title="Bạn hài lòng chứ?" />
      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.feedbackCard}>
          <MaterialCommunityIcons name="check-decagram" size={64} color={THEME.colors.mint} />
          <Text style={styles.feedbackHeading}>Thu gom hoàn tất thành công!</Text>
          <Text style={styles.feedbackSub}>Khối lượng thực tế: 8,5 kg • Đã cộng +850 Eco-Coins vào ví</Text>

          <View style={styles.starRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)}>
                <MaterialCommunityIcons
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={36}
                  color={star <= rating ? '#F39C12' : THEME.colors.textSub}
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingText}>{rating} sao • Dịch vụ rất tuyệt vời</Text>
        </View>

        <TouchableOpacity style={styles.primaryBtn} onPress={onBackHome}>
          <Text style={styles.primaryBtnText}>Gửi đánh giá & Trở về trang chủ</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  badgeLabelRow: {
    marginBottom: 8,
  },
  badgeLabel: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  cardTitle: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F8F6',
  },
  rowLabel: {
    color: THEME.colors.textSub,
    fontSize: 13,
  },
  rowVal: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '700',
  },
  disclaimer: {
    color: THEME.colors.textSub,
    fontSize: 12,
    lineHeight: 17,
    marginVertical: 12,
  },
  primaryBtn: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: THEME.colors.textSub,
    fontSize: 14,
    fontWeight: '700',
  },
  centerWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  pulseRadar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: THEME.colors.mintBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  radarTitle: {
    color: THEME.colors.textDark,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  radarSub: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 30,
    textAlign: 'center',
  },
  trackingMap: {
    height: 180,
    backgroundColor: '#11231A',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  mapBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.mint,
    marginRight: 6,
  },
  mapBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
  },
  mapDist: {
    color: THEME.colors.mintLight,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
  },
  collectorCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 16,
  },
  collectorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: THEME.colors.forestDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  collectorAvatarText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  collectorInfo: {
    flex: 1,
  },
  collectorName: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
  },
  collectorStats: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: THEME.colors.forestDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  feedbackCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginVertical: 16,
  },
  feedbackHeading: {
    color: THEME.colors.textDark,
    fontSize: 18,
    fontWeight: '800',
    marginTop: 14,
  },
  feedbackSub: {
    color: THEME.colors.textSub,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
  },
  ratingText: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '700',
  },
  cancelOrderBadge: { backgroundColor: THEME.colors.mintBg, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6, alignSelf: 'flex-start', marginBottom: 13 },
  cancelPrompt: { color: THEME.colors.textDark, fontSize: 15, fontWeight: '700', marginBottom: 12 },
  cancelReasonRow: { minHeight: 45, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: THEME.colors.border },
  cancelReasonText: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '600' },
  cancelNoteLabel: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '700', marginBottom: 6 },
  cancelNote: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 14, padding: 14, marginBottom: 12 },
  cancelConfirmBtn: { backgroundColor: '#A64E3B', borderRadius: 16, paddingVertical: 15, alignItems: 'center', marginBottom: 8 },
});

