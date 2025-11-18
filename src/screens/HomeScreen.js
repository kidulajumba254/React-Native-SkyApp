import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AuthContext } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  const [origin, setOrigin] = useState('NBO');
  const [destination, setDestination] = useState('LHR');
  const [date, setDate] = useState('2025-11-10');
  const { signOut, user } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#007AFF', '#00C6FB']} style={styles.header}>
        <Text style={styles.title}>Welcome, {user?.email?.split('@')[0]}</Text>
        <Text style={styles.subtitle}>Search for your next flight ✈️</Text>
      </LinearGradient>

      {/* Form Inputs */}
      <View style={styles.form}>
        <Text style={styles.label}>Origin (IATA)</Text>
        <TextInput
          style={styles.input}
          value={origin}
          onChangeText={setOrigin}
          autoCapitalize="characters"
        />

        <Text style={styles.label}>Destination (IATA)</Text>
        <TextInput
          style={styles.input}
          value={destination}
          onChangeText={setDestination}
          autoCapitalize="characters"
        />

        <Text style={styles.label}>Departure date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() =>
            navigation.navigate('FlightResults', {
              origin,
              destination,
              departDate: date,
            })
          }
        >
          <Text style={styles.buttonText}>Search Flights</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    paddingTop: 80,
    paddingBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 6,
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginTop: 14,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    borderColor: '#E5E7EB',
    borderWidth: 1,
    marginTop: 6,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  signOutButton: {
    alignItems: 'center',
    marginTop: 20,
  },
  signOutText: {
    color: '#cc0000',
    fontWeight: '600',
  },
});
