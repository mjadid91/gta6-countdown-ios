import { ScrollView, StyleSheet, View } from "react-native";
import AlertsSection from "../src/components/AlertsSection";
import Hero from "../src/components/Hero";
import UpdatesSection from "../src/components/UpdatesSection";

export default function HomeScreen() {
  return (
    <View style={styles.screen}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Hero />
        <UpdatesSection />
        <AlertsSection />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#05010a",
  },
});