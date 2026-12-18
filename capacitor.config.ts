// Capacitor Android APK configuration (used when running `npx cap add android` / `npm run apk:sync`)
const config = {
  appId: 'com.quizzy.hclarena',
  appName: 'Quizzy',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#020617',
  },
};

export default config;
