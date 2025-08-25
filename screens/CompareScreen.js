// screens/CompareScreen.js (Updated with proper functionality)
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';

const CompareScreen = ({ navigation, route }) => {
  const [selectedListings, setSelectedListings] = useState([]);
  
  // Sample data - in a real app, this would come from your history or API
  const sampleListings = [
    { id: "1", url: "https://airbnb.com/rooms/12345", result: "Safe Listing", date: "2025-08-20" },
    { id: "2", url: "https://airbnb.com/rooms/67890", result: "Potential Risk", date: "2025-08-21" },
    { id: "3", url: "https://airbnb.com/rooms/54321", result: "Safe Listing", date: "2025-08-22" },
  ];

  const toggleListingSelection = (listing) => {
    if (selectedListings.find(item => item.id === listing.id)) {
      setSelectedListings(selectedListings.filter(item => item.id !== listing.id));
    } else if (selectedListings.length < 2) {
      setSelectedListings([...selectedListings, listing]);
    } else {
      Alert.alert("Limit Reached", "You can only compare up to 2 listings at a time.");
    }
  };

  const renderListingItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        styles.listingItem,
        selectedListings.find(selected => selected.id === item.id) && styles.selectedListing
      ]}
      onPress={() => toggleListingSelection(item)}
    >
      <Text style={styles.listingUrl}>{item.url}</Text>
      <Text style={styles.listingResult}>Result: {item.result}</Text>
      <Text style={styles.listingDate}>Date: {item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compare Listings</Text>
      <Text style={styles.description}>
        Select up to 2 listings to compare side-by-side
      </Text>

      <FlatList
        data={sampleListings}
        renderItem={renderListingItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />

      {selectedListings.length > 0 && (
        <View style={styles.comparisonContainer}>
          <Text style={styles.comparisonTitle}>Comparison:</Text>
          {selectedListings.map((listing, index) => (
            <View key={index} style={styles.comparisonItem}>
              <Text style={styles.comparisonUrl}>{listing.url}</Text>
              <Text style={[
                styles.comparisonResult,
                listing.result === "Safe Listing" ? styles.safeResult : styles.riskResult
              ]}>
                {listing.result}
              </Text>
            </View>
          ))}
        </View>
      )}

      <TouchableOpacity 
        style={styles.actionButton}
onPress={() => navigation.navigate('MainTabs', { screen: 'History' })}
      >
        <Text style={styles.actionButtonText}>View Full History</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0066FF',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  list: {
    flex: 1,
    marginBottom: 20,
  },
  listingItem: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginBottom: 10,
  },
  selectedListing: {
    backgroundColor: "#e3f2fd",
    borderColor: "#0066FF",
    borderWidth: 2,
  },
  listingUrl: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  listingResult: {
    fontSize: 12,
    color: '#333',
    marginBottom: 3,
  },
  listingDate: {
    fontSize: 11,
    color: '#777',
  },
  comparisonContainer: {
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 15,
  },
  comparisonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  comparisonItem: {
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  comparisonUrl: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  comparisonResult: {
    fontSize: 12,
    fontWeight: '600',
  },
  safeResult: {
    color: 'green',
  },
  riskResult: {
    color: 'orange',
  },
  actionButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CompareScreen;