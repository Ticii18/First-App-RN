import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProductCard({ item, onDelete }) {
    return (
        <View style={styles.card}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productBarcode}>Código: {item.barcode}</Text>
            <Text style={styles.productType}>Tipo: {item.type}</Text>
            <Text style={styles.productDate}>Escaneado: {item.scannedAt}</Text>
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => onDelete(item.id)}
            >
                <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        marginVertical: 4,
        marginHorizontal: 8,
        borderRadius: 12,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    productName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 8,
    },
    productBarcode: {
        fontSize: 14,
        color: '#4b5563',
        marginBottom: 4,
    },
    productType: {
        fontSize: 14,
        color: '#4b5563',
        marginBottom: 4,
    },
    productDate: {
        fontSize: 12,
        color: '#9ca3af',
        marginBottom: 12,
    },
    deleteButton: {
        backgroundColor: '#ef4444',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        alignSelf: 'flex-end',
    },
    deleteButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
});