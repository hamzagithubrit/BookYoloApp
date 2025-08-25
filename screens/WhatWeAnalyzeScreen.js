// screens/WhatWeAnalyzeScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const WhatWeAnalyzeScreen = ({ navigation }) => {
  const analysisPoints = [
    "Listing accuracy vs reality",
    "Host reputation and response rate",
    "Review authenticity",
    "Price comparisons",
    "Location safety",
    "Amenities verification"
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What We Analyze</Text>
      
      {analysisPoints.map((point, index) => (
        <View key={index} style={styles.pointContainer}>
          <Text style={styles.pointText}>• {point}</Text>
        </View>
      ))}
      
      <TouchableOpacity 
        style={styles.featuresButton}
        onPress={() => navigation.navigate('Features')}
      >
        <Text style={styles.featuresButtonText}>See All Features</Text>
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
    marginBottom: 30,
    textAlign: 'center',
    color: '#0066FF',
  },
  pointContainer: {
    marginBottom: 10,
  },
  pointText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
  featuresButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 15,
  },
  featuresButtonText: {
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

export default WhatWeAnalyzeScreen;