import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";

export default function AnimatedBackground() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={["rgba(236,72,153,0.24)", "transparent"]}
        style={[styles.glow, styles.pinkGlow]}
      />

      <LinearGradient
        colors={["rgba(34,211,238,0.18)", "transparent"]}
        style={[styles.glow, styles.cyanGlow]}
      />

      <LinearGradient
        colors={["rgba(251,146,60,0.14)", "transparent"]}
        style={[styles.glow, styles.orangeGlow]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 999,
  },
  pinkGlow: {
    top: -80,
    left: -120,
  },
  cyanGlow: {
    top: 220,
    right: -140,
  },
  orangeGlow: {
    bottom: 40,
    left: 40,
  },
});