// screens/ContactSocialScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

const ContactSocialScreen = ({ navigation }) => {
  const handleEmailPress = () => {
    Linking.openURL('mailto:support@bookyolo.com');
  };

  const handleWebsitePress = () => {
    Linking.openURL('https://bookyolo.com');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact & Social</Text>
      
      <TouchableOpacity style={styles.contactOption} onPress={handleEmailPress}>
        <Text style={styles.contactText}>Email Support</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.contactOption} onPress={handleWebsitePress}>
        <Text style={styles.contactText}>Visit Our Website</Text>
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
  contactOption: {
    padding: 18,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginBottom: 12,
  },
  contactText: {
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

export default ContactSocialScreen;