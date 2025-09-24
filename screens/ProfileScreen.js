import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";
import { IconSymbol } from "@/components/ui/icon-symbol";

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <IconSymbol size={200} color="#41f385ff" name="dog.fill" style={styles.headerImage} />
      <Text></Text>
      <Text style={styles.title}>Profile Screen</Text>
      <Text style={styles.text}>Welcome back pup!</Text>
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
