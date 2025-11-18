import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, FlatList, StyleSheet } from 'react-native';
import { searchFlights } from '../api/skyScrapper';
import FlightCard from '../components/FlightCard';

export default function SearchResultsScreen({ route, navigation }) {
  const { origin, destination, date } = route.params;
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await searchFlights({ origin, destination, departDate: date });
        if (res && res.results) setResults(res.results);
        else if (Array.isArray(res)) setResults(res);
        else if (res && res.data) setResults(res.data);
        else setResults([res]);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={{ marginTop: 8 }}>Searching flights...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Error: {error}</Text>
      </View>
    );

  if (!results || results.length === 0)
    return (
      <View style={styles.center}>
        <Text>No flights found.</Text>
      </View>
    );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={results}
        keyExtractor={(item, idx) => (item.id ? String(item.id) : String(idx))}
        renderItem={({ item }) => (
          <FlightCard
            item={item}
            onPress={() => navigation.navigate('Details', { item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
