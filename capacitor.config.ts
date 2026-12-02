import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'app.ruangusaha.id',
  appName: 'RuangUsaha',
  webDir: 'dist',
  backgroundColor: '#ffffff',
  plugins: { SplashScreen: { launchShowDuration: 2000, backgroundColor: '#ffffff', showSpinner: false } }
};
export default config;