import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity
} from 'react-native';

import { useCartStore } from '../store/cartStore';

export default function CartScreen({ navigation }: any) {
  const {
    items,
    delivery,
    deliveryAddress,
    setDelivery,
    setDeliveryAddress
  } = useCartStore();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const deposit = items.length * 50;
  const deliveryFee = delivery ? 10 : 0;
  const total = subtotal + deposit + deliveryFee;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {items.length === 0 ? (
        <Text style={styles.emptyText}>
          Your cart is empty.
        </Text>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.motorId}
          renderItem={({ item }) => (
            <View style={styles.itemCard}>
              <View>
                <Text style={styles.model}>{item.model}</Text>
                <Text style={styles.price}>RM {item.price}</Text>
                <Text style={styles.quantity}>Qty: {item.quantity}</Text>
              </View>
            </View>
          )}
        />
      )}

      <View style={styles.deliveryRow}>
        <Text style={styles.deliveryText}>Delivery</Text>
        <Switch value={delivery} onValueChange={setDelivery} />
      </View>

      {delivery && (
        <TextInput
          style={styles.input}
          placeholder="Masukkan alamat penghantaran"
          value={deliveryAddress}
          onChangeText={setDeliveryAddress}
        />
      )}

      <View style={styles.summary}>
        <Text style={styles.summaryText}>Subtotal: RM {subtotal}</Text>
        <Text style={styles.summaryText}>Deposit: RM {deposit}</Text>
        {delivery && (
          <Text style={styles.summaryText}>Delivery: RM {deliveryFee}</Text>
        )}
        <Text style={styles.totalText}>Total: RM {total}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Checkout')}
      >
        <Text style={styles.buttonText}>Checkout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f7f7fb'
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
    color: '#111827'
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24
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
  model: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    color: '#111827'
  },
  price: {
    color: '#374151'
  },
  quantity: {
    color: '#6b7280',
    marginTop: 4
  },
  deliveryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 18
  },
  deliveryText: {
    fontSize: 16,
    color: '#111827'
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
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
  totalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827'
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center'
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16
  }
});