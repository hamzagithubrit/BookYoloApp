// screens/FeaturesScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const FeaturesScreen = ({ navigation }) => {
  const features = [
    "Deep Inspection Technology",
    "Risk Assessment Labels",
    "Review Analysis",
    "Host Verification",
    "Price Comparison",
    "Location Safety Check"
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>BookYolo Features</Text>
      
      {features.map((feature, index) => (
        <View key={index} style={styles.featureItem}>
          <Text style={styles.featureText}>{feature}</Text>
        </View>
      ))}
      
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#0066FF',
  },
  featureItem: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    fontWeight: '500',
  },
  backButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default FeaturesScreen;