import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";
import { useRouter } from "expo-router";
import { Button, StyleSheet } from "react-native";

export default function TabTwoScreen() {
  const router = useRouter();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#1f1047ff" }}
      headerImage={
        <IconSymbol size={200} color="#dcc658ff" name="moon.stars" style={styles.headerImage} />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Resources ★
        </ThemedText>
      </ThemedView>
      <ThemedText>I have resources here :3</ThemedText>

      <Button
        title="Go to Details"
        onPress={() => router.push("/details?resourceName=CoolResource")}
      />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: 0,
    left: -10,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
