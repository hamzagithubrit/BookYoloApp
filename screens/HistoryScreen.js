// screens/HistoryScreen.js (Updated with navigation to CompareScreen)
import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";

export default function HistoryScreen({ navigation }) {
  // Dummy scan history data
  const [history, setHistory] = useState([
    { id: "1", url: "https://airbnb.com/rooms/12345", result: "Safe Listing", date: "2025-08-20" },
    { id: "2", url: "https://airbnb.com/rooms/67890", result: "Potential Risk", date: "2025-08-21" },
    { id: "3", url: "https://airbnb.com/rooms/54321", result: "Safe Listing", date: "2025-08-22" },
  ]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.url}>{item.url}</Text>
      <Text style={styles.result}>Result: {item.result}</Text>
      <Text style={styles.date}>Date: {item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan History</Text>
      
      <TouchableOpacity 
        style={styles.compareButton}
        onPress={() => navigation.navigate('Compare')}
      >
        <Text style={styles.compareButtonText}>Compare Listings</Text>
      </TouchableOpacity>
      
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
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
    marginBottom: 20,
    color: "#0066FF",
    textAlign: "center",
  },
  compareButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  compareButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },
  url: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  result: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
  },
  date: {
    fontSize: 12,
    color: "#777",
  },
});