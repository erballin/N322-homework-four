import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export default function ResourcesScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resources</Text>
      <Text style={styles.text}>Resources Screen</Text>
      {/* Navigate to Details */}
      <Button
        onPress={() =>
          navigation.navigate("Details", { from: "Resources", data: "Such a good dog." })
        }>
        Go to Details
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: "10px",
  },
  text: {
    fontSize: 16,
    textAlign: "center",
  },
});
