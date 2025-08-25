// screens/HowItWorksScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const HowItWorksScreen = ({ navigation }) => {
  const steps = [
    "1. Paste Airbnb listing URL",
    "2. Our AI analyzes the listing",
    "3. Get detailed risk assessment",
    "4. Book with confidence!"
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How BookYolo Works</Text>
      
      {steps.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <Text style={styles.stepText}>{step}</Text>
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
  stepContainer: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginBottom: 12,
  },
  stepText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    fontWeight: '500',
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

export default HowItWorksScreen;