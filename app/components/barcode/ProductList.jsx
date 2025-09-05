import React from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import ProductCard from './ProductCard';

export default function ProductList({ products, onDelete, onBackToCamera, onClearAll }) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Productos Escaneados ({products.length})</Text>
                <View style={styles.headerButtons}>
                    <Button title="Escanear más" onPress={onBackToCamera} />
                    {products.length > 0 && (
                        <Button title="Limpiar todo" onPress={onClearAll} color="#ff4444" />
                    )}
                </View>
            </View>

            {products.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No hay productos escaneados</Text>
                    <Button title="Comenzar a escanear" onPress={onBackToCamera} />
                </View>
            ) : (
                <FlatList
                    data={products}
                    renderItem={({ item }) => <ProductCard item={item} onDelete={onDelete} />}
                    keyExtractor={item => item.id}
                    style={styles.productList}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        padding: 20,
        backgroundColor: '#f9fafb',
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#111827',
    },
    headerButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#4b5563',
        marginBottom: 20,
        textAlign: 'center',
    },
    productList: {
        flex: 1,
        padding: 8,
    },
});
