import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [region, setRegion] = useState({
    latitude: -0.1807,
    longitude: -78.4678,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Error', 'Permiso de ubicación denegado');
      return;
    }
    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc);
    setRegion({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Ubicación de la Tienda</Text>
      <MapView style={styles.map} region={region}>
        {location && <Marker coordinate={location.coords} title="Mi Tienda" />}
      </MapView>
      <TouchableOpacity style={styles.button} onPress={getLocation}>
        <Ionicons name="locate" size={24} color="white" />
        <Text style={styles.buttonText}>Obtener Ubicación</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 20,
    color: '#00A86B',
    backgroundColor: 'white',
  },
  map: { flex: 1 },
  button: {
    backgroundColor: '#00A86B',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    margin: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});