import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../../theme';
import EcoHeader from '../../components/EcoHeader';

export default function CommunityFlow({ onBackHome }) {
  // Screens: '034' (Nhịp sống xanh feed), '035' (Bảng xếp hạng Người gieo xanh), '036' (7 ngày xanh hơn)
  const [activeTab, setActiveTab] = useState('034');

  const leaderboards = [
    { rank: 1, name: 'Trần Văn Hoàng', kg: '142 kg', coins: '12.450', badge: '🥇' },
    { rank: 2, name: 'Lê Thị Nhật Vy (Bạn)', kg: '32,5 kg', coins: '2.450', badge: '🥈' },
    { rank: 3, name: 'Nguyễn Mai Anh', kg: '28,0 kg', coins: '1.920', badge: '🥉' },
    { rank: 4, name: 'Đặng Minh Khang', kg: '19,5 kg', coins: '1.450', badge: '🌿' },
  ];

  const challenges = [
    { day: 'Ngày 1', title: 'Thu gom 5 chai nhựa rỗng', done: true },
    { day: 'Ngày 2', title: 'Ép phẳng và bó giấy carton', done: true },
    { day: 'Ngày 3', title: 'Quét rác thử nghiệm bằng AI', done: true },
    { day: 'Ngày 4', title: 'Đặt lịch thu gom tại nhà', done: false },
    { day: 'Ngày 5', title: 'Đổi voucher cà phê xanh', done: false },
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={
          activeTab === '034'
            ? '034 / HỘ GIA ĐÌNH • CỘNG ĐỒNG'
            : activeTab === '035'
            ? '035 / HỘ GIA ĐÌNH • BẢNG XẾP HẠNG'
            : activeTab === '036'
            ? '036 / HỘ GIA ĐÌNH • THỬ THÁCH'
            : activeTab === '037'
            ? '037 / HỘ GIA ĐÌNH • CẨM NANG XANH'
            : '038 / HỘ GIA ĐÌNH • CHIA SẺ THÀNH TÍCH'
        }
        title={
          activeTab === '034'
            ? 'Nhịp sống xanh'
            : activeTab === '035'
            ? 'Những người gieo xanh'
            : activeTab === '036'
            ? '7 ngày xanh hơn'
            : activeTab === '037'
            ? 'Tái chế từ điều nhỏ'
            : 'Lan tỏa vòng xanh'
        }
      />

      {/* TOP SUB-NAV TABS */}
      <View style={styles.subTabs}>
        <TouchableOpacity
          style={[styles.subTabItem, activeTab === '034' && styles.subTabItemActive]}
          onPress={() => setActiveTab('034')}
        >
          <Text style={[styles.subTabText, activeTab === '034' && styles.subTabTextActive]}>Tin tức</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.subTabItem, activeTab === '035' && styles.subTabItemActive]}
          onPress={() => setActiveTab('035')}
        >
          <Text style={[styles.subTabText, activeTab === '035' && styles.subTabTextActive]}>Xếp hạng</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.subTabItem, activeTab === '036' && styles.subTabItemActive]}
          onPress={() => setActiveTab('036')}
        >
          <Text style={[styles.subTabText, activeTab === '036' && styles.subTabTextActive]}>Thử thách tuần</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* SCREEN 034: NHỊP SỐNG XANH */}
        {activeTab === '034' && (
          <View>
            <View style={styles.heroArticleCard}>
              <View style={styles.articleBadge}>
                <Text style={styles.articleBadgeText}>GÓC MÔI TRƯỜNG • 5 PHÚT ĐỌC</Text>
              </View>
              <Text style={styles.articleTitle}>Thành phố xanh bắt đầu từ mỗi mái nhà</Text>
              <Text style={styles.articleAuthor}>EcoZy biên tập • 25/10/2026</Text>
              <Text style={styles.articleExcerpt}>
                Mô hình tuần hoàn rác thải thông minh tại Đà Nẵng đã giúp giảm 45 tấn phát thải CO₂ trong tháng qua.
              </Text>
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Mẹo hay phân loại</Text>
            </View>

            <TouchableOpacity style={styles.guideCard} onPress={() => setActiveTab('037')}>
              <MaterialCommunityIcons name="lightbulb-on-outline" size={26} color={THEME.colors.forest} />
              <View style={styles.guideContent}>
                <Text style={styles.guideTitle}>3 bước để chai nhựa sẵn sàng tái chế · →</Text>
                <Text style={styles.guideSub}>Hướng dẫn phân loại chuẩn • 5 phút đọc</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.guideCard} onPress={() => setActiveTab('037')}>
              <MaterialCommunityIcons name="battery-alert-variant-outline" size={26} color="#E74C3C" />
              <View style={styles.guideContent}>
                <Text style={styles.guideTitle}>Quy trình gom rác điện tử an toàn · →</Text>
                <Text style={styles.guideSub}>Ngăn ngừa ô nhiễm kim loại nặng</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* SCREEN 035: NHỮNG NGƯỜI GIEO XANH (BẢNG XẾP HẠNG) */}
        {activeTab === '035' && (
          <View>
            <View style={styles.leaderboardCard}>
              <Text style={styles.leaderboardSub}>KHU VỰC HẢI CHÂU • THÁNG 10</Text>
              <Text style={styles.leaderboardTitle}>Bảng xếp hạng đóng góp xanh</Text>

              {leaderboards.map((user, idx) => (
                <View key={idx} style={[styles.rankRow, user.rank === 2 && styles.rankRowMe]}>
                  <Text style={styles.rankBadgeIcon}>{user.badge}</Text>
                  <View style={styles.rankUserInfo}>
                    <Text style={styles.rankUserName}>{user.name}</Text>
                    <Text style={styles.rankUserKg}>Đã gom: {user.kg}</Text>
                  </View>
                  <Text style={styles.rankCoins}>+{user.coins} xu</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* SCREEN 036: 7 NGÀY XANH HƠN (THỬ THÁCH) */}
        {activeTab === '036' && (
          <View>
            <View style={styles.challengeBanner}>
              <Text style={styles.challengeBannerTitle}>Chuỗi 7 ngày xanh hơn 🌿</Text>
              <Text style={styles.challengeBannerSub}>Hoàn thành thử thách để nhận huy hiệu độc quyền và 500 Eco-Coins</Text>
            </View>

            {challenges.map((c, i) => (
              <View key={i} style={styles.challengeItem}>
                <MaterialCommunityIcons
                  name={c.done ? 'checkbox-marked-circle' : 'checkbox-blank-circle-outline'}
                  size={24}
                  color={c.done ? THEME.colors.mint : THEME.colors.textSub}
                />
                <View style={styles.challengeInfo}>
                  <Text style={styles.challengeDay}>{c.day}</Text>
                  <Text style={[styles.challengeText, c.done && styles.challengeTextDone]}>{c.title}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity style={styles.shareAction} onPress={() => setActiveTab('038')}>
              <MaterialCommunityIcons name="share-variant" size={19} color={THEME.colors.forest} />
              <Text style={styles.shareActionText}>Chia sẻ dấu chân xanh của tôi</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === '037' && (
          <View>
            <View style={styles.articleDetailHero}>
              <MaterialCommunityIcons name="leaf-circle-outline" size={50} color={THEME.colors.mint} />
              <Text style={styles.articleBadgeText}>HƯỚNG DẪN • 4 PHÚT ĐỌC</Text>
            </View>
            <Text style={styles.articleDetailTitle}>3 bước để chai nhựa sẵn sàng tái chế</Text>
            <Text style={styles.articleAuthor}>Đội ngũ EcoZy • 24/10/2026 • 328 lượt lưu</Text>
            <Text style={styles.articleDetailBody}>Một chiếc chai sạch giúp việc phân loại tại trạm dễ dàng hơn. Bạn chỉ cần chuẩn bị như sau:</Text>
            {[
              ['1. Đổ hết và tráng sạch', 'Loại bỏ nước, thức ăn còn sót lại.'],
              ['2. Để khô và ép dẹt', 'Tiết kiệm diện tích trong túi thu gom.'],
              ['3. Gom riêng theo vật liệu', 'Để nắp và chai theo hướng dẫn tại trạm.'],
            ].map(([title, detail]) => (
              <View key={title} style={styles.articleStep}>
                <Text style={styles.articleStepTitle}>{title}</Text>
                <Text style={styles.articleStepBody}>{detail}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.shareAction} onPress={() => Alert.alert('Đã lưu', 'Hướng dẫn đã được thêm vào cẩm nang của bạn.')}>
              <MaterialCommunityIcons name="bookmark-outline" size={19} color={THEME.colors.forest} />
              <Text style={styles.shareActionText}>Lưu vào cẩm nang của tôi</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.backAction} onPress={() => setActiveTab('034')}><Text style={styles.subTabTextActive}>Quay lại cộng đồng</Text></TouchableOpacity>
          </View>
        )}

        {activeTab === '038' && (
          <View>
            <View style={styles.shareHero}>
              <MaterialCommunityIcons name="sprout" size={34} color={THEME.colors.mint} />
              <Text style={styles.shareEyebrow}>ECOZY • DẤU CHÂN XANH CỦA TÔI</Text>
              <Text style={styles.shareWeight}>32,5 kg</Text>
              <Text style={styles.shareCaption}>rác đã tìm thấy vòng đời mới</Text>
              <Text style={styles.shareName}>Lê Thị Nhật Vy • Tháng 10/2026</Text>
              <Text style={styles.shareMessage}>8 lần thu gom. Hàng trăm lựa chọn tốt hơn.</Text>
            </View>
            <Text style={styles.sectionTitle}>CÙNG NHAU, MÌNH LÀM ĐƯỢC NHIỀU HƠN</Text>
            <View style={styles.shareNote}><Text style={styles.articleDetailBody}>Mỗi lần phân loại là một lần chọn sống xanh. Cùng mình nhé! #EcoZy</Text></View>
            <View style={styles.socialRow}>{['Facebook', 'Zalo', 'Instagram'].map((social) => <View key={social} style={styles.socialChip}><Text style={styles.socialText}>{social}</Text></View>)}</View>
            <Text style={styles.articleAuthor}>Chỉ chia sẻ thành tích, không kèm địa chỉ hoặc số điện thoại.</Text>
            <TouchableOpacity style={styles.primaryShareButton} onPress={() => Alert.alert('Đã chia sẻ', 'Cảm ơn bạn đã lan tỏa vòng xanh.')}><Text style={styles.primaryShareText}>Chia sẻ thành tích</Text></TouchableOpacity>
            <TouchableOpacity style={styles.backAction} onPress={() => setActiveTab('036')}><Text style={styles.subTabTextActive}>Quay lại</Text></TouchableOpacity>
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
  subTabs: {
    flexDirection: 'row',
    backgroundColor: 'rgba(53, 78, 64, 0.72)',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingHorizontal: 20,
  },
  subTabItem: {
    paddingVertical: 12,
    marginRight: 20,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  subTabItemActive: {
    borderBottomColor: THEME.colors.forest,
  },
  subTabText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.textSub,
  },
  subTabTextActive: {
    color: THEME.colors.forest,
    fontWeight: '900',
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  heroArticleCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 16,
  },
  articleBadge: {
    backgroundColor: THEME.colors.mintBg,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  articleBadgeText: {
    color: THEME.colors.forest,
    fontSize: 10,
    fontWeight: '800',
  },
  articleTitle: {
    color: THEME.colors.textDark,
    fontSize: 18,
    fontWeight: '900',
    lineHeight: 24,
  },
  articleAuthor: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 4,
    marginBottom: 10,
  },
  articleExcerpt: {
    color: THEME.colors.textDark,
    fontSize: 13,
    lineHeight: 18,
  },
  sectionHeader: {
    marginBottom: 10,
  },
  sectionTitle: {
    color: THEME.colors.textDark,
    fontSize: 16,
    fontWeight: '800',
  },
  guideCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  guideContent: {
    flex: 1,
    marginLeft: 12,
  },
  guideTitle: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  guideSub: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  leaderboardCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  leaderboardSub: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  leaderboardTitle: {
    color: THEME.colors.textDark,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 2,
    marginBottom: 14,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F8F6',
  },
  rankRowMe: {
    backgroundColor: THEME.colors.mintBg,
    borderRadius: 12,
    paddingHorizontal: 8,
  },
  rankBadgeIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  rankUserInfo: {
    flex: 1,
  },
  rankUserName: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  rankUserKg: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 1,
  },
  rankCoins: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '900',
  },
  challengeBanner: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  challengeBannerTitle: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '900',
  },
  challengeBannerSub: {
    color: THEME.colors.mintLight,
    fontSize: 12,
    marginTop: 4,
  },
  challengeItem: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  challengeInfo: {
    marginLeft: 12,
    flex: 1,
  },
  challengeDay: {
    color: THEME.colors.textSub,
    fontSize: 11,
    fontWeight: '700',
  },
  challengeText: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 2,
  },
  challengeTextDone: {
    textDecorationLine: 'line-through',
    color: THEME.colors.textSub,
  },
  articleDetailHero: { height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 18, marginBottom: 15 },
  articleDetailTitle: { color: THEME.colors.textDark, fontSize: 22, lineHeight: 28, fontWeight: '900' },
  articleDetailBody: { color: THEME.colors.textDark, fontSize: 13, lineHeight: 20 },
  articleStep: { backgroundColor: THEME.colors.surface, borderRadius: 14, padding: 14, marginBottom: 9, borderWidth: 1, borderColor: THEME.colors.border },
  articleStepTitle: { color: THEME.colors.forest, fontSize: 14, fontWeight: '800', marginBottom: 3 },
  articleStepBody: { color: THEME.colors.textSub, fontSize: 12, lineHeight: 18 },
  shareAction: { minHeight: 48, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: THEME.colors.mintBg, borderRadius: 14, marginTop: 10 },
  shareActionText: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700' },
  backAction: { alignItems: 'center', paddingVertical: 13 },
  shareHero: { alignItems: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 18, padding: 20, marginBottom: 15 },
  shareEyebrow: { color: THEME.colors.mintLight, fontSize: 10, fontWeight: '800', marginTop: 8 },
  shareWeight: { color: '#FFF', fontSize: 42, fontWeight: '900', marginTop: 8 },
  shareCaption: { color: THEME.colors.mintLight, fontSize: 12 },
  shareName: { color: '#FFF', fontSize: 12, fontWeight: '700', marginTop: 13 },
  shareMessage: { color: '#FFF', fontSize: 14, fontWeight: '700', marginTop: 9, textAlign: 'center' },
  shareNote: { backgroundColor: THEME.colors.surface, borderRadius: 14, padding: 13, marginVertical: 10 },
  socialRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  socialChip: { flex: 1, minHeight: 38, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.mintBg, borderRadius: 12 },
  socialText: { color: THEME.colors.forest, fontSize: 12, fontWeight: '700' },
  primaryShareButton: { height: 48, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 14 },
  primaryShareText: { color: '#FFF', fontSize: 14, fontWeight: '800' },
});

