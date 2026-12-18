const release = process.env.FITTRACK_OFFLINE === '1'
module.exports = {
  expo: {
    name: 'FitTrack',
    icon: './assets/icon.png',
    slug: 'fittrack-local',
    scheme: 'fittrack',
    version: '1.0.0',
    orientation: 'portrait',
    userInterfaceStyle: 'automatic',
    updates: { enabled: false },
    ios: { bundleIdentifier: 'com.fittrack.personal', supportsTablet: true },
    android: {
      package: 'com.fittrack.personal',
      allowBackup: false,
      blockedPermissions: [
        'android.permission.RECORD_AUDIO',
        'android.permission.READ_MEDIA_VIDEO',
        'android.permission.READ_MEDIA_AUDIO',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.SYSTEM_ALERT_WINDOW',
        ...(release
          ? ['android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE']
          : []),
      ],
    },
    plugins: [
      'expo-sqlite',
      [
        'expo-image-picker',
        {
          photosPermission: 'Select a progress photo to keep in FitTrack.',
          cameraPermission: 'Take a progress photo for your private log.',
          microphonePermission: false,
        },
      ],
      [
        'expo-local-authentication',
        { faceIDPermission: 'Use Face ID to unlock your fitness log.' },
      ],
      'expo-notifications',
    ],
  },
}
