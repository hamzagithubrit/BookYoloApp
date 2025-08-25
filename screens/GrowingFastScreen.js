// screens/GrowingFastScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const GrowingFastScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>We're Growing Fast!</Text>
      
      <View style={styles.statContainer}>
        <Text style={styles.statNumber}>50,000+</Text>
        <Text style={styles.statLabel}>Users</Text>
      </View>
      
      <View style={styles.statContainer}>
        <Text style={styles.statNumber}>250,000+</Text>
        <Text style={styles.statLabel}>Scans Completed</Text>
      </View>
      
      <View style={styles.statContainer}>
        <Text style={styles.statNumber}>98%</Text>
        <Text style={styles.statLabel}>Accuracy Rate</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.featuresButton}
        onPress={() => navigation.navigate('Features')}
      >
        <Text style={styles.featuresButtonText}>See Our Features</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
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
  statContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0066FF',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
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

export default GrowingFastScreen;