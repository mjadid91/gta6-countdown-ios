import { LinearGradient } from "expo-linear-gradient";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { gta6Data } from "../data/gta";
import { trackEvent } from "../services/statsService";
import AnimatedBackground from "./AnimatedBackground";
import Countdown from "./Countdown";

export default function Hero() {
  async function openTrailer() {
    await trackEvent("trailer_click");
    Linking.openURL(gta6Data.officialUrl);
  }

  async function openOfficial() {
    await trackEvent("official_click");
    Linking.openURL(gta6Data.officialUrl);
  }

  return (
  <LinearGradient
    colors={["#050013", "#170021", "#071827"]}
    style={styles.hero}
  >
    <AnimatedBackground />

    <View style={styles.glowPink} />
    <View style={styles.glowCyan} />

    <View style={styles.badge}>
      <Text style={styles.badgeText}>✦ Unofficial fan-made experience</Text>
    </View>

    <Text style={styles.kicker}>Vice City is waiting</Text>

    <Text style={styles.title}>{gta6Data.title}</Text>

    <Text style={styles.description}>
      A fan-made countdown experience built around anticipation, atmosphere,
      and the launch of Grand Theft Auto VI.
    </Text>

    <Text style={styles.countdownLabel}>{gta6Data.subtitle}</Text>

    <Countdown targetDate={gta6Data.releaseDate} />

    <View style={styles.actions}>
      <Pressable style={styles.primaryButton} onPress={openTrailer}>
        <Text style={styles.primaryButtonText}>▶ {gta6Data.trailerLabel}</Text>
      </Pressable>

      <Pressable style={styles.secondaryButton} onPress={openOfficial}>
        <Text style={styles.secondaryButtonText}>View latest updates</Text>
      </Pressable>
    </View>

    <View style={styles.infoGrid}>
      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Release date</Text>
        <Text style={styles.infoValue}>19 Nov</Text>
        <Text style={styles.infoText}>Current launch date displayed.</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Setting</Text>
        <Text style={styles.infoValue}>Vice City</Text>
        <Text style={styles.infoText}>Neon heat, coastline, nightlife.</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Characters</Text>
        <Text style={styles.infoValue}>Jason & Lucia</Text>
        <Text style={styles.infoText}>Dual lead dynamic.</Text>
      </View>
    </View>

    <Text style={styles.disclaimer}>{gta6Data.disclaimer}</Text>
  </LinearGradient>
);
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 22,
    paddingTop: 70,
    paddingBottom: 40,
    },
  glowPink: {
    position: "absolute",
    top: 20,
    left: -80,
    width: 220,
    height: 220,
    borderRadius: 999,
    backgroundColor: "rgba(236,72,153,0.22)",
  },
  glowCyan: {
    position: "absolute",
    top: 210,
    right: -100,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: "rgba(34,211,238,0.16)",
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.06)",
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginBottom: 28,
  },
  badgeText: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 12,
  },
  kicker: {
    color: "rgba(244,114,182,0.78)",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 4,
    marginBottom: 14,
  },
  title: {
    color: "white",
    fontSize: 64,
    lineHeight: 62,
    fontFamily: "BebasNeue_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1,
},
  description: {
    marginTop: 22,
    color: "rgba(255,255,255,0.72)",
    fontSize: 16,
    lineHeight: 25,
  },
  countdownLabel: {
    marginTop: 36,
    marginBottom: 14,
    color: "rgba(255,255,255,0.45)",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 3,
  },
  actions: {
    marginTop: 30,
    gap: 12,
  },
  primaryButton: {
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: "black",
    fontWeight: "800",
    fontSize: 15,
  },
  secondaryButton: {
    minHeight: 54,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
  },
  infoGrid: {
    marginTop: 34,
    gap: 14,
  },
  infoCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.06)",
    padding: 20,
  },
  infoLabel: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 3,
  },
  infoValue: {
    marginTop: 10,
    color: "white",
    fontSize: 28,
    fontWeight: "900",
  },
  infoText: {
    marginTop: 6,
    color: "rgba(255,255,255,0.58)",
    fontSize: 14,
  },
  disclaimer: {
    marginTop: 30,
    color: "rgba(255,255,255,0.42)",
    fontSize: 12,
    lineHeight: 18,
  },
});