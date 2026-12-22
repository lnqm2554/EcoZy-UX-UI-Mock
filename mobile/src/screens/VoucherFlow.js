import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function VoucherFlow({ screen, setScreen, voucher, vouchers, userCoins, onRedeem }) {
  const item = voucher || vouchers[0] || { brand: 'Lá Coffee', title: 'Giảm 30.000đ', coins_cost: 1200, days_left: 12 };
  const titles = {
    '028': 'Cà phê ngon, sống xanh',
    '029': 'Xác nhận đổi quà',
    '030': 'Quà xanh đã sẵn sàng',
    '031': 'Ví voucher của tôi',
    '032': `Voucher ${item.brand}`,
    '033': 'Lịch sử Eco-Coins',
  };
  const context = {
    '028': 'CHI TIẾT VOUCHER', '029': 'THANH TOÁN BẰNG ĐIỂM', '030': 'ĐỔI THƯỞNG THÀNH CÔNG',
    '031': 'QUÀ ĐÃ ĐỔI', '032': 'VOUCHER ĐÃ ĐỔI', '033': 'VÍ ĐIỂM',
  };

  const voucherRow = (entry, action = 'Mở voucher') => (
    <TouchableOpacity key={entry.brand} style={styles.voucherRow} onPress={() => setScreen('032')}>
      <View style={styles.voucherIcon}><MaterialCommunityIcons name="ticket-percent-outline" size={23} color={THEME.colors.forest} /></View>
      <View style={styles.voucherText}>
        <Text style={styles.brand}>{entry.brand}</Text>
        <Text style={styles.description}>{entry.title}</Text>
        <Text style={styles.meta}>{entry.coins_cost.toLocaleString()} Eco-Coins • Còn {entry.days_left || 12} ngày</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={22} color={THEME.colors.forest} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <EcoHeader contextCode={`${screen} / HỘ GIA ĐÌNH • ${context[screen]}`} title={titles[screen]} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {screen === '028' && (
          <>
            <View style={styles.offerHero}>
              <MaterialCommunityIcons name="coffee-outline" size={38} color={THEME.colors.mint} />
              <Text style={styles.offerBrand}>{item.brand.toUpperCase()} • ƯU ĐÃI ĐỘC QUYỀN</Text>
              <Text style={styles.offerTitle}>{item.title}</Text>
              <Text style={styles.offerSub}>Dành cho đơn đồ uống từ 80.000đ. Một chút thưởng cho hành trình xanh của bạn.</Text>
            </View>
            <View style={styles.infoCard}>
              <InfoRow label="Điểm cần đổi" value={`${item.coins_cost.toLocaleString()} Eco-Coins`} />
              <InfoRow label="Hiệu lực" value="Đến 06/11/2026" />
              <InfoRow label="Áp dụng" value="12 cửa hàng Đà Nẵng" />
            </View>
            <Text style={styles.sectionTitle}>Điều kiện sử dụng</Text>
            <Text style={styles.terms}>Mỗi hóa đơn dùng một mã. Không áp dụng cùng ưu đãi khác. Xuất trình QR trước khi thanh toán.</Text>
            <Notice text="Voucher không hoàn điểm sau khi đổi. Vui lòng kiểm tra điều kiện trước khi xác nhận." />
            <PrimaryButton title={`Đổi với ${item.coins_cost.toLocaleString()} Eco-Coins`} onPress={() => setScreen('029')} />
          </>
        )}

        {screen === '029' && (
          <>
            <View style={styles.offerSummary}>
              <View style={styles.voucherIcon}><MaterialCommunityIcons name="ticket-percent-outline" size={25} color={THEME.colors.forest} /></View>
              <View style={styles.voucherText}><Text style={styles.brand}>{item.brand}</Text><Text style={styles.description}>{item.title}</Text><Text style={styles.meta}>{item.coins_cost.toLocaleString()} Eco-Coins</Text></View>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Chi tiết đổi điểm</Text>
              <InfoRow label="Số dư hiện tại" value={`${userCoins.toLocaleString()} Eco-Coins`} />
              <InfoRow label="Điểm sử dụng" value={`−${item.coins_cost.toLocaleString()} Eco-Coins`} />
              <InfoRow label="Số dư sau khi đổi" value={`${Math.max(0, userCoins - item.coins_cost).toLocaleString()} Eco-Coins`} strong />
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.sectionTitle}>Voucher sẽ nằm ở đâu?</Text>
              <Text style={styles.terms}>Mã ưu đãi được lưu ngay vào Ví voucher của tôi và có thể dùng tại cửa hàng {item.brand}.</Text>
            </View>
            <Notice text="Đổi điểm là thao tác không thể hoàn tác. Bạn đã đọc và đồng ý với điều kiện sử dụng voucher." />
            <PrimaryButton title={`Xác nhận đổi ${item.coins_cost.toLocaleString()} điểm`} onPress={() => onRedeem(item)} />
            <TextButton title="Quay lại chi tiết" onPress={() => setScreen('028')} />
          </>
        )}

        {screen === '030' && (
          <>
            <View style={styles.successHero}>
              <View style={styles.successIcon}><MaterialCommunityIcons name="check" size={44} color="#FFF" /></View>
              <Text style={styles.successTitle}>Đổi quà thành công!</Text>
              <Text style={styles.terms}>Một ly cà phê, thêm niềm vui sống xanh. Voucher đã được lưu vào ví.</Text>
            </View>
            <View style={styles.infoCard}>
              {voucherRow(item)}
              <InfoRow label="Đã sử dụng" value={`−${item.coins_cost.toLocaleString()} Eco-Coins`} />
              <InfoRow label="Số dư còn lại" value={`${Math.max(0, userCoins).toLocaleString()} Eco-Coins`} strong />
              <InfoRow label="Mã đổi thưởng" value="DT-261025-128" />
            </View>
            <Notice text={`Mang QR trong ví đến ${item.brand} và xuất trình trước khi thanh toán.`} />
            <PrimaryButton title="Mở voucher của tôi" onPress={() => setScreen('031')} />
            <TextButton title="Khám phá ưu đãi khác" onPress={() => setScreen('026')} />
          </>
        )}

        {screen === '031' && (
          <>
            <View style={styles.walletStats}>
              <Text style={styles.walletStatActive}>Có thể dùng  ·  2</Text>
              <Text style={styles.walletStat}>Đã dùng  ·  3</Text>
              <Text style={styles.walletStat}>Hết hạn  ·  1</Text>
            </View>
            <Notice text="Bạn có 1 voucher sắp hết hạn. Dùng ngay để không bỏ lỡ nhé!" />
            <Text style={styles.sectionTitle}>Sẵn sàng sử dụng</Text>
            {(vouchers.length ? vouchers : [item]).map((entry) => voucherRow(entry))}
            <TouchableOpacity style={styles.usageCard} onPress={() => setScreen('032')}>
              <Text style={[styles.brand, { color: THEME.colors.forest }]}>Cách sử dụng voucher  ·  →</Text>
              <Text style={[styles.description, { color: THEME.colors.forest }]}>Mở ưu đãi → Đưa QR cho nhân viên</Text>
            </TouchableOpacity>
            <Text style={styles.terms}>Không chia sẻ mã QR công khai. Voucher chỉ có hiệu lực khi chưa sử dụng.</Text>
          </>
        )}

        {screen === '032' && (
          <>
            <View style={styles.qrVoucher}>
              <View style={styles.statusPill}><View style={styles.statusDot} /><Text style={styles.statusText}>CHƯA SỬ DỤNG</Text></View>
              <Text style={styles.qrTitle}>{item.title}</Text>
              <Text style={styles.qrSub}>Cho đơn từ 80.000đ tại {item.brand}.</Text>
              <MaterialCommunityIcons name="qrcode" size={164} color={THEME.colors.forest} style={styles.qrIcon} />
              <Text style={styles.qrCode}>LA-ECO-128042</Text>
              <Text style={styles.description}>Mã QR minh họa • không dùng để giao dịch</Text>
            </View>
            <View style={styles.infoCard}>
              <InfoRow label="Hạn sử dụng" value="06/11/2026" />
              <InfoRow label="Ngày đổi" value="25/10/2026 • 09:35" />
              <InfoRow label="Điểm đã đổi" value={`${item.coins_cost.toLocaleString()} Eco-Coins`} />
            </View>
            <Notice text="Đưa mã cho nhân viên trước khi thanh toán. Mỗi mã dùng một lần, không quy đổi thành tiền mặt." />
            <TextButton title="Quay lại ví voucher" onPress={() => setScreen('031')} />
          </>
        )}

        {screen === '033' && (
          <>
            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>SỐ DƯ KHẢ DỤNG</Text>
              <Text style={styles.balanceValue}>{userCoins.toLocaleString()}</Text>
              <Text style={styles.balanceCaption}>Eco-Coins • cập nhật 09:41</Text>
            </View>
            <View style={styles.walletStats}><Text style={styles.walletStatActive}>Tất cả</Text><Text style={styles.walletStat}>Tích điểm</Text><Text style={styles.walletStat}>Đổi điểm</Text></View>
            <Text style={styles.sectionTitle}>Hôm nay, 25/10</Text>
            <Ledger title={`Đổi voucher ${item.brand}`} value={`−${item.coins_cost.toLocaleString()}`} detail="09:35 • DT-261025-128" negative />
            <Ledger title="Thu gom #ECO-0842" value="+850" detail="10:05 • 8,5 kg đã xác nhận" />
            <Text style={styles.sectionTitle}>Tuần trước</Text>
            <Ledger title="Thử thách 7 ngày xanh" value="+200" detail="20/10 • Hoàn thành mục tiêu" />
            <Ledger title="Thu gom #ECO-0815" value="+600" detail="18/10 • 6,0 kg" />
            <Notice text="Điểm tích lũy từ hoạt động đã được xác nhận." />
          </>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value, strong }) {
  return <View style={styles.infoRow}><Text style={styles.infoLabel}>{label}</Text><Text style={[styles.infoValue, strong && styles.infoValueStrong]}>{value}</Text></View>;
}

function Notice({ text }) {
  return <View style={styles.notice}><MaterialCommunityIcons name="information-outline" size={17} color={THEME.colors.forest} /><Text style={styles.noticeText}>{text}</Text></View>;
}

function PrimaryButton({ title, onPress }) {
  return <TouchableOpacity style={styles.primaryButton} onPress={onPress}><Text style={styles.primaryText}>{title}</Text></TouchableOpacity>;
}

function TextButton({ title, onPress }) {
  return <TouchableOpacity style={styles.textButton} onPress={onPress}><Text style={styles.textButtonText}>{title}</Text></TouchableOpacity>;
}

function Ledger({ title, value, detail, negative }) {
  return <View style={styles.ledgerRow}><View style={styles.ledgerIcon}><MaterialCommunityIcons name={negative ? 'ticket-outline' : 'leaf'} size={21} color={THEME.colors.forest} /></View><View style={styles.voucherText}><Text style={styles.brand}>{title}</Text><Text style={styles.description}>{detail}</Text></View><Text style={[styles.ledgerValue, negative && styles.ledgerNegative]}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 92 },
  offerHero: { backgroundColor: THEME.colors.forestDark, borderRadius: 20, padding: 20, marginBottom: 14 },
  offerBrand: { color: THEME.colors.mintLight, fontSize: 11, fontWeight: '800', marginTop: 15 },
  offerTitle: { color: '#FFF', fontSize: 24, lineHeight: 30, fontWeight: '900', marginTop: 6 },
  offerSub: { color: THEME.colors.mintLight, fontSize: 13, lineHeight: 19, marginTop: 8 },
  infoCard: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 16, padding: 15, marginBottom: 12 },
  infoRow: { minHeight: 34, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#EEF2EF', gap: 12 },
  infoLabel: { flex: 1, color: THEME.colors.textSub, fontSize: 12 },
  infoValue: { maxWidth: '58%', color: THEME.colors.textDark, fontSize: 12, fontWeight: '600', textAlign: 'right' },
  infoValueStrong: { color: THEME.colors.forest, fontWeight: '900' },
  sectionTitle: { color: THEME.colors.textDark, fontSize: 15, fontWeight: '800', marginBottom: 9, marginTop: 5 },
  terms: { color: THEME.colors.textSub, fontSize: 12, lineHeight: 18, marginBottom: 12 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: THEME.colors.mintBg, borderRadius: 13, padding: 12, marginBottom: 13 },
  noticeText: { flex: 1, color: THEME.colors.forest, fontSize: 11, lineHeight: 17 },
  primaryButton: { minHeight: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 14, marginBottom: 7 },
  primaryText: { color: '#FFF', fontSize: 14, fontWeight: '800', textAlign: 'center', paddingHorizontal: 12 },
  textButton: { alignItems: 'center', paddingVertical: 11 },
  textButtonText: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700' },
  offerSummary: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 16, padding: 14, marginBottom: 13 },
  voucherRow: { minHeight: 82, flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderBottomWidth: 1, borderColor: THEME.colors.border, paddingVertical: 12, paddingHorizontal: 8 },
  voucherIcon: { width: 42, height: 42, borderRadius: 13, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.mintBg, marginRight: 10 },
  voucherText: { flex: 1 },
  brand: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '800' },
  description: { color: THEME.colors.textSub, fontSize: 11, lineHeight: 16, marginTop: 2 },
  meta: { color: THEME.colors.forest, fontSize: 11, fontWeight: '700', marginTop: 4 },
  successHero: { alignItems: 'center', paddingVertical: 22 },
  successIcon: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, marginBottom: 15 },
  successTitle: { color: THEME.colors.textDark, fontSize: 22, fontWeight: '900', marginBottom: 7 },
  walletStats: { minHeight: 46, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 14, marginBottom: 12, paddingHorizontal: 6 },
  walletStat: { color: THEME.colors.textSub, fontSize: 11, fontWeight: '600' },
  walletStatActive: { color: THEME.colors.forest, fontSize: 11, fontWeight: '800' },
  usageCard: { backgroundColor: THEME.colors.mintBg, borderRadius: 14, padding: 14, marginTop: 14, marginBottom: 10 },
  qrVoucher: { alignItems: 'center', backgroundColor: THEME.colors.surface, borderRadius: 18, borderWidth: 1, borderColor: THEME.colors.border, padding: 18, marginBottom: 13 },
  statusPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: THEME.colors.mintBg, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: THEME.colors.forest },
  statusText: { color: THEME.colors.forest, fontSize: 10, fontWeight: '800' },
  qrTitle: { color: THEME.colors.textDark, fontSize: 21, fontWeight: '900', marginTop: 15, textAlign: 'center' },
  qrSub: { color: THEME.colors.textSub, fontSize: 12, marginTop: 4 },
  qrIcon: { marginVertical: 12 },
  qrCode: { color: THEME.colors.forest, fontSize: 16, fontWeight: '900', letterSpacing: 1 },
  balanceCard: { alignItems: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 18, padding: 20, marginBottom: 14 },
  balanceLabel: { color: THEME.colors.mintLight, fontSize: 11, fontWeight: '700' },
  balanceValue: { color: '#FFF', fontSize: 36, fontWeight: '900', marginTop: 5 },
  balanceCaption: { color: THEME.colors.mintLight, fontSize: 12 },
  ledgerRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderBottomWidth: 1, borderColor: THEME.colors.border, paddingHorizontal: 10 },
  ledgerIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.mintBg, marginRight: 10 },
  ledgerValue: { color: THEME.colors.forest, fontSize: 13, fontWeight: '800' },
  ledgerNegative: { color: '#A64E3B' },
});
