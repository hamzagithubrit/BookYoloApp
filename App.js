// App.js (Corrected with all screens)
import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { supabase } from './lib/supabase';

import SplashScreen from "./screens/SplashScreen";
import LoginScreen from "./screens/LoginScreen";
import SignUpScreen from "./screens/SignUpScreen";
import EmailVerificationScreen from "./screens/EmailVerificationScreen";
import MainTabs from "./screens/MainTabs";
import ScanResultScreen from "./screens/ScanResultScreen";
import CompareScreen from "./screens/CompareScreen";
import ContactSocialScreen from "./screens/ContactSocialScreen";
import FeaturesScreen from "./screens/FeaturesScreen";
import FreeVsPremiumScreen from "./screens/FreeVsPremiumScreen";
import GrowingFastScreen from "./screens/GrowingFastScreen";
import HowItWorksScreen from "./screens/HowItWorksScreen";
import PrivacyTermsScreen from "./screens/PrivacyTermsScreen";
import RecognizedByScreen from "./screens/RecognizedByScreen";
import ReferralScreen from "./screens/ReferralScreen";
import ScanBalanceScreen from "./screens/ScanBalanceScreen";
import SeeItInActionScreen from "./screens/SeeItInActionScreen";
import SettingsScreen from "./screens/SettingsScreen";
import UpgradeScreen from "./screens/UpgradeScreen";
import WhatWeAnalyzeScreen from "./screens/WhatWeAnalyzeScreen";
import WhoBookYoloHelpsScreen from "./screens/WhoBookYoloHelpsScreen";
import WhyBookYoloExistsScreen from "./screens/WhyBookYoloExistsScreen";

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
      } catch (error) {
        console.error('Auth check error:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} options={{ gestureEnabled: false }} />
            <Stack.Screen name="ScanResult" component={ScanResultScreen} />
            <Stack.Screen name="Compare" component={CompareScreen} />
            <Stack.Screen name="ContactSocial" component={ContactSocialScreen} />
            <Stack.Screen name="Features" component={FeaturesScreen} />
            <Stack.Screen name="FreeVsPremium" component={FreeVsPremiumScreen} />
            <Stack.Screen name="GrowingFast" component={GrowingFastScreen} />
            <Stack.Screen name="HowItWorks" component={HowItWorksScreen} />
            <Stack.Screen name="PrivacyTerms" component={PrivacyTermsScreen} />
            <Stack.Screen name="RecognizedBy" component={RecognizedByScreen} />
            <Stack.Screen name="Referral" component={ReferralScreen} />
            <Stack.Screen name="ScanBalance" component={ScanBalanceScreen} />
            <Stack.Screen name="SeeItInAction" component={SeeItInActionScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="Upgrade" component={UpgradeScreen} />
            <Stack.Screen name="WhatWeAnalyze" component={WhatWeAnalyzeScreen} />
            <Stack.Screen name="WhoBookYoloHelps" component={WhoBookYoloHelpsScreen} />
            <Stack.Screen name="WhyBookYoloExists" component={WhyBookYoloExistsScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="EmailVerification" component={EmailVerificationScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}