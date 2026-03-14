# DermaAI Mobile - Installation & Getting Started Guide

## Quick Start (5 minutes)

### 1. Install Expo CLI
```bash
npm install -g expo-cli
```

### 2. Navigate to Project
```bash
cd DermaAI-Mobile
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm start
```

### 5. Run on Device
- **iOS**: Press `i` or scan QR code with Camera app
- **Android**: Press `a` or scan QR code with Expo Go app

## Detailed Setup Instructions

### Prerequisites

- **Node.js**: v16 or higher
  ```bash
  node --version  # Check version
  ```

- **npm or yarn**: Usually comes with Node.js
  ```bash
  npm --version
  yarn --version
  ```

- **Expo CLI**: Global installation
  ```bash
  npm install -g expo-cli
  expo --version
  ```

- **Mobile Device or Emulator**
  - **iOS**: iPhone/iPad or Xcode simulator
  - **Android**: Android device or Android Studio emulator

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd DermaAI-Mobile
```

### Step 2: Install Dependencies

```bash
# Using npm
npm install

# Or using yarn
yarn install
```

This will install all dependencies listed in `package.json`:
- React Native & Expo
- Navigation libraries
- Camera & Location APIs
- UI icons (Lucide)
- AsyncStorage for data persistence

### Step 3: Verify Installation

```bash
# Check Expo CLI
expo whoami

# List installed packages
npm list expo react-native

# Check TypeScript compiler
npx tsc --version
```

### Step 4: Start Development Server

```bash
npm start
# or
expo start
```

You should see:
```
> exp@0.0.1 start
> expo start

Starting Expo Server on http://localhost:19002
...
Scan this QR code to open your app:
[QR CODE]
```

### Step 5: Run on Device

#### Option A: Physical Device (Recommended)

**iOS:**
1. Install Expo Go from App Store
2. Scan the QR code in the terminal
3. Tap "Open with Expo Go"

**Android:**
1. Install Expo Go from Google Play Store
2. Scan the QR code in the terminal
3. Tap notification to open

#### Option B: iOS Simulator (Mac only)

```bash
# Start and open in simulator automatically
npm run ios
# or
expo start --ios
```

#### Option C: Android Emulator

```bash
# Ensure Android emulator is running first, then:
npm run android
# or
expo start --android
```

## Environment Setup

### iOS Setup (for building)

```bash
# Install pods for iOS dependencies
cd ios
pod install
cd ..
```

### Android Setup (for building)

No additional setup needed if using Expo. For advanced building:
```bash
# Ensure ANDROID_SDK_ROOT is set
export ANDROID_SDK_ROOT=$HOME/Library/Android/sdk
```

## File Structure Verification

After installation, verify you have:

```
DermaAI-Mobile/
├── node_modules/          (created by npm install)
├── src/
│   ├── navigation/
│   ├── screens/
│   ├── components/
│   ├── context/
│   ├── services/
│   └── types/
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── PROJECT_STRUCTURE.md
```

## Testing Installation

### 1. Check Syntax
```bash
npx tsc --noEmit
```

### 2. Check Imports
The app should start without errors when running:
```bash
npm start
```

### 3. Test Navigation
1. See onboarding screen on first launch
2. Can navigate to login/signup
3. Can fill out questionnaire
4. Can access all bottom tabs

## Troubleshooting

### Issue: "expo: command not found"
```bash
# Solution: Install Expo CLI globally
npm install -g expo-cli
```

### Issue: Dependencies not installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 19002 already in use
```bash
# Use different port
expo start --port 19003
```

### Issue: Camera not working
- **iOS**: Ensure app has camera permission in Settings
- **Android**: Grant camera permission when app asks
- Check `app.json` for camera permission configuration

### Issue: AsyncStorage not persisting data
```bash
# Clear app data and reinstall
npm start -- --clear
```

### Issue: Module not found errors
```bash
# Ensure all imports use correct path aliases
# Check tsconfig.json paths are correct
npm install
```

### Issue: TypeScript errors
```bash
# Check for type errors
npx tsc --noEmit

# If issues persist, clear and reinstall
rm -rf node_modules
npm install
```

## Development Workflow

### 1. Making Changes
```bash
# Edit files in src/
# Changes automatically reload in Expo
```

### 2. Checking Changes
```bash
# Terminal shows any errors
# App reloads automatically
```

### 3. Debugging
```bash
# Press 'd' in terminal to open debugger
# Or use React Native Debugger app
```

### 4. Hot Reload
- Changes in `src/` files auto-reload
- Changes in `app.json` require app restart

## Building for Production

### iOS Build
```bash
eas build --platform ios
```

### Android Build
```bash
eas build --platform android
```

### Both Platforms
```bash
eas build
```

## Project Configuration Files Explained

### app.json
- App name, slug, and version
- iOS/Android specific settings
- Permission requirements
- Plugin configurations

### tsconfig.json
- TypeScript compiler options
- Path aliases (@/* for src/)
- Target ES2020

### babel.config.js
- Babel presets for Expo
- Reanimated plugin for animations

### package.json
- All project dependencies
- NPM scripts
- Project metadata

## Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator |
| `npm test` | Run tests |
| `npx tsc --noEmit` | Check TypeScript errors |
| `npm install <package>` | Add new dependency |
| `npm uninstall <package>` | Remove dependency |

## Performance Tips

1. **Use Expo Go for testing** (faster iteration)
2. **Restart app if performance degrades**
3. **Clear cache with `npm start -- --clear`**
4. **Close other apps on device**
5. **Use LAN network over Tunnel for faster connection**

## Next Steps After Installation

1. **Read README.md** - Feature overview
2. **Check PROJECT_STRUCTURE.md** - Architecture details
3. **Explore src/screens** - Understand screen implementations
4. **Try questionnaire** - Test user flow
5. **Capture photo** - Test camera integration
6. **View recommendations** - Check recommendation engine

## Support & Resources

- **Expo Documentation**: https://docs.expo.dev
- **React Native Documentation**: https://reactnative.dev
- **React Navigation**: https://reactnavigation.org
- **TypeScript**: https://www.typescriptlang.org

## Health Check

After successful installation, you should be able to:
- ✅ See app start without errors
- ✅ Navigate between screens
- ✅ Complete questionnaire
- ✅ See all 5 bottom tabs working
- ✅ Sign out and return to auth flow

---

**You're all set! Start building with DermaAI Mobile.**
