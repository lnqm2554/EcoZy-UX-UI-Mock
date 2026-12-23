import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function BookingScreen({ userAddress, onBookConfirmed, onCancel }) {
  const [step, setStep] = useState('018');
  const [selectedKg, setSelectedKg] = useState(8.5);
  const [selectedDate, setSelectedDate] = useState('CN 25/10');
  const [selectedTime, setSelectedTime] = useState('09:00–11:00');
  const [note, setNote] = useState('Cổng màu xanh, gọi trước 5 phút');

  const dateOptions = ['CN 25/10', 'T2 26/10', 'T3 27/10'];
  const timeOptions = ['09:00–11:00', '13:00–15:00', '16:00–18:00'];

  const estimatedCoins = Math.round(selectedKg * 100);
  const stepIndex = Number(step) - 17;
  const stepTitle = {
    '018': 'Ve Ve đến đâu?',
    '019': 'Bạn có bao nhiêu rác?',
    '020': 'Chọn giờ thuận tiện',
  }[step];

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={`${step} / HỘ GIA ĐÌNH   •   Đặt gom • ${stepIndex}/4`}
        title={stepTitle}
      />

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.stepProgress}>
          <Text style={styles.stepProgressText}>BƯỚC {stepIndex} / 4</Text>
          <View style={styles.stepProgressTrack}><View style={[styles.stepProgressFill, { width: `${stepIndex * 25}%` }]} /></View>
        </View>

        {step === '018' && (
          <>
            <View style={styles.mapCard}>
              <View style={styles.mapGpsChip}><View style={styles.gpsDot} /><Text style={styles.gpsText}>ĐÃ XÁC ĐỊNH VỊ TRÍ GPS</Text></View>
              <MaterialCommunityIcons name="map-marker-radius" size={48} color={THEME.colors.mint} />
              <Text style={styles.mapDistance}>━━ 200 m • Bản đồ minh họa</Text>
              <Text style={styles.mapCity}>HẢI CHÂU • ĐÀ NẴNG</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.cardHeaderLabel}>ĐỊA CHỈ THU GOM</Text>
              <Text style={styles.cardMainText}>{userAddress || '24 Nguyễn Thị Minh Khai, Hải Châu'}</Text>
              <Text style={styles.cardSubText}>Dùng vị trí hiện tại  ·  ✓ Hải Châu, Đà Nẵng</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.cardHeaderLabel}>CHỈ DẪN THÊM</Text>
              <TextInput style={styles.noteInput} value={note} onChangeText={setNote} />
            </View>
            <Text style={styles.disclaimer}>ⓘ Kiểm tra ghim vị trí để người thu gom tìm đúng cổng nhà bạn.</Text>
            <Text style={styles.disclaimer}>Vị trí chỉ được chia sẻ trong thời gian xử lý đơn.</Text>
            <TouchableOpacity style={styles.submitBtn} onPress={() => setStep('019')}><Text style={styles.submitBtnText}>Xác nhận vị trí này</Text></TouchableOpacity>
          </>
        )}

        {step === '019' && (
          <>
            <Text style={styles.stepIntro}>Ước lượng giúp Ve Ve chuẩn bị phương tiện phù hợp.</Text>
            <View style={styles.materialSummary}>
              <View style={styles.materialSummaryRow}><MaterialCommunityIcons name="bottle-soda-classic-outline" size={23} color={THEME.colors.mint} /><Text style={styles.materialSummaryText}>Nhựa PET  ·  3,5 kg</Text></View>
              <Text style={styles.materialSummarySub}>Chai nước đã làm sạch</Text>
              <View style={styles.materialSummaryRow}><MaterialCommunityIcons name="newspaper-variant-outline" size={23} color={THEME.colors.mint} /><Text style={styles.materialSummaryText}>Giấy & carton  ·  5,0 kg</Text></View>
              <Text style={styles.materialSummarySub}>Đã gấp phẳng, giữ khô</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.cardHeaderLabel}>TỔNG KHỐI LƯỢNG ƯỚC TÍNH</Text>
              <View style={styles.weightStepper}>
                <TouchableOpacity onPress={() => setSelectedKg(Math.max(0.5, selectedKg - 0.5))}><MaterialCommunityIcons name="minus" size={22} color={THEME.colors.forest} /></TouchableOpacity>
                <Text style={styles.weightValue}>{selectedKg.toFixed(1)} kg</Text>
                <TouchableOpacity onPress={() => setSelectedKg(selectedKg + 0.5)}><MaterialCommunityIcons name="plus" size={22} color={THEME.colors.forest} /></TouchableOpacity>
              </View>
              <View style={styles.optionRow}>
                {[
                  { label: 'Dưới 5 kg', kg: 4.5, active: (kg) => kg < 5 },
                  { label: '5–10 kg', kg: 8.5, active: (kg) => kg >= 5 && kg <= 10 },
                  { label: 'Trên 10 kg', kg: 12.5, active: (kg) => kg > 10 },
                ].map((range) => (
                  <TouchableOpacity
                    key={range.label}
                    style={[styles.rangeChip, range.active(selectedKg) && styles.optionChipActive]}
                    onPress={() => setSelectedKg(range.kg)}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.optionChipText, range.active(selectedKg) && styles.optionChipTextActive]}>{range.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.estCoinsText}>Điểm dự kiến  ·  {estimatedCoins} Eco-Coins</Text>
              <Text style={styles.summaryText}>Phí thu gom  ·  Miễn phí</Text>
              <Text style={styles.summaryText}>Số kiện  ·  2 túi đã phân loại</Text>
            </View>
            <Text style={styles.disclaimer}>ⓘ Đơn từ 5 kg được thu gom miễn phí trong khu vực hỗ trợ.</Text>
            <TouchableOpacity style={styles.submitBtn} onPress={() => setStep('020')}><Text style={styles.submitBtnText}>Tiếp tục chọn khung giờ</Text></TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setStep('018')}><Text style={styles.cancelBtnText}>Quay lại chọn vị trí</Text></TouchableOpacity>
          </>
        )}

        {step === '020' && (
          <>
            <Text style={styles.stepIntro}>Tháng 10, 2026</Text>
            <View style={styles.dateRow}>
              {dateOptions.map((date) => <TouchableOpacity key={date} style={[styles.dateChip, selectedDate === date && styles.dateChipActive]} onPress={() => setSelectedDate(date)}><Text style={[styles.dateText, selectedDate === date && styles.dateTextActive]}>{date}</Text></TouchableOpacity>)}
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.cardHeaderLabel}>KHUNG GIỜ CÒN TRỐNG</Text>
              <View style={styles.timeList}>
                {timeOptions.map((time, index) => (
                  <TouchableOpacity key={time} style={[styles.timeItem, selectedTime === time && styles.timeItemActive]} onPress={() => setSelectedTime(time)}>
                    <MaterialCommunityIcons name={selectedTime === time ? 'radiobox-marked' : 'radiobox-blank'} size={18} color={selectedTime === time ? THEME.colors.mint : THEME.colors.textSub} />
                    <View style={styles.timeOptionText}><Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>{time}</Text><Text style={styles.timeAvailability}>{['Buổi sáng • Còn 3 lượt', 'Buổi chiều • Còn 5 lượt', 'Cuối ngày • Còn 2 lượt'][index]}</Text></View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.summaryText}>Địa chỉ  ·  {userAddress || '24 Nguyễn Thị Minh Khai, Hải Châu'}</Text>
              <Text style={styles.summaryText}>Khối lượng  ·  {selectedKg.toFixed(1)} kg</Text>
            </View>
            <Text style={styles.disclaimer}>ⓘ Ve Ve sẽ gọi trước khi đến. Bạn có thể thay đổi lịch trước giờ thu gom 30 phút.</Text>
            <TouchableOpacity style={styles.submitBtn} onPress={() => onBookConfirmed({ kg: selectedKg, time: `${selectedDate} • ${selectedTime}`, coins: estimatedCoins })}><Text style={styles.submitBtnText}>Tiếp tục xác nhận</Text></TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setStep('019')}><Text style={styles.cancelBtnText}>Quay lại khối lượng</Text></TouchableOpacity>
          </>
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
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  stepProgress: { marginBottom: 12 },
  stepProgressText: { color: THEME.colors.mint, fontSize: 10, fontWeight: '800', marginBottom: 6 },
  stepProgressTrack: { height: 4, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 2, overflow: 'hidden' },
  stepProgressFill: { height: '100%', backgroundColor: THEME.colors.mint, borderRadius: 2 },
  stepIntro: { color: THEME.colors.textSub, fontSize: 13, lineHeight: 19, marginBottom: 12 },
  mapCard: {
    height: 160,
    backgroundColor: '#162C21',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    position: 'relative',
  },
  mapGpsChip: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  gpsDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.mint,
    marginRight: 6,
  },
  gpsText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
  },
  mapDistance: {
    color: THEME.colors.mintLight,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 8,
  },
  mapCity: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  noteInput: { minHeight: 40, color: THEME.colors.textDark, backgroundColor: THEME.colors.surfaceAlt, borderRadius: 11, paddingHorizontal: 11, paddingVertical: 8, fontSize: 13 },
  materialSummary: { backgroundColor: THEME.colors.surface, borderRadius: 17, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: THEME.colors.border },
  materialSummaryRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 3 },
  materialSummaryText: { color: THEME.colors.textDark, fontSize: 13, fontWeight: '700' },
  materialSummarySub: { color: THEME.colors.textSub, fontSize: 11, marginLeft: 32, marginBottom: 10 },
  weightStepper: { minHeight: 56, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: THEME.colors.surfaceAlt, borderRadius: 13, marginVertical: 7 },
  weightValue: { color: THEME.colors.textDark, fontSize: 21, fontWeight: '900' },
  rangeChip: { flex: 1, minHeight: 38, justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.colors.surfaceAlt, borderRadius: 10, marginHorizontal: 3 },
  summaryText: { color: THEME.colors.textDark, fontSize: 12, lineHeight: 22 },
  cardHeaderLabel: {
    color: THEME.colors.textSub,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  cardMainText: {
    color: THEME.colors.textDark,
    fontSize: 15,
    fontWeight: '800',
  },
  cardSubText: {
    color: THEME.colors.mint,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  optionChip: {
    flex: 0.22,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    backgroundColor: THEME.colors.surface,
  },
  optionChipActive: {
    backgroundColor: THEME.colors.mintBg,
    borderColor: THEME.colors.mint,
  },
  optionChipText: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontWeight: '700',
  },
  optionChipTextActive: {
    color: THEME.colors.forest,
    fontWeight: '900',
  },
  estCoinsText: {
    color: THEME.colors.mint,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 6,
  },
  timeList: {
    marginTop: 4,
  },
  dateRow: { flexDirection: 'row', gap: 8, marginBottom: 13 },
  dateChip: { flex: 1, minHeight: 42, justifyContent: 'center', alignItems: 'center', backgroundColor: THEME.colors.surface, borderWidth: 1, borderColor: THEME.colors.border, borderRadius: 12 },
  dateChipActive: { backgroundColor: THEME.colors.surfaceAlt, borderColor: THEME.colors.mint },
  dateText: { color: THEME.colors.textSub, fontSize: 12, fontWeight: '700' },
  dateTextActive: { color: THEME.colors.mint, fontWeight: '900' },
  timeOptionText: { marginLeft: 8 },
  timeAvailability: { color: THEME.colors.textSub, fontSize: 10, marginTop: 2 },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 6,
  },
  timeItemActive: {
    backgroundColor: THEME.colors.mintBg,
    borderColor: THEME.colors.mint,
  },
  timeText: {
    marginLeft: 8,
    fontSize: 13,
    color: THEME.colors.textSub,
    fontWeight: '600',
  },
  timeTextActive: {
    color: THEME.colors.forest,
    fontWeight: '800',
  },
  noteContent: {
    color: THEME.colors.textDark,
    fontSize: 13,
    fontStyle: 'italic',
  },
  disclaimer: {
    color: THEME.colors.textSub,
    fontSize: 11,
    lineHeight: 16,
    marginBottom: 14,
  },
  submitBtn: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 8,
  },
  submitBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  cancelBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: THEME.colors.textSub,
    fontSize: 14,
    fontWeight: '700',
  },
});

