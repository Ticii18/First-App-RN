import { CameraView, useCameraPermissions } from 'expo-camera';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function BarcodeScanner({ onBarcodeScanned, products, onShowProducts }) {
    const [facing, setFacing] = useState('back');
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>Necesitamos acceso a la cámara para escanear códigos</Text>
                <Button onPress={requestPermission} title="Conceder permiso" />
            </View>
        );
    }

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    const handleBarcodeScanned = (scanResult) => {
        if (!scanned) {
            setScanned(true);
            onBarcodeScanned(scanResult);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Escáner de Códigos de Barras</Text>
            <CameraView
                style={styles.camera}
                facing={facing}
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ["qr", "pdf417", "ean13", "ean8", "code128", "code39"],
                }}
            >
                <View style={styles.buttonContainer}>
                    <Button
                        title="Cambiar cámara"
                        onPress={toggleCameraFacing}
                        color="#fff"
                    />
                </View>
            </CameraView>
            <View style={styles.cameraControls}>
                {scanned && (
                    <Button title={'Tap para escanear de nuevo'} onPress={() => setScanned(false)} />
                )}
                <Button
                    title={`Ver productos (${products.length})`}
                    onPress={onShowProducts}
                    disabled={products.length === 0}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    permissionText: {
        textAlign: 'center',
        color: '#374151',
        marginBottom: 16,
    },
    container: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        margin: 20,
        color: '#111827',
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        margin: 64,
    },
    cameraControls: {
        padding: 20,
        backgroundColor: '#f3f4f6',
    },
});
