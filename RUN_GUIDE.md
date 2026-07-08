# PlieApp Run Guide

This project is configured with a complete React Native CLI setup, Redux Toolkit state management, Axios API integrations, and custom bottom navigation.

## 🛠️ Prerequisites
- Node.js >= 20.0.0 (Installed)
- pnpm (Installed)
- Xcode / Cocoapods (Installed & Linked)

## 🚀 Running the App

1. **Start the Metro Bundler** (in a separate terminal window):
   ```bash
   pnpm start
   ```

2. **Run on iOS Simulator**:
   ```bash
   pnpm ios
   ```

3. **Run on Android Emulator**:
   ```bash
   pnpm android
   ```

## 📂 Source Code Structure
- `src/theme/colors.ts`: The visual palette and brand colors.
- `src/services/api.ts`: API clients and requests (Login and Events Listing).
- `src/store/`: State management store and Redux slices (`auth`, `events`, `favorites`).
- `src/screens/`: Screen components (`Splash`, `Login`, `Events`, `Favorites`, `Profile`, `MainTabs`).
- `src/navigation/AppNavigator.tsx`: React Navigation setup.
