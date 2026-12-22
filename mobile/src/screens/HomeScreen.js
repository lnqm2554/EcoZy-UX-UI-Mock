import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function HomeScreen({ user, vouchers, onNavigate, onOpenBooking }) {
  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode="008 / HỘ GIA ĐÌNH • TRANG CHỦ"
        title={`Chào ${user.name || 'Lê Thị Nhật Vy'} 🌿`}
      />

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* Address selector */}
        <TouchableOpacity style={styles.addressBar}>
          <MaterialCommunityIcons name="map-marker-radius-outline" size={18} color={THEME.colors.forest} />
          <Text style={styles.addressText}>{user.address || '24 Nguyễn Thị Minh Khai, Hải Châu'}</Text>
          <MaterialCommunityIcons name="chevron-down" size={18} color={THEME.colors.textSub} />
        </TouchableOpacity>

        {/* HERO CARD: SỐ DƯ VÍ ECO-COINS (card-content) */}
        <View style={styles.walletCard}>
          <View style={styles.walletTop}>
            <View>
              <Text style={styles.walletLabel}>Số dư Eco-Coins</Text>
              <Text style={[styles.walletAmount, { color: '#FFFFFF' }]}>
                {user.eco_coins ? user.eco_coins.toLocaleString() : '2.450'}
              </Text>
            </View>
            <View style={styles.coinIconCircle}>
              <MaterialCommunityIcons name="sprout" size={32} color={THEME.colors.mint} />
            </View>
          </View>

          <TouchableOpacity style={styles.walletNotice}>
            <Text style={styles.walletNoticeText}>+850 điểm từ lần thu gom gần nhất ↗</Text>
          </TouchableOpacity>
        </View>

        {/* METRICS ROW (layout-card-row) */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <View style={styles.metricIconWrap}>
              <MaterialCommunityIcons name="recycle-variant" size={20} color={THEME.colors.forest} />
            </View>
            <Text style={styles.metricLabel}>Đã tái chế</Text>
            <Text style={styles.metricVal}>{user.recycled_kg || '32,5'} kg</Text>
          </View>

          <View style={styles.metricCard}>
            <View style={styles.metricIconWrap}>
              <MaterialCommunityIcons name="moped-electric-outline" size={20} color={THEME.colors.forest} />
            </View>
            <Text style={styles.metricLabel}>Lượt thu gom</Text>
            <Text style={styles.metricVal}>0{user.pickup_count || '8'}</Text>
          </View>
        </View>

        {/* MAIN CTA: ĐẶT LỊCH THU GOM (card-list-item) */}
        <TouchableOpacity style={styles.bookingCard} onPress={onOpenBooking}>
          <View style={styles.bookingIconWrap}>
            <MaterialCommunityIcons name="truck-delivery" size={28} color="#FFF" />
          </View>
          <View style={styles.bookingContent}>
            <View style={styles.bookingRow}>
              <Text style={styles.bookingTitle}>Đặt lịch thu gom</Text>
              <Text style={styles.bookingArrow}>· →</Text>
            </View>
            <Text style={styles.bookingSubtitle}>Ve Ve đến tận nhà, theo giờ bạn chọn</Text>
          </View>
        </TouchableOpacity>

        {/* AI BANNER (NEW TRÍ TUỆ NHÂN TẠO) */}
        <TouchableOpacity style={styles.aiBanner} onPress={() => onNavigate('scan')}>
          <View style={styles.aiBadge}>
            <Text style={styles.aiBadgeText}>NEW • TRÍ TUỆ NHÂN TẠO</Text>
          </View>
          <Text style={styles.aiHeading}>Nhận diện bằng AI</Text>
          <Text style={styles.aiDesc}>Quét tức thì loại rác & nhận thưởng Eco-Coins tức thì</Text>
          <View style={styles.aiFooter}>
            <Text style={styles.aiCtaText}>Thử quét ngay →</Text>
          </View>
        </TouchableOpacity>

        {/* VOUCHER CAROUSEL SECTION */}
        <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Ưu đãi dành cho bạn</Text>
            <TouchableOpacity onPress={() => onNavigate('offers')}>
              <Text style={styles.seeAll}>Xem tất cả</Text>
            </TouchableOpacity>
        </View>

        {vouchers.map((v, i) => (
          <TouchableOpacity key={i} style={styles.voucherCard} onPress={() => onNavigate('rewards')}>
            <View style={styles.voucherIcon}>
              <MaterialCommunityIcons name="coffee" size={26} color={THEME.colors.forest} />
            </View>
            <View style={styles.voucherInfo}>
              <Text style={styles.voucherBrand}>{v.brand}</Text>
              <Text style={styles.voucherDiscount}>{v.title}</Text>
              <Text style={styles.voucherPoints}>{v.coins_cost} Eco-Coins • Còn {v.days_left} ngày • Đổi ngay →</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* MẸO XANH MỖI NGÀY (badge-status) */}
        <View style={styles.dailyTipCard}>
          <View style={styles.tipBadge}>
            <Text style={styles.tipBadgeText}>MẸO XANH MỖI NGÀY</Text>
          </View>
          <Text style={styles.tipBody}>
            Làm sạch và ép dẹt chai nhựa trước khi gửi tái chế để tiết kiệm không gian.
          </Text>
        </View>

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
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  addressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: THEME.colors.surface,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  addressText: {
    flex: 1,
    marginLeft: 8,
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '600',
  },
  walletCard: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 22,
    padding: 22,
    shadowColor: THEME.colors.forestDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    marginBottom: 14,
  },
  walletTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  walletLabel: {
    color: THEME.colors.mintLight,
    fontSize: 13,
    fontWeight: '600',
  },
  walletAmount: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '900',
    marginTop: 4,
    letterSpacing: -0.5,
  },
  coinIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  walletNotice: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  walletNoticeText: {
    color: THEME.colors.mintLight,
    fontSize: 12,
    fontWeight: '700',
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  metricCard: {
    flex: 0.48,
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  metricIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: THEME.colors.mintBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  metricLabel: {
    color: THEME.colors.textSub,
    fontSize: 12,
    fontWeight: '600',
  },
  metricVal: {
    color: THEME.colors.textDark,
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  bookingCard: {
    backgroundColor: THEME.colors.forestLight,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  bookingIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: THEME.colors.mint,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  bookingContent: {
    flex: 1,
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  bookingArrow: {
    color: THEME.colors.mint,
    fontSize: 16,
    fontWeight: '900',
    marginLeft: 6,
  },
  bookingSubtitle: {
    color: THEME.colors.mintLight,
    fontSize: 12,
    marginTop: 3,
  },
  aiBanner: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderLeftWidth: 6,
    borderLeftColor: THEME.colors.mint,
  },
  aiBadge: {
    backgroundColor: THEME.colors.mintBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  aiBadgeText: {
    color: THEME.colors.forest,
    fontSize: 10,
    fontWeight: '800',
  },
  aiHeading: {
    color: THEME.colors.textDark,
    fontSize: 17,
    fontWeight: '800',
  },
  aiDesc: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginTop: 4,
  },
  aiFooter: {
    marginTop: 10,
  },
  aiCtaText: {
    color: THEME.colors.mint,
    fontSize: 13,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: THEME.colors.textDark,
    fontSize: 16,
    fontWeight: '800',
  },
  seeAll: {
    color: THEME.colors.mint,
    fontSize: 13,
    fontWeight: '700',
  },
  voucherCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  voucherIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: THEME.colors.mintBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  voucherInfo: {
    flex: 1,
  },
  voucherBrand: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  voucherDiscount: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  voucherPoints: {
    color: THEME.colors.textSub,
    fontSize: 11,
    marginTop: 4,
  },
  dailyTipCard: {
    backgroundColor: '#EEF7F2',
    borderRadius: 18,
    padding: 16,
    marginTop: 4,
    marginBottom: 16,
  },
  tipBadge: {
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  tipBadgeText: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tipBody: {
    color: THEME.colors.forest,
    fontSize: 13,
    lineHeight: 19,
  },
});

