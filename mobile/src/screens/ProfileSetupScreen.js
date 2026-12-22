import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

const materials = ['Nhựa', 'Giấy', 'Kim loại'];

export default function ProfileSetupScreen({ user, onComplete }) {
  const [selected, setSelected] = useState(['Nhựa']);

  const toggleMaterial = (material) => {
    setSelected((current) => current.includes(material)
      ? current.filter((item) => item !== material)
      : [...current, material]);
  };

  return (
    <View style={styles.container}>
      <EcoHeader contextCode="007 / HỘ GIA ĐÌNH • THIẾT LẬP BAN ĐẦU" title="Làm quen một chút nhé" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <View style={styles.avatar}><Text style={styles.avatarText}>TS</Text></View>
          <Text style={styles.introText}>Hồ sơ giúp Ve Ve thu gom đúng nơi, đúng hẹn.</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Tên hiển thị</Text>
          <TextInput style={styles.input} defaultValue={user.name} />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Địa chỉ nhà</Text>
          <TextInput style={styles.input} defaultValue={user.address} />
        </View>
        <TouchableOpacity style={styles.field}>
          <Text style={styles.label}>Thành phố</Text>
          <View style={styles.cityRow}>
            <Text style={styles.input}>Đà Nẵng</Text>
            <MaterialCommunityIcons name="chevron-down" size={22} color={THEME.colors.forest} />
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Bạn muốn bắt đầu với?</Text>
        <View style={styles.materialRow}>
          {materials.map((material) => {
            const active = selected.includes(material);
            return (
              <TouchableOpacity key={material} style={[styles.materialChip, active && styles.materialChipActive]} onPress={() => toggleMaterial(material)}>
                <MaterialCommunityIcons name={active ? 'check-circle' : 'circle-outline'} size={18} color={active ? '#FFF' : THEME.colors.forest} />
                <Text style={[styles.materialText, active && styles.materialTextActive]}>{material}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.notice}>
          <MaterialCommunityIcons name="information-outline" size={18} color={THEME.colors.forest} />
          <Text style={styles.noticeText}>Bạn có thể thay đổi địa chỉ và loại rác thường gom trong phần Tài khoản.</Text>
        </View>
        <TouchableOpacity style={styles.primaryButton} onPress={onComplete}>
          <Text style={styles.primaryText}>Hoàn tất hồ sơ</Text>
          <MaterialCommunityIcons name="arrow-right" size={20} color="#FFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipButton} onPress={onComplete}>
          <Text style={styles.skipText}>Để sau</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  content: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 100 },
  intro: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: THEME.colors.forestDark, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarText: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  introText: { flex: 1, color: THEME.colors.textSub, fontSize: 14, lineHeight: 20 },
  field: { backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 16, paddingHorizontal: 15, paddingVertical: 11, marginBottom: 11 },
  label: { color: THEME.colors.textSub, fontSize: 12, fontWeight: '700', marginBottom: 3 },
  input: { color: THEME.colors.textDark, fontSize: 15, fontWeight: '700', paddingVertical: 2 },
  cityRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: THEME.colors.textDark, fontSize: 16, fontWeight: '800', marginTop: 8, marginBottom: 10 },
  materialRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  materialChip: { flex: 1, minHeight: 44, flexDirection: 'row', gap: 5, justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 14 },
  materialChipActive: { backgroundColor: THEME.colors.forestDark, borderColor: THEME.colors.forestDark },
  materialText: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700' },
  materialTextActive: { color: '#FFF' },
  notice: { flexDirection: 'row', gap: 8, backgroundColor: THEME.colors.mintBg, borderRadius: 14, padding: 13, marginBottom: 16 },
  noticeText: { flex: 1, color: THEME.colors.forest, fontSize: 12, lineHeight: 18 },
  primaryButton: { height: 52, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: THEME.colors.forestDark, borderRadius: 15 },
  primaryText: { color: '#FFF', fontSize: 15, fontWeight: '800' },
  skipButton: { alignItems: 'center', paddingVertical: 12 },
  skipText: { color: THEME.colors.textSub, fontSize: 13, fontWeight: '700' },
});
