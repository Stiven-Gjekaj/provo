// Each device is one file. The page loads it when the seller selects the device.
export const devices = {
  ios: () => import("./ios.js"),
  android: () => import("./android.js"),
  windows: () => import("./windows.js"),
  mac: () => import("./mac.js"),
};

// The apps that a backup can miss, for all devices.
export const apps = () => import("./apps.js");
