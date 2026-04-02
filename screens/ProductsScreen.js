import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, Alert, 
  StyleSheet, Image, Modal, TextInput 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ref, set, push, onValue, remove, update } from 'firebase/database';
import { db, auth } from '../services/firebase';

export default function ProductsScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const productsRef = ref(db, 'products');
    onValue(productsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const productsList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setProducts(productsList);
      } else {
        setProducts([]);
      }
    });
  };

  const handleSave = async () => {
    if (!name || !price || !stock) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }

    try {
      if (editingProduct) {
        const productRef = ref(db, `products/${editingProduct.id}`);
        await update(productRef, {
          name, price: parseFloat(price), stock: parseInt(stock), image
        });
        Alert.alert('Éxito', 'Producto actualizado');
      } else {
        const productsRef = ref(db, 'products');
        const newProductRef = push(productsRef);
        await set(newProductRef, {
          name, price: parseFloat(price), stock: parseInt(stock), image,
          userId: auth.currentUser?.uid,
          createdAt: new Date().toISOString()
        });
        Alert.alert('Éxito', 'Producto agregado');
      }
      resetForm();
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleDelete = async (productId) => {
    Alert.alert('Confirmar', '¿Eliminar este producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Eliminar', 
        style: 'destructive',
        onPress: async () => {
          await remove(ref(db, `products/${productId}`));
        }
      }
    ]);
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setPrice(product.price.toString());
    setStock(product.stock.toString());
    setImage(product.image);
    setModalVisible(true);
  };

  const resetForm = () => {
    setName('');
    setPrice('');
    setStock('');
    setImage(null);
    setEditingProduct(null);
    setModalVisible(false);
  };

  const openCamera = () => {
    navigation.navigate('Camera', { onPhotoTaken: (photoUri) => setImage(photoUri) });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📦 Mis Productos</Text>
      
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            {item.image && <Image source={{ uri: item.image }} style={styles.productImage} />}
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.productPrice}>${item.price} - Stock: {item.stock}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => openEdit(item)}>
                <Ionicons name="create" size={24} color="#00A86B" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash" size={24} color="#ff4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
          </Text>
          
          <TextInput style={styles.input} placeholder="Nombre del producto" value={name} onChangeText={setName} />
          <TextInput style={styles.input} placeholder="Precio" value={price} onChangeText={setPrice} keyboardType="numeric" />
          <TextInput style={styles.input} placeholder="Stock" value={stock} onChangeText={setStock} keyboardType="numeric" />

          <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
            <Ionicons name="camera" size={24} color="white" />
            <Text style={styles.cameraButtonText}>{image ? 'Cambiar Foto' : 'Tomar Foto'}</Text>
          </TouchableOpacity>

          {image && <Image source={{ uri: image }} style={styles.previewImage} />}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Guardar</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#00A86B' },
  productCard: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  productImage: { width: 60, height: 60, borderRadius: 10, marginRight: 15 },
  productInfo: { flex: 1 },
  productName: { fontSize: 18, fontWeight: 'bold' },
  productPrice: { fontSize: 14, color: '#666', marginTop: 5 },
  actions: { flexDirection: 'row', gap: 15 },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#00A86B', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  modalContainer: { flex: 1, padding: 20, backgroundColor: 'white' },
  modalTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { height: 55, borderWidth: 1, borderColor: '#ddd', borderRadius: 10, paddingHorizontal: 15, marginBottom: 15, fontSize: 16 },
  cameraButton: { backgroundColor: '#007AFF', padding: 15, borderRadius: 10, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  cameraButtonText: { color: 'white', fontSize: 16, marginLeft: 10 },
  previewImage: { width: '100%', height: 200, borderRadius: 10, marginBottom: 15 },
  saveButton: { backgroundColor: '#00A86B', padding: 15, borderRadius: 10, alignItems: 'center', marginBottom: 10 },
  saveButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  cancelButton: { backgroundColor: '#ff4444', padding: 15, borderRadius: 10, alignItems: 'center' },
  cancelButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});