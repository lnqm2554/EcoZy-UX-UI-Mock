import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';
import VoucherFlow from './VoucherFlow';

export default function RewardsScreen({ userCoins, vouchers, onRedeemSuccess, initialScreen = '026' }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [currentScreen, setCurrentScreen] = useState(initialScreen);
  const [selectedVoucher, setSelectedVoucher] = useState(vouchers[0]);

  if (['028', '029', '030', '031', '032', '033'].includes(currentScreen)) {
    return (
      <VoucherFlow
        screen={currentScreen}
        setScreen={setCurrentScreen}
        voucher={selectedVoucher}
        vouchers={vouchers}
        userCoins={userCoins || 2450}
        onRedeem={(voucher) => {
          if (onRedeemSuccess(voucher) !== false) setCurrentScreen('030');
        }}
      />
    );
  }

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'green', label: 'Xanh' },
    { id: 'shopping', label: 'Mua sắm' },
    { id: 'food', label: 'Đồ dùng' },
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={`${currentScreen} / HỘ GIA ĐÌNH • ${currentScreen === '010' ? 'TRANG CHỦ' : currentScreen === '027' ? 'DANH MỤC QUÀ XANH' : 'ĐỔI THƯỞNG'}`}
        title={currentScreen === '010' ? 'Ưu đãi nổi bật' : currentScreen === '027' ? 'Ưu đãi theo sở thích' : 'Chợ quà xanh'}
      />

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* VÍ ĐIỂM CỦA BẠN BANNER */}
        <View style={styles.pointsBanner}>
          <Text style={styles.bannerSubtitle}>{currentScreen === '010' ? 'ĐIỂM XANH, QUÀ HAY' : currentScreen === '027' ? 'LỰA CHỌN BỀN VỮNG' : 'VÍ ĐIỂM CỦA BẠN'}</Text>
          <Text style={styles.bannerCoins}>{userCoins ? userCoins.toLocaleString() : '2.450'} Eco-Coins</Text>
          <Text style={styles.bannerCta}>{currentScreen === '010' ? 'Sống xanh có thưởng.' : currentScreen === '027' ? 'Đổi điểm xanh. Thêm thói quen tốt.' : 'Tái chế đều tay, đổi quà mỗi ngày →'}</Text>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchBar}>
          <MaterialCommunityIcons name="magnify" size={20} color={THEME.colors.textSub} />
          <TextInput
            placeholder="Tìm ưu đãi Cà phê, mua sắm, đồ dùng..."
            placeholderTextColor={THEME.colors.textSub}
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* CATEGORY CHIPS */}
        <View style={styles.chipRow}>
          {categories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={[styles.chip, activeCategory === c.id && styles.chipActive]}
              onPress={() => { setActiveCategory(c.id); setCurrentScreen('027'); }}
            >
              <Text style={[styles.chipText, activeCategory === c.id && styles.chipTextActive]}>
                {c.id === 'all' ? '● ' : ''}{c.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SECTION: GỢI Ý CHO BẠN */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionHeading}>{currentScreen === '010' ? 'Được yêu thích tuần này' : currentScreen === '027' ? 'Danh mục Xanh' : 'Gợi ý cho bạn'}</Text>
          <TouchableOpacity onPress={() => setCurrentScreen(currentScreen === '010' ? '027' : '010')}>
            <Text style={styles.seeMore}>{currentScreen === '027' ? 'Điểm thấp → cao' : 'Xem thêm'}</Text>
          </TouchableOpacity>
        </View>

        {vouchers.map((v, i) => (
          <TouchableOpacity key={i} style={styles.rewardCard} activeOpacity={0.9} onPress={() => { setSelectedVoucher(v); setCurrentScreen('028'); }}>
            <View style={styles.rewardIcon}>
              <MaterialCommunityIcons name="ticket-confirmation-outline" size={28} color={THEME.colors.forest} />
            </View>
            <View style={styles.rewardDetails}>
              <Text style={styles.rewardBrand}>{v.brand}</Text>
              <Text style={styles.rewardTitle}>{v.title}</Text>
              <Text style={styles.rewardCost}>{v.coins_cost} Eco-Coins • Còn {v.days_left || 12} ngày</Text>
            </View>
            <View style={styles.redeemBtn}>
              <Text style={styles.redeemBtnText}>Đổi ngay</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.walletLinks}>
          <TouchableOpacity style={styles.walletLink} onPress={() => setCurrentScreen('031')}><Text style={styles.walletLinkText}>Ví voucher của tôi</Text><MaterialCommunityIcons name="chevron-right" size={19} color={THEME.colors.forest} /></TouchableOpacity>
          <TouchableOpacity style={styles.walletLink} onPress={() => setCurrentScreen('033')}><Text style={styles.walletLinkText}>Lịch sử Eco-Coins</Text><MaterialCommunityIcons name="chevron-right" size={19} color={THEME.colors.forest} /></TouchableOpacity>
        </View>

        {/* DISCLAIMER */}
        <Text style={styles.disclaimer}>
          ⓘ Điểm không quy đổi thành tiền mặt. Mã voucher có hiệu lực áp dụng tại các chuỗi đối tác xanh trên toàn quốc.
        </Text>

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
  pointsBanner: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },
  bannerSubtitle: {
    color: THEME.colors.mintLight,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  bannerCoins: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '900',
    marginTop: 4,
  },
  bannerCta: {
    color: THEME.colors.mint,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: THEME.colors.textDark,
  },
  chipRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  chip: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: THEME.colors.forestDark,
    borderColor: THEME.colors.forestDark,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSub,
  },
  chipTextActive: {
    color: '#FFF',
    fontWeight: '800',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionHeading: {
    color: THEME.colors.textDark,
    fontSize: 16,
    fontWeight: '800',
  },
  seeMore: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '700',
  },
  rewardCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  rewardIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: THEME.colors.mintBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rewardDetails: {
    flex: 1,
  },
  rewardBrand: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  rewardTitle: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  rewardCost: {
    color: THEME.colors.forest,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  redeemBtn: {
    backgroundColor: THEME.colors.forestDark,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  redeemBtnText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
  },
  disclaimer: {
    color: THEME.colors.textSub,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  walletLinks: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  walletLink: {
    minHeight: 44,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
  },
  walletLinkText: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '700',
  },
});

