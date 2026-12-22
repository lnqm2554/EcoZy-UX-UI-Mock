import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Text,
  Alert
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { THEME } from './src/theme';

// Import Flow 1 Screens & Sub-flows
import AuthFlow from './src/screens/flow1/AuthFlow';
import HomeScreen from './src/screens/HomeScreen';
import WasteGuideFlow from './src/screens/flow1/WasteGuideFlow';
import ScanScreen from './src/screens/ScanScreen';
import BookingScreen from './src/screens/BookingScreen';
import OrderTrackingFlow from './src/screens/flow1/OrderTrackingFlow';
import RewardsScreen from './src/screens/RewardsScreen';
import CommunityFlow from './src/screens/flow1/CommunityFlow';
import ProfileScreen from './src/screens/ProfileScreen';
import AccountSettingsFlow from './src/screens/flow1/AccountSettingsFlow';
import ProfileSetupScreen from './src/screens/ProfileSetupScreen';
import SupportFlow from './src/screens/SupportFlow';
import CollectorFlow from './src/screens/CollectorFlow';
import AdminFlow from './src/screens/AdminFlow';

const API_URL = 'http://localhost:5000/api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState('home'); 
  const [settingsScreen, setSettingsScreen] = useState('041');
  const [supportScreen, setSupportScreen] = useState('043');
  // Tabs: 'home' | 'waste' | 'scan' | 'booking' | 'tracking' | 'rewards' | 'community' | 'profile' | 'settings'

  const [user, setUser] = useState({
    name: 'Lê Thị Nhật Vy',
    phone: '0912 345 678',
    address: '24 Nguyễn Thị Minh Khai, Hải Châu',
    eco_coins: 2450,
    recycled_kg: 32.5,
    pickup_count: 8,
  });

  const [vouchers, setVouchers] = useState([
    { brand: 'Lá Coffee', title: 'Giảm 30.000đ cho đơn từ 60.000đ', coins_cost: 1200, days_left: 12 },
    { brand: 'Nhà Xanh', title: 'Túi vải tái sử dụng hữu cơ', coins_cost: 2000, days_left: 12 },
    { brand: 'EcoLife Mart', title: 'Voucher 50.000đ mua hàng xanh', coins_cost: 1800, days_left: 8 },
  ]);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const res = await fetch(`${API_URL}/user/profile`);
      const data = await res.json();
      if (data && data.name) setUser(data);
    } catch (e) {}
  };

  const handleBookingConfirmed = async (bookingData) => {
    try {
      await fetch(`${API_URL}/pickups`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          weight_kg: bookingData.kg,
          scheduled_time: bookingData.time,
          address: user.address,
        })
      });
    } catch (e) {}

    setUser(prev => ({
      ...prev,
      eco_coins: prev.eco_coins + bookingData.coins,
      recycled_kg: prev.recycled_kg + parseFloat(bookingData.kg),
      pickup_count: prev.pickup_count + 1,
    }));

    // Chuyển sang màn hình Theo dõi điều phối Ve Ve (021 -> 024)
    setCurrentTab('tracking');
  };

  const handleRedeemVoucher = (voucher) => {
    if (user.eco_coins < voucher.coins_cost) {
      Alert.alert('Thông báo', 'Bạn chưa đủ số dư Eco-Coins để đổi voucher này.');
      return false;
    }
    setUser(prev => ({ ...prev, eco_coins: prev.eco_coins - voucher.coins_cost }));
    return true;
  };

  const handleItemScanned = (item) => {
    setUser(prev => ({ ...prev, eco_coins: prev.eco_coins + 100 }));
    Alert.alert('Đã thêm vào giỏ rác 🌿', `Đã ghi nhận ${item.material}. +100 Eco-Coins tạm tính vào tài khoản!`);
  };

  // NẾU CHƯA ĐĂNG NHẬP: CHẠY LUỒNG ONBOARDING & AUTH (001 - 006)
  if (!isAuthenticated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" backgroundColor={THEME.colors.forestDark} />
        <View style={styles.container}>
          <AuthFlow
            onLoginSuccess={() => { setIsAuthenticated(true); setCurrentTab('setup'); }}
            onOpenCollector={() => { setIsAuthenticated(true); setCurrentTab('collector'); }}
            onOpenAdmin={() => { setIsAuthenticated(true); setCurrentTab('admin'); }}
          />
        </View>
      </SafeAreaView>
    );
  }

  // NẾU ĐÃ ĐĂNG NHẬP: CHẠY CÁC MÀN HÌNH CHÍNH (007 - 045)
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={THEME.colors.forestDark} />

      <View style={styles.container}>
        <LinearGradient
          colors={['#637950', '#4A624C', '#354E40']}
          locations={[0, 0.48, 1]}
          style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}
        />
        {/* TAB CONTROLLERS */}
        {currentTab === 'setup' && (
          <ProfileSetupScreen user={user} onComplete={() => setCurrentTab('home')} />
        )}

        {currentTab === 'home' && (
          <HomeScreen
            user={user}
            vouchers={vouchers}
            onNavigate={setCurrentTab}
            onOpenBooking={() => setCurrentTab('booking')}
          />
        )}

        {currentTab === 'waste' && (
          <WasteGuideFlow
            onBackHome={() => setCurrentTab('home')}
            onOpenScan={() => setCurrentTab('scan')}
            onOpenBooking={() => setCurrentTab('booking')}
          />
        )}

        {currentTab === 'scan' && (
          <ScanScreen onResultAdded={handleItemScanned} />
        )}

        {currentTab === 'booking' && (
          <BookingScreen
            userAddress={user.address}
            onBookConfirmed={handleBookingConfirmed}
            onCancel={() => setCurrentTab('home')}
          />
        )}

        {currentTab === 'tracking' && (
          <OrderTrackingFlow onBackHome={() => setCurrentTab('home')} />
        )}

        {currentTab === 'rewards' && (
          <RewardsScreen
            userCoins={user.eco_coins}
            vouchers={vouchers}
            onRedeemSuccess={handleRedeemVoucher}
          />
        )}

        {currentTab === 'offers' && (
          <RewardsScreen
            initialScreen="010"
            userCoins={user.eco_coins}
            vouchers={vouchers}
            onRedeemSuccess={handleRedeemVoucher}
          />
        )}

        {currentTab === 'community' && (
          <CommunityFlow onBackHome={() => setCurrentTab('home')} />
        )}

        {currentTab === 'profile' && (
          <ProfileScreen
            user={user}
            onOpenSettings={(screen) => { setSettingsScreen(screen); setCurrentTab('settings'); }}
            onOpenSupport={(screen) => { setSupportScreen(screen); setCurrentTab('support'); }}
          />
        )}

        {currentTab === 'settings' && (
          <AccountSettingsFlow
            user={user}
            initialScreen={settingsScreen}
            onBackHome={() => setCurrentTab('profile')}
          />
        )}

        {currentTab === 'support' && (
          <SupportFlow initialScreen={supportScreen} onBack={() => setCurrentTab('profile')} />
        )}

        {currentTab === 'collector' && (
          <CollectorFlow onExit={() => setCurrentTab('home')} />
        )}

        {currentTab === 'admin' && (
          <AdminFlow onExit={() => setCurrentTab('home')} />
        )}

        {/* BOTTOM NAVIGATION (Chuẩn Figma: nav-bottom-household 5 slots) */}
        {currentTab !== 'setup' && currentTab !== 'collector' && currentTab !== 'admin' && (
        <View style={styles.navBar}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setCurrentTab('home')}
          >
            <MaterialCommunityIcons
              name={currentTab === 'home' ? 'home-variant' : 'home-variant-outline'}
              size={24}
              color={currentTab === 'home' ? THEME.colors.mint : '#8E9E94'}
            />
            <Text style={[styles.navLabel, currentTab === 'home' && styles.navLabelActive]}>Trang chủ</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setCurrentTab('waste')}
          >
            <MaterialCommunityIcons
              name={currentTab === 'waste' ? 'recycle' : 'recycle-variant'}
              size={24}
              color={currentTab === 'waste' ? THEME.colors.mint : '#8E9E94'}
            />
            <Text style={[styles.navLabel, currentTab === 'waste' && styles.navLabelActive]}>Cẩm nang</Text>
          </TouchableOpacity>

          {/* CENTER ACTION: AI SCAN CAMERA (btn-scan-camera) */}
          <TouchableOpacity
            style={styles.centerScanBtn}
            onPress={() => setCurrentTab('scan')}
          >
            <MaterialCommunityIcons name="line-scan" size={26} color="#FFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setCurrentTab('community')}
          >
            <MaterialCommunityIcons
              name={currentTab === 'community' ? 'account-group' : 'account-group-outline'}
              size={24}
              color={currentTab === 'community' ? THEME.colors.mint : '#8E9E94'}
            />
            <Text style={[styles.navLabel, currentTab === 'community' && styles.navLabelActive]}>Cộng đồng</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => setCurrentTab('profile')}
          >
            <MaterialCommunityIcons
              name={currentTab === 'profile' || currentTab === 'settings' ? 'account' : 'account-outline'}
              size={24}
              color={currentTab === 'profile' || currentTab === 'settings' ? THEME.colors.mint : '#8E9E94'}
            />
            <Text style={[styles.navLabel, (currentTab === 'profile' || currentTab === 'settings') && styles.navLabelActive]}>Cá nhân</Text>
          </TouchableOpacity>
        </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#354E40',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  },
  navBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#3B5445',
    borderTopWidth: 1,
    borderTopColor: '#829573',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 10,
    paddingHorizontal: 10,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 10,
    color: '#8E9E94',
    fontWeight: '600',
    marginTop: 3,
  },
  navLabelActive: {
    color: THEME.colors.forest,
    fontWeight: '800',
  },
  centerScanBtn: {
    top: -16,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: THEME.colors.forestDark,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFF',
    boxShadow: '0 4px 12px rgba(19,62,43,0.3)',
  },
});
