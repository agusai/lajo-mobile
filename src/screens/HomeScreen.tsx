import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet
} from 'react-native';

import MotorCard from '../components/MotorCard';
import { useCartStore } from '../store/cartStore';

const motors = [
  {
    id: '1',
    model: 'Avantiz',
    price: 80,
    stock: 5
  },
  {
    id: '2',
    model: 'Ego Gear',
    price: 60,
    stock: 1
  },
  {
    id: '3',
    model: 'Aveta Bellagio',
    price: 100,
    stock: 2
  }
];

export default function HomeScreen() {
  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Explore Premium Motors
      </Text>

      <FlatList
        data={motors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MotorCard
            model={item.model}
            price={item.price}
            stock={item.stock}
            onAdd={() =>
              addToCart({
                motorId: item.id,
                model: item.model,
                price: item.price,
                quantity: 1
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f3f4f6'
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#111827'
  }
});