import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { Typography } from '../theme/typography';

interface BrandLogoProps {
  containerStyle?: StyleProp<ViewStyle>;
  logoTextStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  containerStyle,
  logoTextStyle,
  subtitleStyle,
}) => {
  return (
    <View style={[styles.logoContainer, containerStyle]}>
      <Text style={[styles.logoText, logoTextStyle]}>Pliē</Text>
      <Text style={[styles.logoSubtitle, subtitleStyle]}>ELEVATE THE MOVEMENT</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 56,
    color: '#000000',
    letterSpacing: -1,
    fontFamily: Typography.fontFamily.logo,
    textAlign: 'center',
  },
  logoSubtitle: {
    fontSize: 11,
    color: '#3A3A3C',
    letterSpacing: 3,
    marginTop: 8,
    fontFamily: Typography.fontFamily.semiBold,
    textTransform: 'uppercase',
  },
});
