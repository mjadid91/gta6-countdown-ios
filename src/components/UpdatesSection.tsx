import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import {
    getPublishedUpdates,
    type SiteUpdate,
} from "../services/updatesService";

export default function UpdatesSection() {
  const [updates, setUpdates] = useState<SiteUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUpdates() {
      const data = await getPublishedUpdates(5);
      setUpdates(data);
      setLoading(false);
    }

    loadUpdates();
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.kicker}>Official & project updates</Text>
      <Text style={styles.title}>Latest updates</Text>

      <Text style={styles.description}>
        Follow key GTA VI information, trailer references, and app updates.
      </Text>

      <View style={styles.list}>
        {loading ? (
          <Text style={styles.empty}>Loading updates...</Text>
        ) : updates.length === 0 ? (
          <Text style={styles.empty}>No updates available yet.</Text>
        ) : (
          updates.map((update) => (
            <Pressable
              key={update.id}
              style={styles.card}
              onPress={() => {
                if (update.href) Linking.openURL(update.href);
              }}
            >
              <View style={styles.tag}>
                <Text style={styles.tagText}>{update.tag}</Text>
              </View>

              <Text style={styles.cardTitle}>{update.title}</Text>
              <Text style={styles.cardText}>{update.excerpt}</Text>

              {update.href ? (
                <Text style={styles.link}>Open source →</Text>
              ) : null}
            </Pressable>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 50,
    backgroundColor: "#05010a",
  },
  kicker: {
    color: "rgba(244,114,182,0.78)",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 3,
    marginBottom: 10,
  },
  title: {
    color: "white",
    fontSize: 44,
    lineHeight: 44,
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
  list: {
    marginTop: 22,
    gap: 14,
  },
  empty: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 14,
  },
  card: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.055)",
    padding: 18,
  },
  tag: {
    alignSelf: "flex-start",
    borderRadius: 999,
    backgroundColor: "rgba(236,72,153,0.18)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 12,
  },
  tagText: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  cardTitle: {
    color: "white",
    fontSize: 19,
    fontWeight: "800",
    lineHeight: 24,
  },
  cardText: {
    marginTop: 8,
    color: "rgba(255,255,255,0.62)",
    fontSize: 14,
    lineHeight: 21,
  },
  link: {
    marginTop: 14,
    color: "rgba(34,211,238,0.9)",
    fontSize: 13,
    fontWeight: "700",
  },
});