import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";

export default function DetailsScreen({ route }) {
  const navigation = useNavigation();
  const { from, data } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={{ paddingBottom: 19 }}>From: {from ? `${from}` : ""}</Text>
      <Text>Data: {data ? `${data}` : ""}</Text>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: "15px",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
  },
});
