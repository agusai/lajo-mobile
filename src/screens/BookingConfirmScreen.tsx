import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

import QRCode from 'react-native-qrcode-svg';

export default function BookingConfirmScreen({
  route
}: any) {
  const booking = route.params.booking;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Booking Confirmed
      </Text>

      <QRCode
        value={booking.booking_ref}
        size={220}
      />

      <Text style={styles.reference}>
        {booking.booking_ref}
      </Text>

      <Text style={styles.description}>
        Sila tunjuk QR ini semasa pickup.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 24
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 30
  },
  reference: {
    marginTop: 24,
    fontSize: 24,
    fontWeight: '700'
  },
  description: {
    marginTop: 16,
    color: '#6B7280',
    textAlign: 'center'
  }
});