import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Konfigurasi awal Capacitor untuk Taman Ceria.
 * Sebelum upload pertama kali ke Google Play / App Store,
 * ganti `appId` dengan domain unik milikmu (misalnya: com.namastudio.tamanceria).
 */
const config: CapacitorConfig = {
  appId: 'id.tamanceria.app',
  appName: 'Taman Ceria',
  webDir: 'dist',
  backgroundColor: '#eef7e8',
  android: {
    backgroundColor: '#eef7e8',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  ios: {
    backgroundColor: '#eef7e8',
    contentInset: 'automatic',
    limitsNavigationsToAppBoundDomains: true,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#6a8e2c',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP',
    },
  },
};

export default config;
