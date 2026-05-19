import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList
} from 'react-native';

import { useCartStore } from '../store/cartStore';
import { api } from '../api/client';

export default function CheckoutScreen({ navigation }: any) {
  const { items, delivery, deliveryAddress } = useCartStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const submitBooking = async () => {
    if (!name || !phone) {
      Alert.alert('Please fill in your name and phone number.');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/bookings', {
        guest_name: name,
        guest_whatsapp: phone,
        total_amount: total,
        deposit: items.length * 50,
        delivery_fee: delivery ? 10 : 0,
        delivery_address: deliveryAddress,
        pickup_method: delivery ? 'delivery' : 'self',
        payment_method: 'cash',
        items: items.map((item) => ({
          motor_id: item.motorId,
          quantity: item.quantity,
          price: item.price
        }))
      });

      navigation.navigate('BookingConfirm', {
        booking: response.data
      });
    } catch (error) {
      Alert.alert('Booking failed', 'Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Checkout</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.motorId}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemModel}>{item.model}</Text>
            <Text style={styles.itemPrice}>RM {item.price}</Text>
            <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
          </View>
        )}
      />

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Subtotal: RM {total}</Text>
        <Text style={styles.summaryText}>
          Deposit: RM {items.length * 50}
        </Text>
        <Text style={styles.summaryText}>
          Delivery fee: RM {delivery ? 10 : 0}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={submitBooking}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Submitting...' : 'Submit Booking'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc'
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#111827'
  },
  itemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3
  },
  itemModel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827'
  },
  itemPrice: {
    color: '#374151',
    marginTop: 4
  },
  itemQuantity: {
    color: '#6b7280',
    marginTop: 2
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb'
  },
  summary: {
    marginBottom: 24
  },
  summaryText: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 4
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center'
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700'
  }
});