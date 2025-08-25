// screens/AccountScreen.js (Updated with navigation to all informational screens)
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from "react-native";
import { supabase } from '../lib/supabase';

export default function AccountScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      // Get current session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Session error:', sessionError);
        Alert.alert('Error', 'Failed to get user session');
        return;
      }

      if (session?.user) {
        setUser(session.user);

        // Fetch user profile from database
        const { data: profileData, error: profileError } = await supabase
          .from('users')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (profileError) {
          console.log('Profile fetch error (user might not exist in public.users yet):', profileError);
          // Create a basic profile from auth data
          setUserProfile({
            plan: 'free',
            scan_count: 0,
            scan_limit: 100,
            created_at: session.user.created_at
          });
        } else {
          setUserProfile(profileData);
        }
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      Alert.alert('Error', 'Failed to load user data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        Alert.alert('Logout Error', error.message);
        return;
      }
      
      // No need to navigate manually - App.js will handle it
    } catch (error) {
      Alert.alert('Logout Error', error.message);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066FF" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Please log in to view your account</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileContainer}>
        <Image 
          source={{ 
            uri: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.email || 'User')}&background=0066FF&color=fff&size=100` 
          }} 
          style={styles.avatar} 
        />
        <Text style={styles.name}>{user.email?.split('@')[0] || 'User'}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Member Since:</Text>
          <Text style={styles.infoValue}>{formatDate(userProfile?.created_at || user.created_at)}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Plan:</Text>
          <Text style={[styles.infoValue, styles.planText]}>
            {userProfile?.plan ? userProfile.plan.toUpperCase() : 'FREE'}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Scans Used:</Text>
          <Text style={styles.infoValue}>
            {userProfile?.scan_count || 0}/{userProfile?.scan_limit || 100}
          </Text>
        </View>
      </View>

      <View style={styles.optionsContainer}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('Settings')}
        >
          <Text style={styles.optionText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('Upgrade')}
        >
          <Text style={styles.optionText}>Upgrade Plan</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('ScanBalance')}
        >
          <Text style={styles.optionText}>Scan Balance</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Information</Text>
        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('Features')}
        >
          <Text style={styles.optionText}>Features</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('HowItWorks')}
        >
          <Text style={styles.optionText}>How It Works</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('WhatWeAnalyze')}
        >
          <Text style={styles.optionText}>What We Analyze</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('FreeVsPremium')}
        >
          <Text style={styles.optionText}>Free vs Premium</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Company</Text>
        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('WhyBookYoloExists')}
        >
          <Text style={styles.optionText}>Why BookYolo Exists</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('WhoBookYoloHelps')}
        >
          <Text style={styles.optionText}>Who We Help</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('GrowingFast')}
        >
          <Text style={styles.optionText}>Our Growth</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('RecognizedBy')}
        >
          <Text style={styles.optionText}>Recognized By</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('SeeItInAction')}
        >
          <Text style={styles.optionText}>See It In Action</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('ContactSocial')}
        >
          <Text style={styles.optionText}>Contact & Social</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('Referral')}
        >
          <Text style={styles.optionText}>Referral Program</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.optionButton}
          onPress={() => navigation.navigate('PrivacyTerms')}
        >
          <Text style={styles.optionText}>Privacy & Terms</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.optionButton, styles.logoutButton]}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  profileContainer: {
    alignItems: "center",
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
    color: '#333',
    textAlign: 'center',
  },
  email: {
    fontSize: 16,
    color: "#666",
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#f8f9fa',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  infoLabel: {
    fontSize: 16,
    color: '#555',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
  },
  planText: {
    color: '#0066FF',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  optionsContainer: {
    width: "100%",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#0066FF',
    paddingLeft: 10,
  },
  optionButton: {
    padding: 18,
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    fontWeight: '500',
  },
  logoutButton: {
   backgroundColor: "#0066FF",
    marginTop: 10,
  },
  logoutText: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    fontWeight: '600',
  },
});