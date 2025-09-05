import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, ScrollView, View } from "react-native";

export default function MainScreen() {
  const [cuil, setCuil] = useState("");
  const [showFaceRegister, setShowFaceRegister] = useState(false);
  const [showFaceLogin, setShowFaceLogin] = useState(false);
  const router = useRouter();

  // Registro facial
  const handleFaceRegister = {
    cuil,
    onSuccess: () => {
      setShowFaceRegister(false);
      Alert.alert("Registro facial exitoso");
    },
  };

  // Login facial
  const handleFaceLogin = async (recognizedCuil) => {
    setShowFaceLogin(false);
     router.replace({ pathname: "/screens/Dashboard", params: { cuil: recognizedCuil } });
  };

  return (
    <ScrollView>
    <View style={{ padding: 20 }}>

      <Button
      title="Ir al Dashboard"
      onPress={() => {
        router.replace({ pathname: "/screens/Dashboard"});
              }} />
    </View>
    </ScrollView>
  );
}
