import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Image,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Typography } from '../theme/typography';
import { BrandLogo } from '../components/BrandLogo';

interface SplashScreenProps {
  navigation: any;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <Image
        source={require('../assets/splash_bg.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <SafeAreaView style={styles.overlay}>
        <BrandLogo
          containerStyle={styles.logoContainer}
          logoTextStyle={styles.logoText}
          subtitleStyle={styles.logoSubtitle}
        />

        <View style={styles.secondaryContainer}>
          <Text style={styles.secondaryText}>Your dance - your stage</Text>
          <Text style={styles.secondarySubtitle}>discover book move</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9F6',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
    opacity: 0.4,
  },
  overlay: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginTop: 80, // adjust slightly to push the center logo down a bit
  },
  logoText: {
    fontSize: 120,
    color: '#000000',
    letterSpacing: -1.6,
    fontFamily: Typography.fontFamily.logo,
    lineHeight: 144,
    textAlign: 'center',
  },
  logoSubtitle: {
    fontSize: 11,
    color: '#3A3A3C',
    letterSpacing: 3,
    marginTop: 8,
    fontFamily: Typography.fontFamily.semiBold,
  },
  secondaryContainer: {
    justifyContent: 'flex-end',
    marginBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  secondaryText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#000000',
    letterSpacing: 2,
    marginTop: 16,
    textTransform: 'uppercase',
    fontFamily: Typography.fontFamily.medium,
  },
  secondarySubtitle: {
    textAlign: 'center',
    fontSize: 12,
    color: '#3A3A3C',
    letterSpacing: 2,
    marginTop: 16,
    textTransform: 'uppercase',
    fontFamily: Typography.fontFamily.medium,
  },
});
