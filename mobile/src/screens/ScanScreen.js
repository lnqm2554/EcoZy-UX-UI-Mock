import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { THEME } from '../theme';
import EcoHeader from '../components/EcoHeader';

export default function ScanScreen({ onResultAdded }) {
  const [step, setStep] = useState('camera'); // 'camera' | 'analyzing' | 'result'
  const [detectedData, setDetectedData] = useState(null);

  const startAnalysis = () => {
    setStep('analyzing');
    setTimeout(() => {
      setDetectedData({
        material: 'Chai nhựa PET (Trong suốt)',
        category: 'Nhóm 01 • Nhựa có thể tái chế',
        confidence: '96%',
        unitPrice: '6.000đ cho mỗi kg',
        coinsPerKg: '100 Eco-Coins / kg',
        tip: 'Tháo nắp, đổ hết nước và để chai khô trước khi thu gom. Ước tính có thể thay đổi sau khi cân.',
      });
      setStep('result');
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <EcoHeader
        contextCode={step === 'result' ? '014 / HỘ GIA ĐÌNH • AI PHÂN LOẠI' : step === 'error' ? '015 / HỘ GIA ĐÌNH • AI PHÂN LOẠI' : step === 'analyzing' ? '013 / HỘ GIA ĐÌNH • AI PHÂN LOẠI' : '012 / HỘ GIA ĐÌNH • AI PHÂN LOẠI'}
        title={step === 'result' ? 'Đã nhận diện vật liệu' : step === 'error' ? 'Thử lại một chút nhé' : step === 'analyzing' ? 'AI đang phân tích' : 'Quét rác thông minh'}
      />

      <View style={styles.body}>
        {step === 'camera' && (
          <View style={styles.contentWrap}>
            {/* Camera Viewfinder */}
            <View style={styles.viewfinder}>
              <View style={styles.scannerBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.scannerBadgeText}>Nhận diện AI</Text>
              </View>

              <MaterialCommunityIcons name="line-scan" size={140} color={THEME.colors.mint} />

              <View style={styles.hintWrap}>
                <Text style={styles.hintTitle}>Giữ vật thể trong khung</Text>
                <Text style={styles.hintSub}>Đặt trên nền đơn giản, đủ ánh sáng và giữ điện thoại ổn định.</Text>
              </View>
            </View>

            {/* Note text */}
            <Text style={styles.disclaimerText}>
              ⓘ AI hỗ trợ nhận diện. Giá trị và vật liệu sẽ được xác nhận khi thu gom.
            </Text>

            {/* Buttons */}
            <TouchableOpacity style={styles.captureBtn} onPress={startAnalysis}>
              <MaterialCommunityIcons name="camera" size={24} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={styles.captureBtnText}>Chụp & nhận diện</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={startAnalysis}>
              <Text style={styles.secondaryBtnText}>Phân loại thủ công · →</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.libraryBtn} onPress={() => setStep('error')}>
              <Text style={styles.secondaryBtnText}>Chọn ảnh từ thư viện</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 'analyzing' && (
          <View style={styles.analyzingWrap}>
            <View style={styles.progressRing}><ActivityIndicator size="large" color={THEME.colors.mint} /></View>
            <Text style={styles.analyzingTitle}>ĐANG XỬ LÝ • 68%</Text>
            <Text style={styles.analyzingSub}>Đang tìm vòng đời mới…</Text>
            <View style={styles.analysisSteps}>
              <Text style={styles.analysisStepDone}>✓  Đã kiểm tra chất lượng ảnh</Text>
              <Text style={styles.analysisStepActive}>2  Đang phân tích loại vật liệu</Text>
              <Text style={styles.analysisStep}>3  Ước tính giá trị tái chế</Text>
            </View>
            <Text style={styles.analysisNote}>Quá trình thường mất vài giây. Bạn không cần chụp lại ảnh.</Text>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => setStep('camera')}><Text style={styles.secondaryBtnText}>Hủy phân tích</Text></TouchableOpacity>
          </View>
        )}

        {step === 'error' && (
          <View style={styles.errorWrap}>
            <View style={styles.errorIcon}><MaterialCommunityIcons name="image-off-outline" size={50} color="#B7794D" /></View>
            <Text style={styles.errorBadge}>CHƯA NHẬN DIỆN ĐƯỢC</Text>
            <Text style={styles.errorTitle}>Ảnh hơi tối hoặc bị che khuất</Text>
            <Text style={styles.errorText}>EcoZy chưa xác định được vật liệu. Bạn có thể chụp lại để kết quả chính xác hơn.</Text>
            <View style={styles.errorTip}><MaterialCommunityIcons name="white-balance-sunny" size={20} color={THEME.colors.forest} /><View style={styles.errorTipText}><Text style={styles.errorTipTitle}>Di chuyển tới nơi sáng hơn</Text><Text style={styles.analyzingSub}>Tránh ngược sáng và bóng đổ mạnh.</Text></View></View>
            <Text style={styles.errorNote}>ⓘ Chụp riêng từng vật thể, giữ cách camera khoảng 20–30 cm.</Text>
            <TouchableOpacity style={styles.captureBtn} onPress={() => setStep('camera')}><Text style={styles.captureBtnText}>Quét lại ảnh</Text></TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={() => { setDetectedData({ material: 'Chai nhựa PET', category: 'Nhóm 01 • Nhựa có thể tái chế', confidence: '96%', unitPrice: '6.000đ cho mỗi kg', coinsPerKg: '100 Eco-Coins / kg', tip: 'Tháo nắp và để chai khô trước khi thu gom.' }); setStep('result'); }}><Text style={styles.secondaryBtnText}>Chọn loại rác thủ công</Text></TouchableOpacity>
          </View>
        )}

        {step === 'result' && detectedData && (
          <View style={styles.resultWrap}>
            {/* Confidence chip */}
            <View style={styles.confidenceChip}>
              <MaterialCommunityIcons name="shield-check" size={16} color={THEME.colors.forest} />
              <Text style={styles.confidenceText}>ĐỘ TIN CẬY CAO • {detectedData.confidence}</Text>
            </View>

            {/* Item Card */}
            <View style={styles.resultCard}>
              <Text style={styles.resultMaterial}>{detectedData.material}</Text>
              <Text style={styles.resultCategory}>{detectedData.category}</Text>

              <View style={styles.divider} />

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Giá tham khảo</Text>
                <Text style={styles.infoVal}>{detectedData.unitPrice}</Text>
              </View>

              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Điểm dự kiến</Text>
                <Text style={[styles.infoVal, { color: THEME.colors.mint, fontWeight: '800' }]}>
                  {detectedData.coinsPerKg}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.tipBox}>
                <Text style={styles.tipText}>ⓘ {detectedData.tip}</Text>
              </View>
            </View>

            {/* Action buttons */}
            <TouchableOpacity
              style={styles.captureBtn}
              onPress={() => {
                onResultAdded(detectedData);
                setStep('camera');
              }}
            >
              <MaterialCommunityIcons name="cart-plus" size={22} color="#FFF" style={{ marginRight: 8 }} />
              <Text style={styles.captureBtnText}>Thêm vào giỏ rác</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={() => setStep('camera')}>
              <Text style={styles.secondaryBtnText}>Quét vật thể khác</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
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
    paddingTop: 16,
  },
  contentWrap: {
    flex: 1,
  },
  viewfinder: {
    height: 300,
    backgroundColor: '#11231A',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  scannerBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E74C3C',
    marginRight: 6,
  },
  scannerBadgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
  },
  hintWrap: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 10,
    borderRadius: 14,
  },
  hintTitle: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  hintSub: {
    color: THEME.colors.textSub,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  disclaimerText: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginVertical: 14,
    lineHeight: 16,
  },
  captureBtn: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  captureBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  secondaryBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: THEME.colors.forest,
    fontSize: 14,
    fontWeight: '700',
  },
  analyzingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: { width: 124, height: 124, borderRadius: 62, alignItems: 'center', justifyContent: 'center', borderWidth: 8, borderColor: THEME.colors.mintBg, marginBottom: 16 },
  analysisSteps: { width: '100%', backgroundColor: THEME.colors.surface, borderRadius: 16, padding: 16, marginTop: 22 },
  analysisStepDone: { color: THEME.colors.forest, fontSize: 13, fontWeight: '700', marginBottom: 13 },
  analysisStepActive: { color: THEME.colors.forest, fontSize: 13, fontWeight: '800', marginBottom: 13 },
  analysisStep: { color: THEME.colors.textSub, fontSize: 13 },
  analysisNote: { color: THEME.colors.textSub, fontSize: 12, textAlign: 'center', lineHeight: 17, marginTop: 14 },
  libraryBtn: { alignItems: 'center', paddingVertical: 5 },
  errorWrap: { flex: 1, alignItems: 'center', paddingTop: 20 },
  errorIcon: { width: 102, height: 102, borderRadius: 51, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5EBDD', marginBottom: 14 },
  errorBadge: { color: '#A65B35', fontSize: 11, fontWeight: '900', marginBottom: 8 },
  errorTitle: { color: THEME.colors.textDark, fontSize: 18, fontWeight: '900', textAlign: 'center' },
  errorText: { color: THEME.colors.textSub, fontSize: 13, lineHeight: 19, textAlign: 'center', marginTop: 6, marginBottom: 16 },
  errorTip: { width: '100%', flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.colors.mintBg, borderRadius: 14, padding: 13, marginBottom: 12 },
  errorTipText: { marginLeft: 10 },
  errorTipTitle: { color: THEME.colors.forest, fontSize: 13, fontWeight: '800' },
  errorNote: { color: THEME.colors.textSub, fontSize: 11, lineHeight: 16, marginBottom: 10 },
  analyzingTitle: {
    color: THEME.colors.textDark,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 16,
  },
  analyzingSub: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginTop: 4,
  },
  resultWrap: {
    flex: 1,
  },
  confidenceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.colors.mintBg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  confidenceText: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
  },
  resultCard: {
    backgroundColor: THEME.colors.surface,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    marginBottom: 16,
  },
  resultMaterial: {
    color: THEME.colors.textDark,
    fontSize: 20,
    fontWeight: '900',
  },
  resultCategory: {
    color: THEME.colors.textSub,
    fontSize: 13,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: THEME.colors.border,
    marginVertical: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoLabel: {
    color: THEME.colors.textSub,
    fontSize: 13,
  },
  infoVal: {
    color: THEME.colors.textDark,
    fontSize: 14,
    fontWeight: '700',
  },
  tipBox: {
    backgroundColor: '#EEF7F2',
    padding: 12,
    borderRadius: 14,
  },
  tipText: {
    color: THEME.colors.forest,
    fontSize: 12,
    lineHeight: 17,
  },
});

