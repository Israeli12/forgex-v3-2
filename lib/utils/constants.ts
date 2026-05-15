export const FRAMEWORKS = [
  { value: "flutter", label: "Flutter", icon: "🐦" },
  { value: "react_native", label: "React Native", icon: "⚛️" },
  { value: "cordova", label: "Cordova", icon: "📱" },
  { value: "ionic", label: "Ionic", icon: "⚡" },
  { value: "capacitor", label: "Capacitor", icon: "🔋" },
  { value: "html", label: "HTML / CSS / JS", icon: "🌐" },
] as const;

export const BUILD_TYPES = [
  { value: "apk", label: "APK", desc: "Android debug/release package" },
  { value: "aab", label: "AAB", desc: "Android App Bundle for Play Store" },
] as const;

export const PLANS = {
  free: { name: "Free", builds: 10, storage: 500, price: 0 },
  pro: { name: "Pro", builds: 100, storage: 5000, price: 12 },
  team: { name: "Team", builds: 500, storage: 20000, price: 39 },
} as const;

export const APP_NAME = "ForgeX Studio";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const ANDROID_PERMISSIONS = [
  { value: "INTERNET", label: "Internet", desc: "Access the internet", recommended: true },
  { value: "VIBRATE", label: "Vibrate", desc: "Vibrate the device", recommended: false },
  { value: "CAMERA", label: "Camera", desc: "Access device camera", recommended: false },
  { value: "RECORD_AUDIO", label: "Microphone", desc: "Record audio", recommended: false },
  { value: "ACCESS_FINE_LOCATION", label: "Precise Location", desc: "GPS-level location", recommended: false },
  { value: "ACCESS_COARSE_LOCATION", label: "Approximate Location", desc: "Network-level location", recommended: false },
  { value: "READ_EXTERNAL_STORAGE", label: "Read Storage", desc: "Read files from device", recommended: false },
  { value: "WRITE_EXTERNAL_STORAGE", label: "Write Storage", desc: "Write files to device", recommended: false },
  { value: "BLUETOOTH", label: "Bluetooth", desc: "Connect to Bluetooth devices", recommended: false },
  { value: "BLUETOOTH_ADMIN", label: "Bluetooth Admin", desc: "Manage Bluetooth settings", recommended: false },
  { value: "NFC", label: "NFC", desc: "Near-field communication", recommended: false },
  { value: "FLASHLIGHT", label: "Flashlight", desc: "Control the flashlight", recommended: false },
  { value: "RECEIVE_BOOT_COMPLETED", label: "Start on Boot", desc: "Run when device boots", recommended: false },
  { value: "FOREGROUND_SERVICE", label: "Foreground Service", desc: "Run persistent background service", recommended: false },
  { value: "POST_NOTIFICATIONS", label: "Notifications", desc: "Send push notifications", recommended: false },
  { value: "BILLING", label: "In-App Billing", desc: "Use Google Play billing", recommended: false },
] as const;

export const CAPACITOR_PLUGINS = [
  { value: "@capacitor/haptics", label: "Haptics", desc: "Vibration and haptic feedback" },
  { value: "@capacitor/preferences", label: "Preferences", desc: "Key-value local storage" },
  { value: "@capacitor/camera", label: "Camera", desc: "Take photos and videos" },
  { value: "@capacitor/geolocation", label: "Geolocation", desc: "Get device location" },
  { value: "@capacitor/filesystem", label: "Filesystem", desc: "Read and write files" },
  { value: "@capacitor/network", label: "Network", desc: "Monitor network status" },
  { value: "@capacitor/share", label: "Share", desc: "Share content to other apps" },
  { value: "@capacitor/clipboard", label: "Clipboard", desc: "Copy and paste" },
  { value: "@capacitor/browser", label: "Browser", desc: "Open URLs in browser" },
  { value: "@capacitor/push-notifications", label: "Push Notifications", desc: "Receive push notifications" },
  { value: "@capacitor/local-notifications", label: "Local Notifications", desc: "Schedule local notifications" },
  { value: "@capacitor/splash-screen", label: "Splash Screen", desc: "Manage splash screen" },
  { value: "@capacitor/status-bar", label: "Status Bar", desc: "Control status bar" },
  { value: "@capacitor/keyboard", label: "Keyboard", desc: "Handle soft keyboard" },
  { value: "@capacitor/device", label: "Device Info", desc: "Get device information" },
  { value: "@capacitor/app", label: "App", desc: "Handle app lifecycle" },
] as const;

export const ANDROID_VERSIONS = [
  { value: 21, label: "Android 5.0 (Lollipop)" },
  { value: 22, label: "Android 5.1 (Lollipop MR1)" },
  { value: 23, label: "Android 6.0 (Marshmallow)" },
  { value: 24, label: "Android 7.0 (Nougat)" },
  { value: 26, label: "Android 8.0 (Oreo)" },
  { value: 28, label: "Android 9.0 (Pie)" },
  { value: 29, label: "Android 10" },
  { value: 30, label: "Android 11" },
  { value: 31, label: "Android 12" },
  { value: 33, label: "Android 13" },
  { value: 34, label: "Android 14" },
] as const;
