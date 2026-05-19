# LAJO Mobile App - Setup & Development Guide

## 📱 Project Overview

LAJO Mobile is a React Native Expo app featuring:
- **Tourist Role**: Browse, add to cart, book motorcycles, upload license, checkout
- **Rider Role**: Accept delivery jobs, track location, upload proof
- **Vendor Role**: Manage inventory and revenue
- **Operator Role**: Admin panel for bookings, riders, verifications
- Push notifications via Firebase FCM
- QR code generation and scanning
- Camera access for license uploads

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) OR Android Emulator
- OR physical phone with Expo Go app

### Installation

```bash
# 1. Navigate to mobile directory
cd lajo-mobile

# 2. Install dependencies
npm install

# 3. Create .env file (copy from .env.example)
cp .env.example .env

# 4. Update API_BASE_URL in .env
# For emulator/simulator use localhost
# For physical device use your machine IP

# 5. Start Expo development server
npx expo start

# 6. Press options:
# 'i' = iOS Simulator
# 'a' = Android Emulator
# 'w' = Web browser
# or scan QR code with Expo Go app
```

## 🏗️ Project Structure

```
src/
├── screens/                    # User interface screens
│   ├── SplashScreen.tsx       # 3-second splash
│   ├── HomeScreen.tsx         # Motorcycle listing
│   ├── CartScreen.tsx         # Shopping cart
│   ├── BookingPlanScreen.tsx  # Select date/time/duration
│   ├── LicenseUploadScreen.tsx # OCR verification
│   ├── CheckoutScreen.tsx     # Payment & confirmation
│   └── BookingConfirmScreen.tsx # QR code display
│
├── components/                 # Reusable UI components
│   ├── MotorCard.tsx
│   ├── CartItem.tsx
│   └── ...
│
├── navigation/                 # Route navigation
│   ├── AppNavigator.tsx       # Role-based navigation
│   └── ...
│
├── store/                      # Zustand state management
│   ├── cartStore.ts           # Shopping cart state
│   ├── authStore.ts           # User authentication
│   └── bookingStore.ts        # Booking state
│
├── api/                        # API client
│   └── client.ts              # Axios API calls
│
├── types.ts                    # TypeScript definitions
├── App.tsx                     # Main app entry
└── app.json                    # Expo configuration
```

## 🔑 Environment Setup

Create `.env` file:

```env
# API Configuration
# Android Emulator: http://10.0.2.2:3000
# iOS Simulator: http://localhost:3000
# Physical Device: http://192.168.x.x:3000 (your machine IP)
API_BASE_URL=http://localhost:3000

# Firebase Configuration
EXPO_PUBLIC_FCM_PROJECT_ID=your-project-id
EXPO_PUBLIC_FCM_SENDER_ID=your-sender-id
EXPO_PUBLIC_FCM_API_KEY=your-api-key

# Feature Flags
ENABLE_MOCK_DATA=true
ENABLE_DEBUG_LOGGING=false

# Environment
ENV=development
```

## 📲 Development Workflow

```bash
# Start dev server (watch mode)
npm start

# Start with specific platform
npx expo start --ios
npx expo start --android
npx expo start --web

# Type checking
npm run type-check

# Build preview APK
npx eas build --platform android --profile preview

# Build preview IPA
npx eas build --platform ios --profile preview
```

## 🎨 UI Features

### Screens Implementation

#### 1. **Splash Screen** (3 seconds)
- Logo and branding
- Auto-navigates to Home/Auth

#### 2. **Home Screen**
- List of available motorcycles
- Motor cards with image, model, price, stock
- "+" button to add to cart
- Cart badge in header

#### 3. **Cart Screen**
- List of added motorcycles
- Set booking dates/times for each item
- Toggle Delivery/Self-Pickup
- Delivery address input
- Total price display

#### 4. **Booking Plan Screen** (per motor)
- Date picker (start date)
- Time picker (1-hour intervals)
- Duration selector (4h / 12h / 24h)
- Price calculation display
- Deposit info (RM50)

#### 5. **License Upload Screen**
- Camera/Gallery picker
- OCR verification progress
- License data display
- Progress bar (X of Y licenses)
- Proceed button (active only when all verified)

#### 6. **Checkout Screen**
- Booking summary
- Guest name & WhatsApp (if guest)
- Payment method selection
  - Cash (counter/COD)
  - FPX (Billplz online)
- T&C checkbox
- Confirm booking button

#### 7. **Booking Confirmation Screen**
- Large QR code (screenshotable)
- Booking reference (LAJO-ABC123)
- Delivery info (if applicable)
- Share via WhatsApp button
- Back to home button

