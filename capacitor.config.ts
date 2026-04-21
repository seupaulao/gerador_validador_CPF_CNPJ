import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.pjlaapps.geradorvalidadorcpfcnpj',
  appName: 'GeradorValidadorCPFCNPJ',
  webDir: 'dist',
  plugins: {
    GoogleMobileAds: {
      // Substitua pelos seus IDs reais do Google AdMob
      appId: '', // Seu App ID do AdMob
    }
  }
};

export default config;
