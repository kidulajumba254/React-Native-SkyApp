import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function FlightCard({ item, onPress }) {
  const title =
    item.airline ||
    item.carrier ||
    (item.marketingAirline && item.marketingAirline.name) ||
    'Flight';

  const from =
    item.from ||
    item.origin ||
    (item.departure && (item.departure.iata || item.departure.airport)) ||
    '---';

  const to =
    item.to ||
    item.destination ||
    (item.arrival && (item.arrival.iata || item.arrival.airport)) ||
    '---';

  const price =
    item.price?.amount ||
    item.price?.total ||
    item.total ||
    (item.fare && item.fare.total) ||
    'N/A';

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.sub}>
          {from} → {to}
        </Text>
      </View>
      <Text style={styles.price}>{price !== 'N/A' ? `$${price}` : 'N/A'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  title: { fontWeight: '700', fontSize: 16, color: '#333' },
  sub: { color: '#666', marginTop: 4, fontSize: 14 },
  price: { fontWeight: '700', fontSize: 16, color: '#007aff' },
});
