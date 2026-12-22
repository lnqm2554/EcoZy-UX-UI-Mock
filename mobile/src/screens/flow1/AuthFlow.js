import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  ImageBackground,
  Image,
  Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from '../../theme';

const bgPlantHands = require('../../../assets/bg_hands_plant.png');
const heroPlant002 = require('../../../assets/hero_002_plant.png');

function AuthScreen({ children }) {
  return (
    <View style={styles.authScreen}>
      <LinearGradient
        colors={['#637950', '#4A624C', '#354E40']}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}

function AuthHeader({ contextCode, title, titleIcon, pill = false }) {
  return (
    <View style={styles.authHeader}>
      <View style={styles.authStatusRow}>
        <Text style={styles.authStatusTime}>9:41</Text>
        <View style={styles.authStatusIcons}>
          <MaterialCommunityIcons name="signal-cellular-3" size={18} color="#FFF" />
          <MaterialCommunityIcons name="wifi" size={18} color="#FFF" />
          <MaterialCommunityIcons name="battery-high" size={21} color="#FFF" />
        </View>
      </View>
      <View style={[styles.authContext, pill && styles.authContextPill]}>
        {pill ? <View style={styles.authContextDot} /> : null}
        <Text style={styles.authContextText}>{contextCode}</Text>
      </View>
      <View style={styles.authTitleRow}>
        <Text style={styles.authHeaderTitle}>{title}</Text>
        {titleIcon ? <MaterialCommunityIcons name={titleIcon} size={28} color="#BFE19B" /> : null}
      </View>
    </View>
  );
}

export default function AuthFlow({ onLoginSuccess, onOpenCollector, onOpenAdmin }) {
  // Screens: '001' (Splash), '002' (Onboarding), '003' (Login), '004' (Register), '005' (OTP), '006' (Forgot)
  const [currentScreen, setCurrentScreen] = useState('001');
  const [phone, setPhone] = useState('0912 345 678');
  const [fullName, setFullName] = useState('Lê Thị Nhật Vy');
  const [password, setPassword] = useState('••••••••••');
  const [confirmPassword, setConfirmPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [otp, setOtp] = useState(['2', '8', '6', '4', '', '']);

  // ==========================================
  // SCREEN 001: EcoZy Splash
  // ==========================================
  if (currentScreen === '001') {
    return (
      <TouchableOpacity
        style={styles.splashContainer}
        activeOpacity={0.95}
        onPress={() => setCurrentScreen('002')}
      >
        <ImageBackground
          source={bgPlantHands}
          style={styles.splashBgImage}
          resizeMode="cover"
        >
          <View style={styles.greenForestOverlay}>
            <View style={styles.notchWrap}>
              <View style={styles.notchPill} />
            </View>

            <View style={styles.statusBar001}>
              <Text style={styles.statusTime001}>9:41</Text>
              <View style={styles.statusIcons001}>
                <Text style={styles.fiveGText}>5G</Text>
                <View style={styles.batteryBorder}>
                  <View style={styles.batteryFill} />
                </View>
              </View>
            </View>

            <View style={styles.contextLabel001Wrap}>
              <Text style={styles.contextLabel001}>001 / HỘ GIA ĐÌNH • BẮT ĐẦU</Text>
            </View>

            <View style={styles.logoCenterWrap}>
              <Text style={styles.brandTitle001}>EcoZy</Text>
              <Text style={styles.sloganText001}>TÁI TẠO TÀI NGUYÊN</Text>
            </View>

            <View style={styles.homeBar001} />
          </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  }

  // ==========================================
  // SCREEN 002: Bắt đầu hành trình xanh (CHUẨN 100% THEO ẢNH FIGMA BẠN GỬI)
  // ==========================================
  if (currentScreen === '002') {
    return (
      <View style={styles.screenWrap002}>
        {/* Dynamic Island / Tai thỏ */}
        <View style={styles.notchWrap002}>
          <View style={styles.notchPill002} />
        </View>

        {/* Status Bar */}
        <View style={styles.statusBar002}>
          <Text style={styles.time002}>9:41</Text>
          <View style={styles.statusRight002}>
            <Text style={styles.fiveG002}>5G</Text>
            <View style={styles.batteryOuter002}>
              <View style={styles.batteryInner002} />
            </View>
          </View>
        </View>

        {/* Header App Bar: Ô logo bo tròn, EcoZy, nhãn 002 */}
        <View style={styles.headerBar002}>
          <View style={styles.logoRow002}>
            <View style={styles.logoSquare002}>
              <View style={styles.logoCircleTrack002}>
                <MaterialCommunityIcons name="recycle" size={20} color="#BEE3B8" />
              </View>
              <View style={styles.logoGreenDot002} />
            </View>

            <View style={styles.logoTitleCol002}>
              <Text style={styles.brandName002}>EcoZy</Text>
              <Text style={styles.brandSlogan002}>TÁI TẠO TÀI NGUYÊN</Text>
            </View>
          </View>

          <View style={styles.contextPill002}>
            <View style={styles.contextGreenDot002} />
            <Text style={styles.contextText002}>002 • HỘ GIA ĐÌNH</Text>
          </View>
        </View>

        <ScrollView style={styles.scrollBody002} showsVerticalScrollIndicator={false}>
          {/* THẺ CHÍNH (Card rêu sẫm bo góc mềm) */}
          <View style={styles.mainCard002}>
            {/* Ảnh bàn tay nâng rêu & mầm cây */}
            <View style={styles.heroImageWrap002}>
              <Image source={heroPlant002} style={styles.heroImage002} resizeMode="cover" />

              {/* 2 nút trên đầu ảnh: +120 Eco-Coins và + Thêm rác */}
              <View style={styles.cardHeaderButtons002}>
                <View style={styles.chipPointsGlass002}>
                  <MaterialCommunityIcons name="leaf" size={13} color="#D4E9DE" />
                  <Text style={styles.chipPointsGlassText002}>+120 Eco-Coins</Text>
                </View>

                <TouchableOpacity style={styles.chipAddWasteGlass002} onPress={() => setCurrentScreen('003')}>
                  <Text style={styles.chipAddWasteGlassText002}>+ Thêm rác</Text>
                </TouchableOpacity>
              </View>

              {/* Vòng lặp xoay tròn ở giữa ảnh */}
              <View style={styles.centerTargetRing002}>
                <View style={styles.outerDashedRing002} />
                <View style={styles.innerSproutCircle002}>
                  <MaterialCommunityIcons name="sprout" size={32} color="#2ECC71" />
                </View>
                <View style={styles.checkMarkBadge002}>
                  <MaterialCommunityIcons name="check" size={12} color="#FFF" />
                </View>
              </View>
            </View>

            {/* MỤC TIÊU TUẦN 64% */}
            <View style={styles.weeklyGoalBox002}>
              <View style={styles.goalTitleRow002}>
                <View style={styles.goalTitleLeft002}>
                  <MaterialCommunityIcons name="leaf" size={14} color="#BEE3B8" />
                  <Text style={styles.goalTitleText002}>Mục tiêu tuần</Text>
                </View>
                <Text style={styles.goalPercentText002}>64%</Text>
              </View>

              <View style={styles.goalTrack002}>
                <View style={styles.goalFill002} />
              </View>
            </View>

            {/* NHẬN DIỆN BẰNG AI */}
            <TouchableOpacity style={styles.aiCardInside002} onPress={() => setCurrentScreen('003')}>
              <View style={styles.aiIconSquare002}>
                <MaterialCommunityIcons name="camera-iris" size={18} color="#2ECC71" />
              </View>
              <View style={styles.aiTextCol002}>
                <View style={styles.aiTitleRow002}>
                  <Text style={styles.aiTitle002}>Nhận diện bằng AI</Text>
                  <View style={styles.newBadge002}>
                    <Text style={styles.newBadgeText002}>NEW</Text>
                  </View>
                </View>
                <Text style={styles.aiDesc002}>Quét tức thì loại rác & nhận thưởng Eco-Coins</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* 2 TABS TÍNH NĂNG: Quét bằng AI & Thu gom tận nhà */}
          <View style={styles.twoTabsRow002}>
            <View style={styles.tabBorderActive002}>
              <MaterialCommunityIcons name="line-scan" size={18} color="#D4E9DE" />
              <Text style={styles.tabTextActive002}>Quét bằng AI</Text>
            </View>

            <View style={styles.tabBorderInactive002}>
              <MaterialCommunityIcons name="truck-outline" size={18} color="rgba(255,255,255,0.6)" />
              <Text style={styles.tabTextInactive002}>Thu gom tận nhà</Text>
            </View>
          </View>

          {/* NHÃN SLOGAN & TIÊU ĐỀ CHÍNH */}
          <View style={styles.textSection002}>
            <View style={styles.sloganTag002}>
              <MaterialCommunityIcons name="leaf" size={12} color="#BEE3B8" />
              <Text style={styles.sloganTagText002}>MỖI VÒNG LẶP, MỘT MẦM XANH</Text>
            </View>

            <Text style={styles.headingTitle1_002}>Rác hôm nay.</Text>
            <Text style={styles.headingTitle2_002}>Tài nguyên ngày mai.</Text>

            <Text style={styles.bodyDescription002}>
              Hệ sinh thái phân loại & tái chế thông minh ngay trong tay bạn.
            </Text>
          </View>

          {/* NÚT BẮT ĐẦU HÀNH TRÌNH XANH (Xanh mầm lá non nhạt #B5DE87 - #8CD374) */}
          <TouchableOpacity style={styles.btnStartJourney002} onPress={() => setCurrentScreen('003')}>
            <Text style={styles.btnStartJourneyText002}>Bắt đầu hành trình xanh</Text>
            <MaterialCommunityIcons name="arrow-right" size={18} color="#1A2E22" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          {/* DÒNG ĐĂNG NHẬP DƯỚI ĐÁY */}
          <View style={styles.loginRowBottom002}>
            <Text style={styles.loginRowSub002}>Đã có tài khoản? </Text>
            <TouchableOpacity onPress={() => setCurrentScreen('003')}>
              <Text style={styles.loginRowBold002}>Đăng nhập</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.partnerEntry002} onPress={onOpenCollector}>
            <MaterialCommunityIcons name="truck-delivery-outline" size={16} color="#DCE9D1" />
            <Text style={styles.partnerEntryText002}>Dành cho đối tác Ve Ve</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.partnerEntry002} onPress={onOpenAdmin}>
            <MaterialCommunityIcons name="office-building-cog-outline" size={16} color="#DCE9D1" />
            <Text style={styles.partnerEntryText002}>Cổng vận hành trạm</Text>
          </TouchableOpacity>

          {/* Thanh home */}
          <View style={styles.homeIndicator002} />
          <View style={{ height: 20 }} />
        </ScrollView>
      </View>
    );
  }

  // ==========================================
  // SCREEN 003: Chào mừng trở lại (Đăng nhập)
  // ==========================================
  if (currentScreen === '003') {
    return (
      <AuthScreen>
        <AuthHeader contextCode="003 / HỘ GIA ĐÌNH   •   Đăng nhập" title="Chào mừng trở lại" pill />
        <ScrollView style={styles.authBody} contentContainerStyle={styles.authContent003} showsVerticalScrollIndicator={false}>
          <ImageBackground source={heroPlant002} style={styles.ecoBanner003} imageStyle={styles.ecoBannerImage003}>
            <View style={styles.ecoBannerShade003} />
            <View style={styles.ecoBannerBadge003}>
              <Text style={styles.ecoBannerBadgeText003}>ECOZY • HỘ GIA ĐÌNH</Text>
            </View>
            <Text style={styles.ecoBannerTitle003}>Tiếp nối vòng xanh.</Text>
            <Text style={styles.ecoBannerSub003}>Đăng nhập để tích điểm và đặt lịch thu gom tại nhà.</Text>
          </ImageBackground>

          <View style={styles.authInputBox}>
            <Text style={styles.authInputLabel}>Số điện thoại</Text>
            <TextInput style={styles.authInputText} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          </View>

          <View style={[styles.authInputBox, styles.authPasswordBox]}>
            <View style={styles.authInputTopline}>
              <Text style={styles.authInputLabel}>Mật khẩu</Text>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} accessibilityLabel="Hiện hoặc ẩn mật khẩu">
                <MaterialCommunityIcons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color="#DCE9D1" />
              </TouchableOpacity>
            </View>
            <TextInput style={styles.authInputText} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
          </View>

          <TouchableOpacity style={styles.authForgotLink} onPress={() => setCurrentScreen('006')}>
            <Text style={styles.authLinkText}>Quên mật khẩu?</Text>
          </TouchableOpacity>

          <View style={styles.authSeparator}>
            <View style={styles.authSeparatorLine} />
            <Text style={styles.authSeparatorText}>hoặc tiếp tục với</Text>
            <View style={styles.authSeparatorLine} />
          </View>

          <TouchableOpacity style={styles.authGoogleButton} onPress={onLoginSuccess}>
            <MaterialCommunityIcons name="google" size={22} color="#E5F0DC" />
            <Text style={styles.authGoogleText}>Tài khoản Google</Text>
          </TouchableOpacity>

          <View style={styles.authSecurityNotice}>
            <MaterialCommunityIcons name="information-outline" size={16} color="#EDF5E7" />
            <Text style={styles.authSecurityText}>EcoZy bảo mật thông tin của bạn. Không chia sẻ mã OTP cho bất kỳ ai.</Text>
          </View>
        </ScrollView>
        <View style={styles.authFooter}>
          <TouchableOpacity style={styles.authPrimaryButton} onPress={onLoginSuccess}>
            <Text style={styles.authPrimaryButtonText}>Đăng nhập</Text>
          </TouchableOpacity>
          <View style={styles.authFooterSwitch}>
            <Text style={styles.authFooterSub}>Chưa có tài khoản? </Text>
            <TouchableOpacity onPress={() => setCurrentScreen('004')}>
              <Text style={styles.authFooterLink}>Đăng ký</Text>
            </TouchableOpacity>
          </View>
        </View>
      </AuthScreen>
    );
  }

  // ==========================================
  // SCREEN 004: Tạo tài khoản xanh (Đăng ký)
  // ==========================================
  if (currentScreen === '004') {
    return (
      <AuthScreen>
        <AuthHeader contextCode="004 / HỘ GIA ĐÌNH   •   Đăng ký" title="Tạo tài khoản xanh" titleIcon="leaf" pill />
        <ScrollView style={styles.authBody} contentContainerStyle={styles.authContent004} showsVerticalScrollIndicator={false}>
          <View style={styles.registerIntro004}>
            <Text style={styles.introBadge004}>BẮT ĐẦU TỪ MỘT HÀNH ĐỘNG NHỎ</Text>
            <Text style={styles.introDesc004}>Cùng cộng đồng biến rác thải thành giá trị.</Text>
          </View>

          <View style={styles.authInputBox}>
            <Text style={styles.authInputLabel}>Họ và tên</Text>
            <TextInput style={styles.authInputText} value={fullName} onChangeText={setFullName} placeholder="Nhập họ và tên của bạn" placeholderTextColor="#D0DDCA" />
          </View>

          <View style={styles.authInputBox}>
            <Text style={styles.authInputLabel}>Số điện thoại</Text>
            <TextInput style={styles.authInputText} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
          </View>

          <View style={styles.authInputBox}>
            <View style={styles.authInputTopline}>
              <Text style={styles.authInputLabel}>Mật khẩu</Text>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} accessibilityLabel="Hiện hoặc ẩn mật khẩu">
                <MaterialCommunityIcons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color="#EDF5E7" />
              </TouchableOpacity>
            </View>
            <TextInput style={styles.authInputText} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} />
            <View style={styles.passwordRulesRow004}>
              <Text style={styles.ruleChecked004}>✓ Ít nhất 8 ký tự</Text>
              <Text style={styles.ruleChecked004}>✓ Có chữ và số</Text>
            </View>
          </View>

          <View style={styles.authInputBox}>
            <View style={styles.authInputTopline}>
              <Text style={styles.authInputLabel}>Nhập lại mật khẩu</Text>
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} accessibilityLabel="Hiện hoặc ẩn mật khẩu xác nhận">
                <MaterialCommunityIcons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={22} color="#EDF5E7" />
              </TouchableOpacity>
            </View>
            <TextInput style={styles.authInputText} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showPassword} />
          </View>

          <TouchableOpacity style={styles.termsRow004} onPress={() => setAgreeTerms(!agreeTerms)}>
            <MaterialCommunityIcons name={agreeTerms ? 'checkbox-marked' : 'checkbox-blank-outline'} size={22} color={agreeTerms ? '#BFE19B' : '#EDF5E7'} />
            <Text style={styles.termsText004}>
              Tôi đồng ý với <Text style={styles.termsLink004}>Điều khoản sử dụng</Text> và <Text style={styles.termsLink004}>Chính sách bảo mật</Text> của EcoZy.
            </Text>
          </TouchableOpacity>
        </ScrollView>
        <View style={styles.authFooter}>
          <TouchableOpacity style={styles.authPrimaryButton} onPress={() => setCurrentScreen('005')}>
            <Text style={styles.authPrimaryButtonText}>Đăng ký tài khoản</Text>
          </TouchableOpacity>
          <View style={styles.authFooterSwitch}>
            <Text style={styles.authFooterSub}>Đã có tài khoản? </Text>
            <TouchableOpacity onPress={() => setCurrentScreen('003')}>
              <Text style={styles.authFooterLink}>Đăng nhập</Text>
            </TouchableOpacity>
          </View>
        </View>
      </AuthScreen>
    );
  }

  // ==========================================
  // SCREEN 005: Xác thực số điện thoại (OTP)
  // ==========================================
  if (currentScreen === '005') {
    return (
      <AuthScreen>
        <AuthHeader contextCode="005 / HỘ GIA ĐÌNH   •   Mã OTP" title="Xác thực số điện thoại" />
        <ScrollView style={styles.authBody} contentContainerStyle={styles.authContent005} showsVerticalScrollIndicator={false}>
          <View style={styles.otpBanner005}>
            <View style={styles.authIconRing}>
              <MaterialCommunityIcons name="message-outline" size={44} color="#BFE19B" />
            </View>
            <Text style={styles.otpTitle005}>Kiểm tra tin nhắn nhé</Text>
            <Text style={styles.otpSub005}>Mã xác thực đã được gửi đến 0912 ••• 678.</Text>
          </View>

          <View style={styles.otpSlotsRow005}>
            {otp.map((val, idx) => (
              <View key={idx} style={[styles.otpSlot005, val ? styles.otpSlotFilled005 : null, idx === 4 ? styles.otpSlotActive005 : null]}>
                <Text style={styles.otpSlotText005}>{val}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.resendRow005}>
            <Text style={styles.resendText005}>Gửi lại mã sau 00:42</Text>
          </TouchableOpacity>

          <View style={styles.otpWarnCard005}>
            <MaterialCommunityIcons name="information-outline" size={16} color="#EDF5E7" />
            <Text style={styles.otpWarn005}>Mã có hiệu lực trong 5 phút. Không cung cấp OTP qua điện thoại hoặc mạng xã hội.</Text>
          </View>

          <View style={styles.otpChannelCard005}>
            <Text style={styles.channelTitle005}>Kênh nhận mã  ·  Tin nhắn SMS</Text>
            <Text style={styles.channelTitle005}>Hỗ trợ xác thực  ·  1900 636 812</Text>
          </View>
        </ScrollView>
        <View style={styles.authFooter}>
          <TouchableOpacity style={styles.authPrimaryButton} onPress={onLoginSuccess}>
            <Text style={styles.authPrimaryButtonText}>Xác nhận mã</Text>
          </TouchableOpacity>
        </View>
      </AuthScreen>
    );
  }

  // ==========================================
  // SCREEN 006: Quên mật khẩu
  // ==========================================
  return (
    <AuthScreen>
      <AuthHeader contextCode="006 / HỘ GIA ĐÌNH   •   Khôi phục tài khoản" title="Quên mật khẩu" />
      <ScrollView style={styles.authBody} contentContainerStyle={styles.authContent006} showsVerticalScrollIndicator={false}>
        <View style={styles.forgotIconRing006}>
          <MaterialCommunityIcons name="key-outline" size={46} color="#BFE19B" />
        </View>
        <Text style={styles.forgotHeroTitle006}>Lấy lại quyền truy cập</Text>
        <Text style={styles.forgotHeroSub006}>Nhập số điện thoại đã đăng ký. Chúng tôi sẽ gửi mã để bạn đặt mật khẩu mới.</Text>

        <View style={styles.authInputBox}>
          <Text style={styles.authInputLabel}>Số điện thoại</Text>
          <TextInput style={styles.authInputText} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        </View>

        <View style={styles.stepsCard006}>
          <View style={styles.stepItem006}>
            <Text style={styles.stepNumber006}>1</Text>
            <Text style={[styles.stepDesc006, styles.stepCurrent006]}>Xác thực số điện thoại</Text>
          </View>
          <View style={styles.stepItem006}>
            <Text style={styles.stepNumber006}>2</Text>
            <Text style={styles.stepDesc006}>Nhập mã OTP qua SMS</Text>
          </View>
          <View style={[styles.stepItem006, styles.stepLast006]}>
            <Text style={styles.stepNumber006}>3</Text>
            <Text style={styles.stepDesc006}>Tạo mật khẩu mới</Text>
          </View>
        </View>

        <View style={styles.warnBox006}>
          <MaterialCommunityIcons name="information-outline" size={16} color="#EDF5E7" />
          <Text style={styles.warnText006}>Bạn không còn sử dụng số này? Liên hệ 1900 636 812 để được hỗ trợ xác minh.</Text>
        </View>

        <Text style={styles.recoveryNote006}>Thông tin khôi phục chỉ được dùng để bảo vệ tài khoản.</Text>
      </ScrollView>
      <View style={[styles.authFooter, styles.authFooter006]}>
        <TouchableOpacity style={styles.authPrimaryButton} onPress={() => setCurrentScreen('005')}>
          <Text style={styles.authPrimaryButtonText}>Gửi mã xác thực</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.authBackLink006} onPress={() => setCurrentScreen('003')}>
          <Text style={styles.authFooterLink}>Quay lại đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  // ================= 001 STYLES =================
  splashContainer: {
    flex: 1,
    backgroundColor: '#3B4F35',
  },
  splashBgImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  greenForestOverlay: {
    flex: 1,
    backgroundColor: 'rgba(55, 76, 52, 0.42)',
    position: 'relative',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 22,
  },
  notchWrap: {
    position: 'absolute',
    top: 14,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  notchPill: {
    width: 84,
    height: 18,
    borderRadius: 10,
    backgroundColor: '#050805',
  },
  statusBar001: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    zIndex: 2,
  },
  statusTime001: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  statusIcons001: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fiveGText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '800',
    marginRight: 6,
  },
  batteryBorder: {
    width: 20,
    height: 10,
    borderWidth: 1,
    borderColor: '#FFF',
    borderRadius: 3,
    padding: 1,
    justifyContent: 'center',
  },
  batteryFill: {
    width: 14,
    height: 6,
    backgroundColor: '#FFF',
    borderRadius: 1,
  },
  contextLabel001Wrap: {
    position: 'absolute',
    top: 56,
    left: 22,
    zIndex: 2,
  },
  contextLabel001: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  logoCenterWrap: {
    position: 'absolute',
    top: '46%',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  brandTitle001: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1,
    textAlign: 'center',
  },
  sloganText001: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginTop: 6,
    textAlign: 'center',
  },
  homeBar001: {
    position: 'absolute',
    bottom: 12,
    left: '50%',
    marginLeft: -70,
    width: 140,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },

  // ================= 002 STYLES (MATCHES FIGMA EXACTLY) =================
  screenWrap002: {
    flex: 1,
    backgroundColor: '#374D34', // Nền rêu xanh quân đội chính xác trong ảnh Figma bạn gửi
    position: 'relative',
  },
  notchWrap002: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 20,
  },
  notchPill002: {
    width: 80,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#050805',
  },
  statusBar002: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 6,
    zIndex: 10,
  },
  time002: {
    color: '#E8F5E9',
    fontSize: 13,
    fontWeight: '700',
  },
  statusRight002: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fiveG002: {
    color: '#E8F5E9',
    fontSize: 10,
    fontWeight: '800',
    marginRight: 6,
  },
  batteryOuter002: {
    width: 20,
    height: 10,
    borderWidth: 1,
    borderColor: '#E8F5E9',
    borderRadius: 3,
    padding: 1,
    justifyContent: 'center',
  },
  batteryInner002: {
    width: 14,
    height: 6,
    backgroundColor: '#E8F5E9',
    borderRadius: 1,
  },
  headerBar002: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  logoRow002: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoSquare002: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginRight: 10,
  },
  logoCircleTrack002: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#BEE3B8',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoGreenDot002: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#8CD374',
  },
  logoTitleCol002: {
    justifyContent: 'center',
  },
  brandName002: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.3,
  },
  brandSlogan002: {
    color: '#BEE3B8',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  contextPill002: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  contextGreenDot002: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#8CD374',
    marginRight: 6,
  },
  contextText002: {
    color: '#E8F5E9',
    fontSize: 10,
    fontWeight: '800',
  },
  scrollBody002: {
    flex: 1,
    paddingHorizontal: 16,
  },
  mainCard002: {
    backgroundColor: '#263824', // Card màu xanh rêu đậm
    borderRadius: 24,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: 14,
  },
  heroImageWrap002: {
    height: 210,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E2B1C',
  },
  heroImage002: {
    width: '100%',
    height: '100%',
  },
  cardHeaderButtons002: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 5,
  },
  chipPointsGlass002: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  chipPointsGlassText002: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
  },
  chipAddWasteGlass002: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  chipAddWasteGlassText002: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
  },
  centerTargetRing002: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerDashedRing002: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.7)',
    borderStyle: 'dashed',
    position: 'absolute',
  },
  innerSproutCircle002: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#334830',
    borderWidth: 3,
    borderColor: '#8CD374',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMarkBadge002: {
    position: 'absolute',
    bottom: -6,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2ECC71',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weeklyGoalBox002: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 12,
    marginTop: 10,
  },
  goalTitleRow002: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  goalTitleLeft002: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalTitleText002: {
    color: '#D4E9DE',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  goalPercentText002: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '900',
  },
  goalTrack002: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  goalFill002: {
    width: '64%',
    height: '100%',
    backgroundColor: '#8CD374',
    borderRadius: 4,
  },
  aiCardInside002: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 12,
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiIconSquare002: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.14)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  aiTextCol002: {
    flex: 1,
  },
  aiTitleRow002: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiTitle002: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
  },
  newBadge002: {
    backgroundColor: '#3E5C38',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 6,
    marginLeft: 8,
  },
  newBadgeText002: {
    color: '#BEE3B8',
    fontSize: 9,
    fontWeight: '900',
  },
  aiDesc002: {
    color: '#A8C2A5',
    fontSize: 11,
    marginTop: 2,
  },
  twoTabsRow002: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  tabBorderActive002: {
    flex: 0.48,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  tabTextActive002: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '800',
    marginLeft: 6,
  },
  tabBorderInactive002: {
    flex: 0.48,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabTextInactive002: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 6,
  },
  textSection002: {
    alignItems: 'center',
    marginVertical: 6,
  },
  sloganTag002: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
  },
  sloganTagText002: {
    color: '#BEE3B8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
    marginLeft: 4,
  },
  headingTitle1_002: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 32,
  },
  headingTitle2_002: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 32,
  },
  bodyDescription002: {
    color: '#D4E9DE',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
    paddingHorizontal: 20,
  },
  btnStartJourney002: {
    backgroundColor: '#B5DE87', // Xanh mầm lá non nhạt chuẩn ảnh Figma
    borderRadius: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 10,
  },
  btnStartJourneyText002: {
    color: '#1A2E22',
    fontSize: 15,
    fontWeight: '900',
  },
  loginRowBottom002: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  partnerEntry002: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    paddingVertical: 8,
  },
  partnerEntryText002: {
    color: '#DCE9D1',
    fontSize: 12,
    fontWeight: '700',
  },
  loginRowSub002: {
    color: '#A8C2A5',
    fontSize: 13,
  },
  loginRowBold002: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  homeIndicator002: {
    width: 140,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignSelf: 'center',
    marginTop: 8,
  },

  // ================= 003, 004, 005, 006 GENERAL STYLES =================
  screenWrap: {
    flex: 1,
    backgroundColor: THEME.colors.sand,
  },
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  ecoBanner003: {
    height: 181,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    position: 'relative',
    overflow: 'hidden',
    justifyContent: 'center',
  },
  ecoBannerImage003: {
    borderRadius: 18,
  },
  ecoBannerBadge003: {
    alignItems: 'center',
    backgroundColor: 'rgba(73, 101, 69, 0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 18,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  ecoBannerBadgeText003: {
    color: '#E1F0CF',
    fontSize: 11,
    fontWeight: '700',
  },
  ecoBannerTitle003: {
    color: '#FFF',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 8,
  },
  ecoBannerSub003: {
    color: '#FFF',
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '500',
  },
  ecoBannerShade003: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(13, 30, 18, 0.42)',
  },
  formCard003: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2ECE5',
    marginBottom: 16,
  },
  inputField003: {
    paddingVertical: 4,
  },
  inputLabelRow003: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  inputLabel003: {
    color: THEME.colors.textSub,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  inputText003: {
    color: '#1A2E22',
    fontSize: 15,
    fontWeight: '800',
    paddingVertical: 4,
  },
  fieldDivider003: {
    height: 1,
    backgroundColor: '#F0F4F1',
    marginVertical: 10,
  },
  forgotPassBtn003: {
    alignSelf: 'flex-end',
    marginTop: 8,
  },
  forgotPassText003: {
    color: THEME.colors.forest,
    fontSize: 12,
    fontWeight: '800',
  },
  btnPrimaryGreen: {
    backgroundColor: THEME.colors.forestDark,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  btnPrimaryGreenText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  authSwitchRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  authSwitchSub: {
    color: THEME.colors.textSub,
    fontSize: 13,
  },
  authSwitchBold: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '800',
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2ECE5',
  },
  separatorText: {
    color: THEME.colors.textSub,
    fontSize: 12,
    marginHorizontal: 12,
  },
  btnGoogle003: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2ECE5',
    marginBottom: 16,
  },
  btnGoogleText003: {
    color: '#1A2E22',
    fontSize: 14,
    fontWeight: '800',
    marginLeft: 10,
  },
  securityNotice003: {
    color: THEME.colors.textSub,
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
  },
  greenDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.mint,
    marginRight: 6,
  },

  // 004 SPECIFIC
  registerIntroCard004: {
    backgroundColor: '#E8F5E9',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  introBadge004: {
    color: '#E4F0D8',
    fontSize: 11,
    fontWeight: '700',
  },
  introDesc004: {
    color: '#F3F7EF',
    fontSize: 15,
    fontWeight: '500',
  },
  passwordRulesRow004: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 8,
  },
  ruleChecked004: {
    color: '#E2F0D1',
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: 'rgba(183, 212, 151, 0.2)',
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
  },
  termsRow004: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
    marginBottom: 12,
    paddingHorizontal: 0,
  },
  termsText004: {
    flex: 1,
    marginLeft: 12,
    color: '#F1F6EC',
    fontSize: 13,
    lineHeight: 19,
  },
  termsLink004: {
    color: '#E1F0CF',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  // 005 SPECIFIC
  otpBanner005: {
    backgroundColor: 'rgba(75, 101, 80, 0.42)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    marginBottom: 16,
  },
  otpTitle005: {
    color: '#FFF',
    fontSize: 25,
    fontWeight: '800',
    marginTop: 22,
    textAlign: 'center',
  },
  otpSub005: {
    color: '#F2F6EE',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  otpSlotsRow005: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  otpSlot005: {
    flex: 1,
    height: 58,
    borderRadius: 26,
    backgroundColor: 'rgba(75, 101, 80, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.48)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpSlotFilled005: {
    borderColor: 'rgba(196, 221, 175, 0.58)',
    backgroundColor: 'rgba(75, 101, 80, 0.95)',
  },
  otpSlotActive005: {
    borderColor: '#BFE19B',
  },
  otpSlotText005: {
    color: '#FFF',
    fontSize: 23,
    fontWeight: '700',
  },
  resendRow005: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resendText005: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '500',
  },
  otpChannelCard005: {
    backgroundColor: 'rgba(75, 101, 80, 0.82)',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    marginBottom: 12,
  },
  channelRow005: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelTextWrap005: {
    marginLeft: 12,
    flex: 1,
  },
  channelTitle005: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 26,
  },
  channelSub005: {
    color: THEME.colors.textSub,
    fontSize: 11,
    marginTop: 2,
  },
  otpWarn005: {
    flex: 1,
    color: '#FFF',
    fontSize: 13,
    lineHeight: 19,
  },
  backLink005: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  backLinkText005: {
    color: THEME.colors.forest,
    fontSize: 13,
    fontWeight: '800',
  },

  // 006 SPECIFIC
  forgotHeroCard006: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2ECE5',
    marginBottom: 16,
  },
  forgotHeroTitle006: {
    color: '#1A2E22',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  forgotHeroSub006: {
    color: THEME.colors.textSub,
    fontSize: 13,
    lineHeight: 19,
  },
  stepsCard006: {
    backgroundColor: 'rgba(75, 101, 80, 0.82)',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 17,
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    marginBottom: 14,
  },
  stepsTitle006: {
    color: THEME.colors.forest,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  stepItem006: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  stepDesc006: {
    color: '#F2F6EE',
    fontSize: 13,
    fontWeight: '500',
  },
  warnBox006: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#526B4B',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  warnText006: {
    flex: 1,
    color: '#FFF',
    fontSize: 13,
    lineHeight: 19,
  },
  authScreen: {
    flex: 1,
    backgroundColor: '#354E40',
    position: 'relative',
  },
  authHeader: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
  },
  authStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authStatusTime: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  authStatusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  authContext: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 22,
    marginBottom: 12,
  },
  authContextPill: {
    backgroundColor: 'rgba(38, 67, 45, 0.28)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  authContextDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D9EDC5',
    marginRight: 8,
  },
  authContextText: {
    color: '#E8F2DD',
    fontSize: 12,
    fontWeight: '700',
  },
  authTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  authHeaderTitle: {
    flexShrink: 1,
    color: '#FFF',
    fontSize: 27,
    lineHeight: 35,
    fontWeight: '800',
  },
  authBody: {
    flex: 1,
  },
  authContent003: {
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: 14,
  },
  authContent004: {
    paddingHorizontal: 24,
    paddingTop: 4,
    paddingBottom: 14,
  },
  authContent005: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
  },
  authContent006: {
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 12,
  },
  authInputBox: {
    backgroundColor: 'rgba(75, 101, 80, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginBottom: 12,
  },
  authInputTopline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authInputLabel: {
    color: '#F1F6EC',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  authInputText: {
    color: '#FFF',
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
    paddingVertical: 0,
  },
  authPasswordBox: {
    marginBottom: 0,
  },
  authForgotLink: {
    alignSelf: 'flex-end',
    paddingVertical: 5,
    marginTop: 5,
  },
  authLinkText: {
    color: '#E1F0CF',
    fontSize: 14,
    fontWeight: '600',
  },
  authSeparator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 17,
  },
  authSeparatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(205, 225, 188, 0.48)',
  },
  authSeparatorText: {
    color: '#F1F6EC',
    fontSize: 13,
    marginHorizontal: 12,
  },
  authGoogleButton: {
    height: 48,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(75, 101, 80, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    borderRadius: 14,
  },
  authGoogleText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 10,
  },
  authSecurityNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 7,
    marginTop: 24,
  },
  authSecurityText: {
    flex: 1,
    color: '#F1F6EC',
    fontSize: 13,
    lineHeight: 19,
  },
  authFooter: {
    backgroundColor: '#354E40',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
  },
  authPrimaryButton: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C6E5A3',
    borderRadius: 14,
  },
  authPrimaryButtonText: {
    color: '#112D1A',
    fontSize: 16,
    fontWeight: '700',
  },
  authFooterSwitch: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  authFooterSub: {
    color: '#F1F6EC',
    fontSize: 13,
  },
  authFooterLink: {
    color: '#E1F0CF',
    fontSize: 13,
    fontWeight: '700',
  },
  registerIntro004: {
    marginBottom: 22,
  },
  authIconRing: {
    width: 108,
    height: 108,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 54,
    borderWidth: 8,
    borderColor: 'rgba(196, 221, 175, 0.4)',
    backgroundColor: 'rgba(75, 101, 80, 0.28)',
  },
  otpWarnCard005: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: 'rgba(75, 101, 80, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(196, 221, 175, 0.42)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
  },
  forgotIconRing006: {
    width: 108,
    height: 108,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 54,
    borderWidth: 8,
    borderColor: 'rgba(196, 221, 175, 0.4)',
    backgroundColor: 'rgba(75, 101, 80, 0.28)',
    marginTop: 18,
    marginBottom: 20,
  },
  forgotHeroTitle006: {
    color: '#FFF',
    fontSize: 25,
    lineHeight: 38,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },
  forgotHeroSub006: {
    color: '#F2F6EE',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginBottom: 16,
  },
  stepNumber006: {
    width: 18,
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  stepCurrent006: {
    color: '#FFF',
    fontWeight: '700',
  },
  stepLast006: {
    marginBottom: 0,
  },
  recoveryNote006: {
    color: '#F2F6EE',
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginBottom: 2,
  },
  authFooter006: {
    paddingTop: 12,
  },
  authBackLink006: {
    alignItems: 'center',
    paddingTop: 12,
  },
});
