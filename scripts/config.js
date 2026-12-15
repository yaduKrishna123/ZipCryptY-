/**
 * ZipCryptY Website — Centralized Download & Build Configuration
 * ---------------------------------------------------------------------------
 * Replace the placeholder URLs below with your published macOS and Windows
 * installer URLs when ready. While a placeholder remains, the corresponding
 * download button automatically displays a safe "Coming Soon" state.
 */
window.ZIPCRYPT_CONFIG = {
  MAC_DOWNLOAD_URL: "https://pub-3b68d078ed1f4ed5a568af41f74e5424.r2.dev/zip%20crypt%20y%20mac/ZipCryptY-1.0.0-arm64.dmg",
  WINDOWS_DOWNLOAD_URL: "https://pub-3b68d078ed1f4ed5a568af41f74e5424.r2.dev/zipcryptY%20windows/ZipCryptY%20Setup%201.0.0.exe",

  APP_NAME: "ZipCryptY",
  APP_TAGLINE: "Your Files. Your Password. Your Privacy.",

  PLATFORMS: {
    mac: {
      label: "macOS",
      compatibility: "macOS 12 Monterey or later · Apple Silicon & Intel (.dmg)",
      placeholder: "ADD_MAC_BUILD_URL_HERE",
    },
    windows: {
      label: "Windows",
      compatibility: "Windows 10 & Windows 11 · 64-bit Installer (.exe)",
      placeholder: "ADD_WINDOWS_BUILD_URL_HERE",
    },
  },
};
