// screens/FreeVsPremiumScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const FreeVsPremiumScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Free vs Premium</Text>
      
      <View style={styles.comparisonContainer}>
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Free</Text>
          <Text style={styles.feature}>✓ 100 scans/month</Text>
          <Text style={styles.feature}>✓ Basic analysis</Text>
          <Text style={styles.feature}>✗ Advanced insights</Text>
        </View>
        
        <View style={styles.column}>
          <Text style={styles.columnTitle}>Premium</Text>
          <Text style={styles.feature}>✓ Unlimited scans</Text>
          <Text style={styles.feature}>✓ Deep analysis</Text>
          <Text style={styles.feature}>✓ Priority support</Text>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.upgradeButton}
        onPress={() => navigation.navigate('Upgrade')}
      >
        <Text style={styles.upgradeButtonText}>Upgrade Now</Text>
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
  comparisonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  column: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginHorizontal: 5,
  },
  columnTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },
  feature: {
    fontSize: 14,
    marginBottom: 10,
    color: '#555',
  },
  upgradeButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  upgradeButtonText: {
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

export default FreeVsPremiumScreen;