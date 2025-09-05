import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { BarcodeScanner, ProductList, ProductNameModal } from '../components/barcode';

export default function Products() {
  // Estados principales
  const [products, setProducts] = useState([]);
  const [showCamera, setShowCamera] = useState(true);
  const [showNameModal, setShowNameModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [productName, setProductName] = useState('');

  const handleBarcodeScanned = ({ type, data }) => {
    // Crear un producto temporal con los datos escaneados
    const tempProduct = {
      id: Date.now().toString(),
      barcode: data,
      type: type,
      scannedAt: new Date().toLocaleString(),
    };
    
    // Guardar el producto temporal y mostrar el modal para el nombre
    setCurrentProduct(tempProduct);
    setProductName(''); // Limpiar el campo de nombre
    setShowNameModal(true);
  };

  const saveProduct = () => {
    if (!productName.trim()) {
      Alert.alert('Error', 'Por favor ingresa un nombre para el producto');
      return;
    }

    const newProduct = {
      ...currentProduct,
      name: productName.trim(),
    };

    // Agregar el producto a la lista
    setProducts(prevProducts => [...prevProducts, newProduct]);
    
    // Limpiar estados
    setShowNameModal(false);
    setCurrentProduct(null);
    setProductName('');

    Alert.alert(
      'Producto guardado!',
      `"${newProduct.name}" se ha agregado a tu lista`,
      [
        { text: 'Escanear otro', onPress: () => {} },
        { text: 'Ver productos', onPress: () => setShowCamera(false) }
      ]
    );
  };

  const cancelSave = () => {
    setShowNameModal(false);
    setCurrentProduct(null);
    setProductName('');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const clearAllProducts = () => {
    Alert.alert(
      'Limpiar lista',
      '¿Estás seguro de que quieres eliminar todos los productos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar todos', onPress: () => setProducts([]) }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {showCamera ? (
        <BarcodeScanner 
          onBarcodeScanned={handleBarcodeScanned}
          products={products}
          onShowProducts={() => setShowCamera(false)}
        />
      ) : (
        <ProductList 
          products={products}
          onDelete={deleteProduct}
          onBackToCamera={() => setShowCamera(true)}
          onClearAll={clearAllProducts}
        />
      )}
      
      <ProductNameModal 
        visible={showNameModal}
        currentProduct={currentProduct}
        productName={productName}
        setProductName={setProductName}
        onSave={saveProduct}
        onCancel={cancelSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});