import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../../theme';
import EcoHeader from '../../components/EcoHeader';

export default function WasteGuideFlow({ onBackHome, onOpenScan, onOpenBooking }) {
  // Screens: '009' (Hôm nay bạn gom gì?), '011' (Lịch sử thu gom), '016' (Phân loại đúng cách), '017' (Giỏ rác)
  const [activeScreen, setActiveScreen] = useState('009');
  const [cartWeight, setCartWeight] = useState(3.5);
  const [activeMaterial, setActiveMaterial] = useState('Nhựa PET');

  const historyPickups = [
    { code: '#ECO-0842', date: '28/10/2026 • 15:00', kg: '8,5 kg', coins: '+850', status: 'Hoàn thành' },
    { code: '#ECO-0719', date: '20/10/2026 • 09:30', kg: '12,0 kg', coins: '+1.200', status: 'Hoàn thành' },
    { code: '#ECO-0651', date: '12/10/2026 • 16:15', kg: '6,2 kg', coins: '+620', status: 'Hoàn thành' },
    { code: '#ECO-0588', date: '05/10/2026 • 10:00', kg: '5,8 kg', coins: '+580', status: 'Hoàn thành' },
  ];

  const wasteTypes = [
    {
      group: '01 / 02 • Nhựa PET / HDPE',
      name: 'Chai nước khoáng, can sữa, chai dầu gội',
      action: 'Rửa sạch cặn, tháo nắp và ép dẹt',
      price: '6.000đ/kg',
      coins: '+100 xu/kg',
      icon: 'bottle-soda-classic-outline',
    },
    {
      group: '02 / 02 • Giấy & Bìa Carton',
      name: 'Hộp carton, sách báo, tài liệu văn phòng',
      action: 'Giữ khô ráo, tháo băng dính và gấp phẳng',
      price: '3.500đ/kg',
      coins: '+80 xu/kg',
      icon: 'newspaper-variant-outline',
    },
    {
      group: 'Kim loại tái chế',
      name: 'Vỏ lon nhôm bia/nước ngọt, sắt vụn',
      action: 'Để ráo nước, ép phẳng tiết kiệm diện tích',
      price: '18.000đ/kg',
      coins: '+250 xu/kg',
      icon: 'cube-outline',
    },
    {
      group: 'Thủy tinh',
      name: 'Chai rượu vang, lọ thủy tinh thực phẩm',
      action: 'Không làm vỡ, để riêng tránh gây thương tích',
      price: '2.000đ/kg',
      coins: '+50 xu/kg',
      icon: 'glass-fragile',
    },
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={
          activeScreen === '009'
            ? '009 / HỘ GIA ĐÌNH • QUÉT NHANH'
            : activeScreen === '011'
            ? '011 / HỘ GIA ĐÌNH • LỊCH SỬ'
            : activeScreen === '017'
            ? '017 / HỘ GIA ĐÌNH • GIỎ RÁC'
            : '016 / HỘ GIA ĐÌNH • HƯỚNG DẪN'
        }
        title={
          activeScreen === '009'
            ? 'Hôm nay bạn gom gì?'
            : activeScreen === '011'
            ? 'Lịch sử thu gom'
            : activeScreen === '017'
            ? 'Thêm vào giỏ rác'
            : 'Phân loại đúng cách'
        }
      />

      {/* TOP TOGGLE */}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '009' && styles.navBtnActive]}
          onPress={() => setActiveScreen('009')}
        >
          <Text style={[styles.navBtnText, activeScreen === '009' && styles.navBtnTextActive]}>Thu gom</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '016' && styles.navBtnActive]}
          onPress={() => setActiveScreen('016')}
        >
          <Text style={[styles.navBtnText, activeScreen === '016' && styles.navBtnTextActive]}>Cẩm nang</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '011' && styles.navBtnActive]}
          onPress={() => setActiveScreen('011')}
        >
          <Text style={[styles.navBtnText, activeScreen === '011' && styles.navBtnTextActive]}>Lịch sử</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* SCREEN 009: HÔM NAY BẠN GOM GÌ? */}
        {activeScreen === '009' && (
          <View>
            <View style={styles.heroActionCard}>
              <Text style={styles.heroActionTitle}>Chạm để quét.&#10;Biết ngay cách phân loại.</Text>
              <Text style={styles.heroActionSub}>AI giúp nhận diện nhựa, giấy và kim loại chỉ từ một bức ảnh.</Text>

              <TouchableOpacity style={styles.cameraLaunchBtn} onPress={onOpenScan}>
                <MaterialCommunityIcons name="camera-iris" size={24} color="#FFF" style={{ marginRight: 8 }} />
                <Text style={styles.cameraLaunchText}>Mở camera quét rác</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Tác vụ nhanh</Text>
            </View>

            <TouchableOpacity style={styles.taskCard} onPress={() => setActiveScreen('016')}>
              <MaterialCommunityIcons name="clipboard-list-outline" size={26} color={THEME.colors.forest} />
              <View style={styles.taskContent}>
                <Text style={styles.taskTitle}>Thêm rác thủ công · →</Text>
                <Text style={styles.taskSub}>Chọn vật liệu nếu bạn đã biết loại</Text>
              </View>
            </TouchableOpacity>

            {/* SCREEN 017 PREVIEW: GIỎ RÁC CỦA TÔI */}
            <TouchableOpacity style={styles.cartBox} onPress={() => setActiveScreen('017')}>
              <View style={styles.cartHeader}>
                <MaterialCommunityIcons name="shopping-outline" size={22} color={THEME.colors.forest} />
                <Text style={styles.cartTitle}>Giỏ rác của tôi</Text>
                <Text style={styles.cartBadge}>2 vật liệu</Text>
              </View>
              <Text style={styles.cartItems}>• 12 chai nhựa PET ép dẹt (~1.5 kg)</Text>
              <Text style={styles.cartItems}>• 1 bó giấy bìa carton xếp gọn (~7.0 kg)</Text>
              <Text style={styles.cartTotal}>Ước tính: 8,5 kg • Nhận ~850 Eco-Coins</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeScreen === '017' && (
          <View>
            <View style={styles.cartEditCard}>
              <MaterialCommunityIcons name="bottle-soda-classic-outline" size={32} color={THEME.colors.forest} />
              <View style={styles.cartEditText}><Text style={styles.wasteName}>Chai nhựa PET</Text><Text style={styles.wasteAction}>Nhựa có thể tái chế</Text></View>
            </View>
            <View style={styles.materialSelectRow}>
              {['Nhựa PET', 'Giấy', 'Kim loại'].map((material) => (
                <TouchableOpacity key={material} style={[styles.materialOption, activeMaterial === material && styles.materialOptionActive]} onPress={() => setActiveMaterial(material)}>
                  <Text style={[styles.materialOptionText, activeMaterial === material && styles.materialOptionTextActive]}>{material}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.cartFieldLabel}>Khối lượng ước tính (kg)</Text>
            <View style={styles.weightStepper}>
              <TouchableOpacity onPress={() => setCartWeight(Math.max(0.5, cartWeight - 0.5))}><MaterialCommunityIcons name="minus" size={22} color={THEME.colors.forest} /></TouchableOpacity>
              <Text style={styles.weightValue}>{cartWeight.toFixed(1)} kg</Text>
              <TouchableOpacity onPress={() => setCartWeight(cartWeight + 0.5)}><MaterialCommunityIcons name="plus" size={22} color={THEME.colors.forest} /></TouchableOpacity>
            </View>
            <Text style={styles.cartFieldLabel}>Ghi chú cho Ve Ve</Text>
            <TextInput style={styles.cartNoteInput} defaultValue="Chai đã rửa sạch và ép dẹt" />
            <View style={styles.cartEstimate}>
              <Text style={styles.cartTotal}>Giá trị tham khảo  ·  {(cartWeight * 6000).toLocaleString()}đ</Text>
              <Text style={styles.cartTotal}>Điểm dự kiến  ·  {Math.round(cartWeight * 100)} Eco-Coins</Text>
              <Text style={styles.wasteAction}>Giỏ rác sau khi thêm  ·  2 loại • 8,5 kg</Text>
            </View>
            <Text style={styles.cartDisclaimer}>ⓘ Khối lượng chính xác sẽ được cập nhật tại thời điểm thu gom.</Text>
            <TouchableOpacity style={styles.cartSubmit} onPress={onOpenBooking}><Text style={styles.cartSubmitText}>Lưu & đặt lịch thu gom</Text></TouchableOpacity>
            <TouchableOpacity style={styles.cartContinue} onPress={onOpenScan}><Text style={styles.navBtnTextActive}>Tiếp tục quét vật liệu khác</Text></TouchableOpacity>
          </View>
        )}

        {/* SCREEN 016: PHÂN LOẠI ĐÚNG CÁCH */}
        {activeScreen === '016' && (
          <View>
            <Text style={styles.guideIntro}>Những loại phế liệu được thu mua & hỗ trợ tái chế tại trạm:</Text>

            {wasteTypes.map((w, idx) => (
              <View key={idx} style={styles.wasteCard}>
                <View style={styles.wasteHeader}>
                  <MaterialCommunityIcons name={w.icon} size={24} color={THEME.colors.forest} />
                  <Text style={styles.wasteGroup}>{w.group}</Text>
                </View>
                <Text style={styles.wasteName}>{w.name}</Text>
                <Text style={styles.wasteAction}>💡 Mẹo: {w.action}</Text>
                <View style={styles.wastePriceRow}>
                  <Text style={styles.wastePrice}>{w.price}</Text>
                  <Text style={styles.wasteCoins}>{w.coins}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* SCREEN 011: LỊCH SỬ THU GOM */}
        {activeScreen === '011' && (
          <View>
            <View style={styles.historyStatsCard}>
              <View>
                <Text style={styles.historyStatLabel}>Trong tháng 10</Text>
                <Text style={styles.historyStatValue}>4 đơn</Text>
              </View>
              <View style={styles.verticalDivider} />
              <View>
                <Text style={styles.historyStatLabel}>Đã tích lũy</Text>
                <Text style={[styles.historyStatValue, { color: THEME.colors.forest }]}>2.450 xu</Text>
              </View>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Các đơn gần đây</Text>
            </View>

            {historyPickups.map((h, i) => (
              <View key={i} style={styles.historyItem}>
                <View style={styles.historyItemTop}>
                  <Text style={styles.historyCode}>{h.code}</Text>
                  <Text style={styles.historyStatus}>{h.status}</Text>
                </View>
                <Text style={styles.historyDate}>{h.date}</Text>
                <View style={styles.historyItemBottom}>
                  <Text style={styles.historyKg}>Khối lượng: {h.kg}</Text>
                  <Text style={styles.historyCoins}>{h.coins} Eco-Coins</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  navRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(53, 78, 64, 0.72)',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingHorizontal: 20,
  },
  navBtn: {
    paddingVertical: 12,
    marginRight: 20,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  navBtnActive: {
    borderBottomColor: THEME.colors.forest,
  },
  navBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.textSub,
  },
  navBtnTextActive: {
    color: THEME.colors.forest,
    fontWeight: '900',
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  heroActionCard: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 22,
    padding: 22,
    marginBottom: 16,
  },
  heroActionTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 26,
  },
  heroActionSub: {
    color: THEME.colors.mintLight,
    fontSize: 13,
    marginTop: 6,
    marginBottom: 18,
  },
  cameraLaunchBtn: {
    backgroundColor: THEME.colors.mint,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraLaunchText: {
    color: THEME.colors.forest,
    fontSize: 15,
    fontWeight: '900',
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    color: THEME.colors.textDark,
    fontSize: 16,
    fontWeight: '800',
  },
  taskCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  taskContent: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitle: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
  },
  taskSub: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  cartBox: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  cartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cartTitle: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
    marginLeft: 8,
    flex: 1,
  },
  cartBadge: {
    backgroundColor: THEME.colors.mintBg,
    color: THEME.colors.forest,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: '800',
  },
  cartItems: {
    color: THEME.colors.textDark,
    fontSize: 13,
    marginBottom: 4,
  },
  cartTotal: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  guideIntro: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginBottom: 14,
  },
  wasteCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  wasteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  wasteGroup: {
    color: THEME.colors.forest,
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 8,
  },
  wasteName: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  wasteAction: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginBottom: 8,
  },
  wastePriceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F5F8F6',
  },
  wastePrice: {
    color: THEME.colors.textDark,
    fontWeight: '700',
    fontSize: 13,
  },
  wasteCoins: {
    color: THEME.colors.forest,
    fontWeight: '800',
    fontSize: 13,
  },
  historyStatsCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  verticalDivider: {
    width: 1,
    backgroundColor: THEME.colors.border,
  },
  historyStatLabel: {
    color: THEME.colors.textSub,
    fontSize: 12,
  },
  historyStatValue: {
    color: THEME.colors.textDark,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 2,
  },
  historyItem: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  historyItemTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  historyCode: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  historyStatus: {
    color: THEME.colors.forest,
    fontSize: 12,
    fontWeight: '700',
  },
  historyDate: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginBottom: 8,
  },
  historyItemBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  historyKg: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '600',
  },
  historyCoins: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '900',
  },
  cartEditCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 16, padding: 15, marginBottom: 13 },
  cartEditText: { marginLeft: 12 },
  materialSelectRow: { flexDirection: 'row', gap: 7, marginBottom: 16 },
  materialOption: { flex: 1, minHeight: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 12 },
  materialOptionActive: { backgroundColor: THEME.colors.forestDark, borderColor: THEME.colors.forestDark },
  materialOptionText: { color: THEME.colors.textSub, fontSize: 11, fontWeight: '700' },
  materialOptionTextActive: { color: '#FFF' },
  cartFieldLabel: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '700', marginBottom: 7 },
  weightStepper: { minHeight: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 14, marginBottom: 15 },
  weightValue: { color: THEME.colors.forest, fontSize: 17, fontWeight: '800' },
  cartNoteInput: { minHeight: 46, color: THEME.colors.textDark, backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 13, paddingHorizontal: 12, marginBottom: 14 },
  cartEstimate: { backgroundColor: THEME.colors.surface, borderRadius: 15, borderWidth: 1, borderColor: THEME.colors.border, padding: 14, marginBottom: 12 },
  cartDisclaimer: { color: THEME.colors.textSub, fontSize: 11, lineHeight: 16, marginBottom: 12 },
  cartSubmit: { minHeight: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 14 },
  cartSubmitText: { color: '#FFF', fontSize: 14, fontWeight: '800' },
  cartContinue: { alignItems: 'center', paddingVertical: 13 },
});

