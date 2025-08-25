// screens/ReferralScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ReferralScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Refer & Earn</Text>
      
      <Text style={styles.description}>
        Share your referral code with friends and earn free scans when they sign up!
      </Text>
      
      <View style={styles.referralCodeContainer}>
        <Text style={styles.referralCode}>BOOKYOLO25</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.contactButton}
        onPress={() => navigation.navigate('ContactSocial')}
      >
        <Text style={styles.contactButtonText}>Share via Social Media</Text>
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
    marginBottom: 15,
    textAlign: 'center',
    color: '#0066FF',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
    lineHeight: 24,
  },
  referralCodeContainer: {
    padding: 20,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    marginBottom: 30,
  },
  referralCode: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0066FF',
  },
  contactButton: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
  },
  contactButtonText: {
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

export default ReferralScreen;