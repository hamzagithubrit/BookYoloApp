import React from "react";
import { View, Text, StyleSheet, ScrollView, Button } from "react-native";

export default function ScanResultScreen({ route, navigation }) {
  // Route params will bring the data from scan screen
  const { scanData } = route.params || { scanData: null };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Results</Text>

      <ScrollView style={styles.resultContainer}>
        {scanData ? (
          <>
            <Text style={styles.resultText}>Airbnb Link: {scanData.link}</Text>
            <Text style={styles.resultText}>Status: {scanData.status}</Text>
            <Text style={styles.resultText}>Analysis: {scanData.analysis}</Text>
          </>
        ) : (
          <Text style={styles.resultText}>No data available</Text>
        )}
      </ScrollView>

      <Button title="Back to Scan" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  resultContainer: {
    marginBottom: 20,
  },
  resultText: {
    fontSize: 16,
    marginBottom: 10,
  },
});
