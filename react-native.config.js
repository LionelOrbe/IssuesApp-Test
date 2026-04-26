// react-native.config.js
// Tells `npx react-native link` (and the autolinking pipeline) where
// the custom font assets live so they get copied to:
//   Android → android/app/src/main/assets/fonts/
//   iOS     → Info.plist UIAppFonts  (via pod install)
module.exports = {
  project: {
    ios: {},
    android: {},
  },
  assets: ['./assets/fonts/'],
};
