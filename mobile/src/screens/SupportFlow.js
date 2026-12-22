import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function SupportFlow({ initialScreen = '043', onBack }) {
  const [screen, setScreen] = useState(initialScreen);
  const [category, setCategory] = useState('Báo lỗi');
  const [query, setQuery] = useState('');

  const faqs = [
    ['Làm sao để đổi lịch thu gom?', 'Hướng dẫn quản lý lịch hẹn'],
    ['Khi nào tôi nhận được điểm?', 'Sau khi khối lượng được xác nhận'],
    ['Voucher của tôi không dùng được', 'Kiểm tra điều kiện và hạn sử dụng'],
  ];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={screen === '043' ? '043 / HỘ GIA ĐÌNH • TRUNG TÂM TRỢ GIÚP' : '044 / HỘ GIA ĐÌNH • PHẢN HỒI & BÁO LỖI'}
        title={screen === '043' ? 'EcoZy luôn ở đây' : 'Góp ý để tốt hơn'}
      />
      {screen === '043' ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Text style={styles.prompt}>Bạn cần giúp gì?</Text>
          <View style={styles.searchBox}>
            <MaterialCommunityIcons name="magnify" size={20} color={THEME.colors.textSub} />
            <TextInput value={query} onChangeText={setQuery} placeholder="Tìm câu hỏi hoặc vấn đề…" placeholderTextColor={THEME.colors.textSub} style={styles.searchInput} />
          </View>
          <View style={styles.supportBanner}>
            <MaterialCommunityIcons name="headset" size={26} color={THEME.colors.mint} />
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Cùng bạn gỡ rối.</Text>
              <Text style={styles.bannerSub}>Hỗ trợ mỗi ngày, 07:00–21:00.</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.chatButton} onPress={() => Alert.alert('Trò chuyện với EcoZy', 'Nhân viên hỗ trợ sẽ sớm kết nối với bạn.')}>
            <MaterialCommunityIcons name="message-text-outline" size={20} color="#FFF" />
            <Text style={styles.chatText}>Trò chuyện với EcoZy</Text>
          </TouchableOpacity>
          <Text style={styles.sectionTitle}>Câu hỏi thường gặp</Text>
          {faqs.filter(([title, sub]) => `${title} ${sub}`.toLowerCase().includes(query.toLowerCase())).map(([title, sub]) => (
            <TouchableOpacity key={title} style={styles.faqRow} onPress={() => Alert.alert(title, sub)}>
              <View style={styles.faqIcon}><MaterialCommunityIcons name="help-circle-outline" size={20} color={THEME.colors.forest} /></View>
              <View style={styles.faqText}><Text style={styles.faqTitle}>{title}</Text><Text style={styles.faqSub}>{sub}</Text></View>
              <MaterialCommunityIcons name="chevron-right" size={21} color={THEME.colors.textSub} />
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.contactRow} onPress={() => Alert.alert('Tổng đài EcoZy', '1900 636 812')}>
            <MaterialCommunityIcons name="phone-outline" size={22} color={THEME.colors.forest} />
            <View style={styles.faqText}><Text style={styles.faqTitle}>Gọi 1900 636 812</Text><Text style={styles.faqSub}>Hoặc email: hotro@ecozy.vn</Text></View>
            <MaterialCommunityIcons name="arrow-top-right" size={18} color={THEME.colors.forest} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.reportLink} onPress={() => setScreen('044')}>
            <Text style={styles.reportText}>Góp ý hoặc báo lỗi</Text>
            <MaterialCommunityIcons name="arrow-right" size={18} color={THEME.colors.forest} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.backLink} onPress={onBack}><Text style={styles.backText}>Quay lại tài khoản</Text></TouchableOpacity>
          <View style={{ height: 30 }} />
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Text style={styles.description}>Mọi chia sẻ của bạn giúp vòng xanh vận hành tốt hơn.</Text>
          <View style={styles.categoryRow}>
            {['Báo lỗi', 'Góp ý', 'Thu gom'].map((item) => (
              <TouchableOpacity key={item} style={[styles.categoryChip, category === item && styles.categoryChipActive]} onPress={() => setCategory(item)}>
                <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.fieldLabel}>Vấn đề bạn gặp</Text>
          <TextInput style={styles.field} defaultValue="Không tải được kết quả quét AI" />
          <Text style={styles.fieldLabel}>Mô tả chi tiết</Text>
          <TextInput style={[styles.field, styles.multiline]} multiline defaultValue="Sau khi chụp chai nhựa, màn hình xử lý dừng quá lâu dù kết nối mạng ổn định." />
          <TouchableOpacity style={styles.attachBox} onPress={() => Alert.alert('Thêm ảnh minh họa', 'Có thể thêm tối đa 3 ảnh JPG hoặc PNG dưới 5 MB.')}>
            <MaterialCommunityIcons name="image-plus" size={20} color={THEME.colors.forest} />
            <Text style={styles.attachTitle}>Thêm ảnh minh họa  ·  +</Text>
            <Text style={styles.attachSub}>Tối đa 3 ảnh • JPG, PNG dưới 5 MB</Text>
          </TouchableOpacity>
          <Text style={styles.fieldLabel}>Email nhận phản hồi</Text>
          <TextInput style={styles.field} keyboardType="email-address" defaultValue="nguyenthaison@example.com" />
          <View style={styles.notice}>
            <MaterialCommunityIcons name="information-outline" size={17} color={THEME.colors.forest} />
            <Text style={styles.noticeText}>EcoZy sẽ phản hồi trong 24–48 giờ. Không gửi mật khẩu hoặc OTP trong nội dung.</Text>
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={() => Alert.alert('Đã gửi phản hồi', 'Cảm ơn bạn đã giúp EcoZy tốt hơn.')}>
            <Text style={styles.submitText}>Gửi phản hồi</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backLink} onPress={() => setScreen('043')}><Text style={styles.backText}>Quay lại trợ giúp</Text></TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 92 },
  prompt: { color: THEME.colors.textDark, fontSize: 20, fontWeight: '800', marginBottom: 10 },
  searchBox: { minHeight: 46, flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 14, paddingHorizontal: 12, marginBottom: 14 },
  searchInput: { flex: 1, color: THEME.colors.textDark, fontSize: 13, marginLeft: 8, paddingVertical: 8 },
  supportBanner: { minHeight: 90, flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 18, padding: 18, marginBottom: 12 },
  bannerText: { marginLeft: 12 },
  bannerTitle: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  bannerSub: { color: THEME.colors.mintLight, fontSize: 12, marginTop: 3 },
  chatButton: { height: 48, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: THEME.colors.forestDark, borderRadius: 14, marginBottom: 20 },
  chatText: { color: '#FFF', fontSize: 14, fontWeight: '700' },
  sectionTitle: { color: THEME.colors.textDark, fontSize: 16, fontWeight: '800', marginBottom: 8 },
  faqRow: { minHeight: 68, flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.surface, borderBottomWidth: 1, borderColor: THEME.colors.border, paddingHorizontal: 12 },
  faqIcon: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.mintBg, borderRadius: 11, marginRight: 10 },
  faqText: { flex: 1 },
  faqTitle: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '700' },
  faqSub: { color: THEME.colors.textSub, fontSize: 11, marginTop: 3 },
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: THEME.colors.surface, borderRadius: 14, padding: 14, marginTop: 12 },
  reportLink: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, paddingVertical: 15 },
  reportText: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700' },
  backLink: { alignItems: 'center', paddingVertical: 11 },
  backText: { color: THEME.colors.textSub, fontSize: 13, fontWeight: '600' },
  description: { color: THEME.colors.textSub, fontSize: 14, lineHeight: 20, marginBottom: 15 },
  categoryRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  categoryChip: { flex: 1, minHeight: 40, justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 13 },
  categoryChipActive: { backgroundColor: THEME.colors.forestDark, borderColor: THEME.colors.forestDark },
  categoryText: { color: THEME.colors.textSub, fontSize: 12, fontWeight: '700' },
  categoryTextActive: { color: '#FFF' },
  fieldLabel: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '700', marginBottom: 6 },
  field: { minHeight: 46, backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 10, color: THEME.colors.textDark, fontSize: 13, marginBottom: 14 },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  attachBox: { minHeight: 76, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 7, backgroundColor: THEME.colors.mintBg, borderRadius: 14, padding: 13, marginBottom: 14 },
  attachTitle: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700' },
  attachSub: { width: '100%', color: THEME.colors.forest, fontSize: 11, marginLeft: 27 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, backgroundColor: THEME.colors.mintBg, borderRadius: 13, padding: 12, marginBottom: 14 },
  noticeText: { flex: 1, color: THEME.colors.forest, fontSize: 12, lineHeight: 18 },
  submitButton: { minHeight: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: THEME.colors.forestDark, borderRadius: 14 },
  submitText: { color: '#FFF', fontSize: 14, fontWeight: '800' },
});
