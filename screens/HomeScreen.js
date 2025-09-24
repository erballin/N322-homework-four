import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import React from "react";
import { Button } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.text}>Home Screen</Text>
      <Button onPress={() => navigation.navigate("Details", { from: "Home" })}>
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
