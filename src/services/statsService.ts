import { supabase } from "../lib/supabase";

export type PublicAppStats = {
  email_subscriber_count: number;
  push_subscriber_count: number;
  trailer_clicks: number;
  official_clicks: number;
  alert_enabled_count: number;
};

export async function getPublicAppStats(): Promise<PublicAppStats | null> {
  const { data, error } = await supabase
    .from("public_app_stats")
    .select("*")
    .single();

  if (error) {
    console.error("Failed to fetch public app stats:", error);
    return null;
  }

  return data;
}

export async function trackEvent(eventName: string): Promise<void> {
  const { error } = await supabase.from("event_logs").insert({
    event_name: eventName,
    source: "gta6-countdown-ios",
  });

  if (error) {
    console.error("Failed to track event:", error);
  }
}