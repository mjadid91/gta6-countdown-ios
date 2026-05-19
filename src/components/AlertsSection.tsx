import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { registerForPushNotifications } from "../services/pushService";

export default function AlertsSection() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleEnableAlerts() {
    setLoading(true);
    setMessage(null);

    const result = await registerForPushNotifications();

    setMessage(result.message);
    setLoading(false);
  }

  return (
    <View style={styles.section}>
      <View style={styles.card}>
        <Text style={styles.kicker}>iOS alerts</Text>
        <Text style={styles.title}>Never miss the countdown</Text>

        <Text style={styles.description}>
          Enable notifications to receive important GTA VI countdown reminders,
          official update alerts, and launch day hype.
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && { transform: [{ scale: 0.98 }] },
          ]}
          onPress={handleEnableAlerts}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Enabling alerts..." : "Enable alerts"}
          </Text>
        </Pressable>

        {message ? <Text style={styles.message}>{message}</Text> : null}

        <Text style={styles.note}>
          You can disable notifications anytime from your iPhone settings.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 22,
    paddingBottom: 52,
    backgroundColor: "#05010a",
  },
  card: {
    borderRadius: 28,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.06)",
    padding: 22,
  },
  kicker: {
    color: "rgba(34,211,238,0.85)",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 3,
    marginBottom: 10,
  },
  title: {
    color: "white",
    fontSize: 42,
    lineHeight: 42,
    fontFamily: "BebasNeue_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  description: {
    marginTop: 12,
    color: "rgba(255,255,255,0.66)",
    fontSize: 15,
    lineHeight: 23,
  },
  button: {
    marginTop: 22,
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "black",
    fontSize: 15,
    fontWeight: "900",
  },
  message: {
    marginTop: 14,
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    lineHeight: 19,
  },
  note: {
    marginTop: 16,
    color: "rgba(255,255,255,0.42)",
    fontSize: 12,
    lineHeight: 18,
  },
});