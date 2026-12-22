import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function ProfileScreen({ user, onOpenSettings, onOpenSupport }) {
  const menuItems = [
    { icon: 'account-edit-outline', title: 'Thông tin cá nhân', sub: 'Tên, số điện thoại, email', screen: '040' },
    { icon: 'map-marker-multiple-outline', title: 'Địa chỉ của tôi', sub: '2 địa chỉ đã lưu', screen: '041' },
    { icon: 'bell-ring-outline', title: 'Thông báo theo ý bạn', sub: 'Cập nhật chuyến thu gom & ưu đãi', screen: '042' },
    { icon: 'eye-outline', title: 'Hiển thị & trợ năng', sub: 'Cỡ chữ, tương phản cao', screen: '045' },
    { icon: 'help-circle-outline', title: 'Trợ giúp & phản hồi', sub: 'EcoZy luôn ở đây', screen: '043' },
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode="039 / HỘ GIA ĐÌNH • TÀI KHOẢN"
        title="Góc xanh của tôi"
      />

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {/* USER PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>NV</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{user.name || 'Lê Thị Nhật Vy'}</Text>
            <Text style={styles.profilePhone}>{user.phone || '0912 345 678'} • Thành viên từ 03/2026</Text>
            <View style={styles.rankBadge}>
              <MaterialCommunityIcons name="shield-star" size={14} color={THEME.colors.forest} />
              <Text style={styles.rankBadgeText}>NGƯỜI GIEO XANH • CẤP 3</Text>
            </View>
          </View>
        </View>

        {/* METRICS ROW */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Tổng tái chế</Text>
            <Text style={styles.statNumber}>{user.recycled_kg || '32,5'} kg</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Eco-Coins</Text>
            <Text style={[styles.statNumber, { color: THEME.colors.forest }]}>
              {user.eco_coins ? user.eco_coins.toLocaleString() : '2.450'}
            </Text>
          </View>
        </View>

        {/* MENU OPTIONS */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.menuItem}
              onPress={() => (item.screen === '043' ? onOpenSupport(item.screen) : onOpenSettings(item.screen))}
            >
              <View style={styles.menuIconWrap}>
                <MaterialCommunityIcons name={item.icon} size={22} color={THEME.colors.forest} />
              </View>
              <View style={styles.menuTextWrap}>
                <Text style={styles.menuTitle}>{item.title} · →</Text>
                <Text style={styles.menuSub}>{item.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* FOOTER APP VERSION */}
        <Text style={styles.versionText}>EcoZy 2.4.0 • Cùng bạn khép vòng tài nguyên</Text>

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
  profileCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: THEME.colors.forestDark,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '900',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    color: THEME.colors.textDark,
    fontSize: 17,
    fontWeight: '900',
  },
  profilePhone: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  rankBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.mintBg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  rankBadgeText: {
    color: THEME.colors.forest,
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statBox: {
    flex: 0.48,
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  statLabel: {
    color: THEME.colors.textSub,
    fontSize: 12,
    fontWeight: '600',
  },
  statNumber: {
    color: THEME.colors.textDark,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 4,
  },
  menuContainer: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    paddingVertical: 6,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F1',
  },
  menuIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: THEME.colors.mintBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuTextWrap: {
    flex: 1,
  },
  menuTitle: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  menuSub: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  versionText: {
    textAlign: 'center',
    color: THEME.colors.textSub,
    fontSize: 11,
    marginTop: 8,
  },
});

