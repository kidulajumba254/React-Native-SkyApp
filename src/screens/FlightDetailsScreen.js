import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { getFlightDetails } from '../api/skyScrapper';

export default function FlightDetailsScreen({ route, navigation }) {
  const { sessionId, legs } = route.params;
  const [flightDetails, setFlightDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        console.log('📡 Fetching flight details for:', { sessionId, legs });
        const data = await getFlightDetails({ sessionId, legs });
        setFlightDetails(data?.data || data);
      } catch (err) {
        console.error('❌ Error loading flight details:', err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [sessionId, legs]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text>Loading flight details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>Error: {error}</Text>
      </View>
    );
  }

  if (!flightDetails) {
    return (
      <View style={styles.center}>
        <Text>No flight details available.</Text>
      </View>
    );
  }

  const detail = flightDetails;
  const legInfo = detail.legs?.[0] || {};
  const segments = legInfo?.segments || [];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Gradient Header */}
      <LinearGradient
        colors={['#007AFF', '#00C6FB']}
        style={styles.headerContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerText}>Flight Details</Text>
        <MaterialCommunityIcons name="airplane-takeoff" size={26} color="#fff" />
      </LinearGradient>

      <View style={styles.card}>
        <View style={styles.routeContainer}>
          <Text style={styles.routeText}>
            {legInfo.origin?.displayCode || '---'} 
          </Text>
          <Ionicons name="airplane" size={22} color="#007AFF" />
          <Text style={styles.routeText}>
            {legInfo.destination?.displayCode || '---'}
          </Text>
        </View>

        <Text style={styles.airline}>{legInfo.airline || 'Unknown Airline'}</Text>

        <View style={styles.row}>
          <Ionicons name="time-outline" size={18} color="#007AFF" />
          <Text style={styles.detailText}>
            Duration: {legInfo.duration || 'N/A'}
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={18} color="#007AFF" />
          <Text style={styles.detailText}>
            Departure: {legInfo.departureTime || 'N/A'}
          </Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="calendar-outline" size={18} color="#007AFF" />
          <Text style={styles.detailText}>
            Arrival: {legInfo.arrivalTime || 'N/A'}
          </Text>
        </View>

        <View style={styles.priceTag}>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>${detail.price?.amount || 'N/A'}</Text>
        </View>
      </View>

      <Text style={styles.segmentHeader}>🧩 Flight Segments</Text>

      {segments.length > 0 ? (
        segments.map((seg, index) => (
          <View key={index} style={styles.segmentCard}>
            <View style={styles.row}>
              <Ionicons name="airplane" size={20} color="#007AFF" />
              <Text style={styles.segmentRoute}>
                {seg.origin?.displayCode || '---'} →{' '}
                {seg.destination?.displayCode || '---'}
              </Text>
            </View>
            <Text style={styles.segmentInfo}>
              {seg.departureTime} - {seg.arrivalTime}
            </Text>
            <Text style={styles.segmentSmall}>
              {seg.airline || 'N/A'} ({seg.flightNumber || '---'})
            </Text>
          </View>
        ))
      ) : (
        <Text style={styles.segmentSmall}>No segment details available.</Text>
      )}

      <TouchableOpacity style={styles.backButtonBottom} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back-circle" size={24} color="#fff" />
        <Text style={styles.backText}>Back to Results</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  headerContainer: {
    paddingTop: 60,
    paddingBottom: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '700',
  },
  backButton: { padding: 8 },
  card: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 15,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  routeContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  routeText: { fontSize: 20, fontWeight: '700', color: '#007AFF', marginHorizontal: 4 },
  airline: { textAlign: 'center', color: '#555', fontSize: 16, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 4 },
  detailText: { marginLeft: 8, fontSize: 15, color: '#333' },
  priceTag: {
    backgroundColor: '#007AFF20',
    borderRadius: 10,
    padding: 10,
    marginTop: 15,
    alignItems: 'center',
  },
  priceLabel: { color: '#007AFF', fontWeight: '600', fontSize: 15 },
  priceValue: { fontSize: 20, color: '#007AFF', fontWeight: '700' },
  segmentHeader: {
    fontSize: 18,
    fontWeight: '700',
    marginHorizontal: 16,
    marginTop: 10,
    color: '#111',
  },
  segmentCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 14,
    borderRadius: 12,
    borderColor: '#E5E7EB',
    borderWidth: 1,
  },
  segmentRoute: { fontSize: 15, fontWeight: '600', marginLeft: 5 },
  segmentInfo: { fontSize: 13, color: '#333', marginTop: 3 },
  segmentSmall: { fontSize: 13, color: '#666', marginLeft: 6 },
  backButtonBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 30,
    justifyContent: 'center',
    margin: 20,
  },
  backText: { color: '#fff', marginLeft: 6, fontWeight: '600' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
