import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../../theme';
import EcoHeader from '../../components/EcoHeader';

export default function AccountSettingsFlow({ user, onBackHome, initialScreen = '041' }) {
  // Screens: '040' (Chỉnh sửa thông tin), '041' (Địa chỉ của tôi), '042' (Thông báo), '045' (Hiển thị & trợ năng)
  const [activeScreen, setActiveScreen] = useState(initialScreen);

  const addresses = [
    {
      type: 'NHÀ RIÊNG • MẶC ĐỊNH',
      name: 'Lê Thị Nhật Vy · 0912 345 678',
      address: '24 Nguyễn Thị Minh Khai, Hải Châu, Đà Nẵng',
      note: 'Ghi chú: Cổng màu xanh',
      default: true,
    },
    {
      type: 'VĂN PHÒNG',
      name: 'Lê Thị Nhật Vy · 0912 345 678',
      address: 'Tầng 4, Tòa nhà Software Park, Hải Châu, Đà Nẵng',
      note: 'Ghi chú: Giao giờ hành chính',
      default: false,
    },
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={
          activeScreen === '040'
            ? '040 / HỘ GIA ĐÌNH • TÀI KHOẢN'
            : activeScreen === '041'
            ? '041 / HỘ GIA ĐÌNH • ĐỊA CHỈ'
            : activeScreen === '042'
            ? '042 / HỘ GIA ĐÌNH • THÔNG BÁO'
            : '045 / HỘ GIA ĐÌNH • TRỢ NĂNG'
        }
        title={
          activeScreen === '040'
            ? 'Chỉnh sửa thông tin'
            : activeScreen === '041'
            ? 'Địa chỉ của tôi'
            : activeScreen === '042'
            ? 'Cài đặt thông báo'
            : 'Hiển thị & trợ năng'
        }
      />

      {/* TOP TOGGLE */}
      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '040' && styles.navBtnActive]}
          onPress={() => setActiveScreen('040')}
        >
          <Text style={[styles.navBtnText, activeScreen === '040' && styles.navBtnTextActive]}>Hồ sơ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '041' && styles.navBtnActive]}
          onPress={() => setActiveScreen('041')}
        >
          <Text style={[styles.navBtnText, activeScreen === '041' && styles.navBtnTextActive]}>Địa chỉ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '042' && styles.navBtnActive]}
          onPress={() => setActiveScreen('042')}
        >
          <Text style={[styles.navBtnText, activeScreen === '042' && styles.navBtnTextActive]}>Thông báo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, activeScreen === '045' && styles.navBtnActive]}
          onPress={() => setActiveScreen('045')}
        >
          <Text style={[styles.navBtnText, activeScreen === '045' && styles.navBtnTextActive]}>Trợ năng</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        {activeScreen === '040' && (
          <View>
            <View style={styles.profileEditHero}>
              <View style={styles.profileEditAvatar}><Text style={styles.profileEditAvatarText}>NV</Text></View>
              <TouchableOpacity onPress={() => Alert.alert('Ảnh đại diện', 'Chọn ảnh từ thư viện của bạn.')}>
                <Text style={styles.editBtnText}>Thay ảnh đại diện</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.editField}><Text style={styles.settingTitle}>Họ và tên</Text><TextInput style={styles.editInput} defaultValue={user.name || 'Lê Thị Nhật Vy'} /></View>
            <View style={styles.editField}><Text style={styles.settingTitle}>Số điện thoại đã xác thực</Text><TextInput style={styles.editInput} defaultValue={user.phone || '0912 345 678'} keyboardType="phone-pad" /></View>
            <View style={styles.editField}><Text style={styles.settingTitle}>Email</Text><TextInput style={styles.editInput} defaultValue="lethinhatvy@example.com" keyboardType="email-address" /></View>
            <View style={styles.editField}><Text style={styles.settingTitle}>Ngày sinh</Text><TextInput style={styles.editInput} defaultValue="15/06/1996" /></View>
            <TouchableOpacity style={styles.editField} onPress={() => Alert.alert('Giới tính', 'Nữ')}>
              <Text style={styles.settingTitle}>Giới tính (không bắt buộc)</Text>
              <Text style={styles.editInput}>Nữ  ⌄</Text>
            </TouchableOpacity>
            <Text style={styles.settingsNotice}>ⓘ Thay đổi số điện thoại cần xác thực lại bằng OTP để bảo vệ tài khoản.</Text>
            <TouchableOpacity style={styles.addBtn} onPress={() => Alert.alert('Đã lưu', 'Thông tin cá nhân đã được cập nhật.')}>
              <Text style={styles.addBtnText}>Lưu thay đổi</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* SCREEN 041: ĐỊA CHỈ CỦA TÔI */}
        {activeScreen === '041' && (
          <View>
            <View style={styles.mapThumb}>
              <MaterialCommunityIcons name="map" size={32} color={THEME.colors.mint} />
              <Text style={styles.mapThumbText}>200 m • Bản đồ minh họa khu vực Hải Châu</Text>
            </View>

            {addresses.map((a, idx) => (
              <View key={idx} style={styles.addrCard}>
                <View style={styles.addrTypeRow}>
                  <Text style={styles.addrType}>{a.type}</Text>
                  {a.default && <Text style={styles.defaultTag}>✓ Đang chọn</Text>}
                </View>
                <Text style={styles.addrName}>{a.name}</Text>
                <Text style={styles.addrText}>{a.address}</Text>
                <Text style={styles.addrNote}>{a.note}</Text>
                <TouchableOpacity
                  style={styles.editBtn}
                  onPress={() => Alert.alert('Chỉnh sửa', 'Cập nhật địa chỉ này')}
                >
                  <Text style={styles.editBtnText}>Chỉnh sửa địa chỉ</Text>
                </TouchableOpacity>
              </View>
            ))}

            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => Alert.alert('Thêm địa chỉ', 'Thêm địa chỉ thu gom mới')}
            >
              <MaterialCommunityIcons name="plus" size={20} color="#FFF" />
              <Text style={styles.addBtnText}>Thêm điểm thu gom mới</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* SCREEN 042: CÀI ĐẶT THÔNG BÁO */}
        {activeScreen === '042' && (
          <View style={styles.cardBox}>
            <View style={styles.settingItem}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Thông báo khi Ve Ve nhận đơn</Text>
                <Text style={styles.settingSub}>Nhận cập nhật thời gian thực khi xe đang di chuyển đến</Text>
              </View>
              <MaterialCommunityIcons name="toggle-switch" size={36} color={THEME.colors.forest} />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Nhắc nhở gom rác định kỳ</Text>
                <Text style={styles.settingSub}>Thông báo vào sáng thứ 7 hoặc chủ nhật</Text>
              </View>
              <MaterialCommunityIcons name="toggle-switch" size={36} color={THEME.colors.forest} />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Ưu đãi & voucher mới</Text>
                <Text style={styles.settingSub}>Mã giảm giá từ các đối tác xanh</Text>
              </View>
              <MaterialCommunityIcons name="toggle-switch-off" size={36} color={THEME.colors.textSub} />
            </View>
          </View>
        )}

        {/* SCREEN 045: HIỂN THỊ & TRỢ NĂNG */}
        {activeScreen === '045' && (
          <View style={styles.cardBox}>
            <View style={styles.settingItem}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Độ tương phản cao</Text>
                <Text style={styles.settingSub}>Tối ưu độ rõ nét cho người lớn tuổi</Text>
              </View>
              <MaterialCommunityIcons name="toggle-switch-off" size={36} color={THEME.colors.textSub} />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>Âm thanh phản hồi khi AI quét rác</Text>
                <Text style={styles.settingSub}>Phát tiếng chuông báo khi nhận diện vật liệu thành công</Text>
              </View>
              <MaterialCommunityIcons name="toggle-switch" size={36} color={THEME.colors.forest} />
            </View>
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
  mapThumb: {
    height: 90,
    backgroundColor: '#162C21',
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  mapThumbText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 10,
  },
  addrCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  addrTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  addrType: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  defaultTag: {
    color: THEME.colors.mint,
    fontSize: 11,
    fontWeight: '800',
  },
  addrName: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  addrText: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginBottom: 4,
  },
  addrNote: {
    color: THEME.colors.textSub,
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  editBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  editBtnText: {
    color: THEME.colors.forest,
    fontSize: 12,
    fontWeight: '800',
  },
  addBtn: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  addBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 6,
  },
  cardBox: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F8F6',
  },
  settingTextWrap: {
    flex: 1,
    marginRight: 10,
  },
  settingTitle: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '800',
  },
  settingSub: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginTop: 2,
  },
  profileEditHero: {
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
  },
  profileEditAvatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.colors.forestDark,
    marginBottom: 8,
  },
  profileEditAvatarText: { color: '#FFF', fontSize: 22, fontWeight: '800' },
  editField: {
    backgroundColor: THEME.colors.surface,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 10,
  },
  editInput: { color: THEME.colors.textDark, fontSize: 14, fontWeight: '600', paddingVertical: 4 },
  settingsNotice: { color: THEME.colors.textSub, fontSize: 12, lineHeight: 18, marginVertical: 8 },
});

