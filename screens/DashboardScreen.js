import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { auth } from '../services/firebase';

export default function DashboardScreen({ navigation }) {
  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigation.replace('Login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Ionicons name="storefront" size={100} color="#00A86B" />
      <Text style={styles.title}>¡Bienvenido a StockFácil!</Text>
      <Text style={styles.subtitle}>{auth.currentUser?.email}</Text>
      
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 50 },
  logoutButton: { backgroundColor: '#ff4444', paddingHorizontal: 40, paddingVertical: 15, borderRadius: 10 },
  logoutText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});