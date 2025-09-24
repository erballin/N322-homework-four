import { StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts } from "@/constants/theme";
import { useLocalSearchParams } from "expo-router";

export default function TabTwoScreen() {
  const { resourceName } = useLocalSearchParams();
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#b327c3ff", dark: "#381944ff" }}
      headerImage={
        <IconSymbol
          size={200}
          color="#f341d2ff"
          name="pencil.and.scribble"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Details
        </ThemedText>
      </ThemedView>
      <ThemedText>Data passed in: {resourceName}</ThemedText>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -30,
    left: -5,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
