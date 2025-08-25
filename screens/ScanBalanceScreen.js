// screens/ScanBalanceScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ScanBalanceScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Scan Balance</Text>
      
      <View style={styles.balanceContainer}>
        <Text style={styles.scanCount}>85</Text>
        <Text style={styles.scanLabel}>Scans Remaining</Text>
        <Text style={styles.scanLimit}>out of 100 this month</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.upgradeButton}
        onPress={() => navigation.navigate('Upgrade')}
      >
        <Text style={styles.upgradeButtonText}>Upgrade for Unlimited Scans</Text>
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
  balanceContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  scanCount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#0066FF',
    marginBottom: 5,
  },
  scanLabel: {
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
  },
  scanLimit: {
    fontSize: 14,
    color: '#666',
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

export default ScanBalanceScreen;