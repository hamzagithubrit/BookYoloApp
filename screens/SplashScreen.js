// screens/SplashScreen.js
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withSequence,
  withTiming,
  Easing 
} from 'react-native-reanimated';

const SplashScreen = ({ navigation }) => {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const buttonOpacity = useSharedValue(0);

  // Animation config
  useEffect(() => {
    // Create pulsing animation for the logo
    scale.value = withRepeat(
      withSequence(
        withTiming(1.05, { duration: 1000, easing: Easing.ease }),
        withTiming(1, { duration: 1000, easing: Easing.ease })
      ),
      -1, // infinite repeats
      true
    );

    // Create animation for loading dots
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.3, { duration: 600, easing: Easing.ease }),
        withTiming(1, { duration: 600, easing: Easing.ease })
      ),
      -1,
      true
    );

    // Fade in buttons after a short delay
    setTimeout(() => {
      buttonOpacity.value = withTiming(1, { duration: 800, easing: Easing.ease });
    }, 1500);
  }, []);

  const animatedLogoStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const animatedDotsStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const animatedButtonStyle = useAnimatedStyle(() => {
    return {
      opacity: buttonOpacity.value,
    };
  });

  const handleLogin = () => {
    // Navigate to login screen
    navigation.navigate('Login');
  };

  const handleSignUp = () => {
    // Navigate to sign up screen
    navigation.navigate('SignUp');
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      <Animated.View style={[styles.logoContainer, animatedLogoStyle]}>
        {/* BookYolo Logo */}
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>BookYolo</Text>
        </View>
        
        {/* Version Number */}
        <Text style={styles.versionText}>Version 17.7.9.9b</Text>
      </Animated.View>

      {/* Buttons Container */}
      <Animated.View style={[styles.buttonContainer, animatedButtonStyle]}>
        <TouchableOpacity 
          style={[styles.button, styles.loginButton]} 
          onPress={handleLogin}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.signupButton]} 
          onPress={handleSignUp}
          activeOpacity={0.7}
        >
          <Text style={[styles.buttonText, styles.signupButtonText]}>Sign Up</Text>
        </TouchableOpacity>
      </Animated.View>
      
      {/* Loading Animation */}
      <View style={styles.loadingContainer}>
        <Animated.View style={[styles.loadingDot, animatedDotsStyle]} />
        <Animated.View style={[styles.loadingDot, animatedDotsStyle, { animationDelay: '200ms' }]} />
        <Animated.View style={[styles.loadingDot, animatedDotsStyle, { animationDelay: '400ms' }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#0066FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  logoText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  versionText: {
    fontSize: 16,
    color: '#666666',
    marginTop: 10,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 40,
  },
  button: {
    width: '80%',
    paddingVertical: 15,
    borderRadius: 30,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  loginButton: {
    backgroundColor: '#0066FF',
  },
  signupButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#0066FF',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  signupButtonText: {
    color: '#0066FF',
  },
  loadingContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 40,
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0066FF',
    marginHorizontal: 4,
  },
});

export default SplashScreen;