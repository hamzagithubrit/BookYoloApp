// screens/WhoBookYoloHelpsScreen.js (Updated with navigation)
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const WhoBookYoloHelpsScreen = ({ navigation }) => {
  const userTypes = [
    "Families traveling with children",
    "Solo travelers",
    "Business professionals",
    "Remote workers",
    "Group travelers",
    "First-time Airbnb users"
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Who BookYolo Helps</Text>
      
      {userTypes.map((type, index) => (
        <View key={index} style={styles.typeContainer}>
          <Text style={styles.typeText}>✓ {type}</Text>
        </View>
      ))}
      
      <TouchableOpacity 
        style={styles.featuresButton}
        onPress={() => navigation.navigate('Features')}
      >
        <Text style={styles.featuresButtonText}>See How We Help</Text>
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
  typeContainer: {
    marginBottom: 12,
  },
  typeText: {
    fontSize: 16,
    color: '#333',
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

export default WhoBookYoloHelpsScreen;