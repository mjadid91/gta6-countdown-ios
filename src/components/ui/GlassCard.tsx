import { BlurView } from "expo-blur";
import { StyleSheet, View } from "react-native";

export default function GlassCard({ children }: any) {
  return (
    <BlurView intensity={40} tint="dark" style={styles.card}>
      <View style={styles.inner}>{children}</View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  inner: {
    padding: 20,
  },
});