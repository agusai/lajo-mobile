import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>LAJO</Text>
      <Text style={styles.subtitle}>
        Premium Motor Rental Delivery
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff'
  },
  logo: {
    fontSize: 48,
    fontWeight: '700',
    letterSpacing: 8,
    color: '#111827'
  },
  subtitle: {
    marginTop: 10,
    color: '#6B7280',
    fontSize: 16
  }
});