## 🔐 Authentication Flow

### Guest Checkout
```
Home → Cart → License → Checkout (name + WhatsApp) → Confirm
```

### Registered User
```
Home → Login/Register → Cart → License → Checkout → Confirm → Dashboard
```

## 📦 API Integration

The app uses Axios client at `src/api/client.ts`:

```typescript
// Example: Get motorcycles
const motors = await apiClient.getMotorcycles();

// Example: Create booking
const booking = await apiClient.createBooking({
  items: [...],
  guest_whatsapp: '...',
  delivery_method: 'delivery',
  payment_method: 'fpx'
});

// Example: Verify license
const result = await apiClient.verifyLicense(base64Image);
```

## 🔔 Push Notifications

Firebase FCM integration via expo-notifications:

```typescript
import * as Notifications from 'expo-notifications';

// Request permission
const permission = await Notifications.requestPermissionsAsync();

// Listen for notifications
Notifications.addNotificationReceivedListener(notification => {
  console.log('Notification:', notification.request.content);
});
```

## 📸 Camera & Image Upload

Using Expo Camera and ImagePicker:

```typescript
import * as ImagePicker from 'expo-image-picker';

// Pick from gallery
const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ImagePicker.MediaTypeOptions.Images,
  allowsEditing: true,
});

// Take photo with camera
const result = await ImagePicker.launchCameraAsync();
```

## 🎯 State Management (Zustand)

```typescript
// Cart Store
import { useCartStore } from './store';

const { cart, addToCart, removeFromCart, getTotalPrice } = useCartStore();

// Auth Store
import { useAuthStore } from './store';

const { user, isLoggedIn, login, logout } = useAuthStore();

// Booking Store
import { useBookingStore } from './store';

const { currentBooking, licenseVerificationStatus } = useBookingStore();
```

## 🏃 Running on Physical Device

```bash
# 1. Connect phone to same WiFi as computer
# 2. Get your machine IP
#    Windows: ipconfig
#    Mac/Linux: ifconfig
# 3. Set API_BASE_URL in .env to your IP
#    API_BASE_URL=http://192.168.x.x:3000
# 4. Download Expo Go from App Store/Play Store
# 5. Scan QR code from `npm start`
```

## 📦 Building for Production

### Prerequisites
- EAS CLI: `npm install -g eas-cli`
- Expo account
- Apple/Google developer accounts (for app store submission)

### Build Process

```bash
# Login to Expo
eas login

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Build for both
eas build --platform all
```

### Submit to App Stores

```bash
# Submit to Google Play Store
eas submit --platform android

# Submit to Apple App Store
eas submit --platform ios
```

## 🎨 Design System

### Colors
- Primary: `#FF6B35` (Orange)
- Secondary: `#004E89` (Dark Blue)
- Success: `#06D6A0` (Green)
- Danger: `#EF476F` (Red)
- Background: `#F5F5F5` (Light Gray)
- Text: `#333333` (Dark Gray)

### Typography
- Headings: Bold, 20-28px
- Body: Regular, 14-16px
- Small: Regular, 12px

### Spacing
- Padding: 8px, 12px, 16px, 24px
- Border Radius: 8px, 12px

## 📊 Mock Data

For development without backend:
- 8 motorcycles with different prices
- Sample bookings and delivery jobs
- Test user profiles

Enable with `ENABLE_MOCK_DATA=true` in `.env`

## 🔧 Troubleshooting

### App won't connect to backend
```
- Check API_BASE_URL in .env
- For Android emulator: use http://10.0.2.2:3000
- For iOS simulator: use http://localhost:3000
- For physical device: use http://YOUR_MACHINE_IP:3000
- Verify backend is running (npm run dev)
- Check firewall isn't blocking port 3000
```

### Expo won't start
```bash
# Clear cache
expo start --clear

# Full clean
rm -rf node_modules
npm install
npx expo start
```

### Camera permission denied
- Check app permissions in device settings
- For iOS: add to Info.plist in app.json
- For Android: check AndroidManifest.xml

### QR code scanning doesn't work
- Ensure camera permission granted
- Test with `react-native-qrcode-svg`
- Check device has camera hardware

## 🎯 Next Steps

1. ✅ Setup environment (.env)
2. ✅ Start dev server (`npm start`)
3. ✅ Test on emulator/device
4. ✅ Build preview APK/IPA
5. ✅ Submit to app stores
6. ✅ Monitor with Firebase console

## 📞 Support

- Expo Docs: https://docs.expo.dev
- React Native: https://reactnative.dev
- Zustand: https://github.com/pmndrs/zustand
- React Navigation: https://reactnavigation.org

---

**Happy coding!** 📱
