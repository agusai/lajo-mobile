import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

interface Props {
  model: string;
  price: number;
  stock: number;
  onAdd: () => void;
}

export default function MotorCard({
  model,
  price,
  stock,
  onAdd
}: Props) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{model}</Text>
        <Text style={styles.price}>
          RM{price}/24j
        </Text>
        <Text style={styles.stock}>
          {stock} unit tersedia
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onAdd}
      >
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827'
  },
  price: {
    marginTop: 6,
    color: '#4b5563'
  },
  stock: {
    marginTop: 4,
    color: '#6b7280'
  },
  button: {
    backgroundColor: '#2563eb',
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700'
  }
});