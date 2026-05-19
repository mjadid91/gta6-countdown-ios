import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

type CountdownProps = {
  targetDate: string;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - new Date().getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function CountdownCard({ label, value }: { label: string; value: number }) {
  return (
    <LinearGradient
      colors={[
        "rgba(236,72,153,0.20)",
        "rgba(255,255,255,0.06)",
        "rgba(34,211,238,0.16)",
      ]}
      style={styles.card}
    >
      <Text style={styles.value}>{String(value).padStart(2, "0")}</Text>
      <Text style={styles.label}>{label}</Text>
    </LinearGradient>
  );
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(
    calculateTimeLeft(targetDate)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const items = useMemo(
    () => [
      { label: "Days", value: timeLeft.days },
      { label: "Hours", value: timeLeft.hours },
      { label: "Minutes", value: timeLeft.minutes },
      { label: "Seconds", value: timeLeft.seconds },
    ],
    [timeLeft]
  );

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <CountdownCard key={item.label} label={item.label} value={item.value} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  card: {
    width: "47%",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  value: {
    color: "white",
    fontSize: 54,
    fontFamily: "BebasNeue_400Regular",
    letterSpacing: 1,
},
  label: {
    marginTop: 8,
    color: "rgba(255,255,255,0.45)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 3,
  },
});