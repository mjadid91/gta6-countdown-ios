import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { supabase } from "../lib/supabase";
import { trackEvent } from "./statsService";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
export async function registerForPushNotifications(): Promise<{
  success: boolean;
  message: string;
  token?: string;
}> {
  try {
    if (!Device.isDevice) {
      return {
        success: false,
        message: "Push notifications need a real iPhone.",
      };
    }

    const projectId =
      Constants.expoConfig?.extra?.eas?.projectId ??
      Constants.easConfig?.projectId;

    if (!projectId) {
      return {
        success: false,
        message:
          "Alerts are not fully available in Expo Go. They will work in the final iOS app.",
      };
    }

    const existingPermission = await Notifications.getPermissionsAsync();
    let finalStatus = existingPermission.status;

    if (finalStatus !== "granted") {
      const requestedPermission = await Notifications.requestPermissionsAsync();
      finalStatus = requestedPermission.status;
    }

    if (finalStatus !== "granted") {
      return {
        success: false,
        message: "Notifications permission was not granted.",
      };
    }

    const tokenData = await Notifications.getExpoPushTokenAsync({ projectId });
    const token = tokenData.data;

    const { error } = await supabase.from("push_subscribers").upsert(
      {
        expo_push_token: token,
        source: "gta6-countdown-ios",
        is_enabled: true,
        timezone:
          Intl.DateTimeFormat().resolvedOptions().timeZone ?? "Europe/Paris",
        updated_at: new Date().toISOString(),
      },
      { onConflict: "expo_push_token" }
    );

    if (error) {
      console.error("Failed to save push token:", error);
      return {
        success: false,
        message: "Unable to save notification settings.",
      };
    }

    await trackEvent("alert_enabled");

    return {
      success: true,
      message: "Alerts enabled successfully.",
      token,
    };
  } catch (error) {
    console.error("Push registration failed:", error);

    return {
      success: false,
      message:
        "Alerts are limited in Expo Go. The app interface works, but real push alerts require an iOS build later.",
    };
  }
}