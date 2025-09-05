import { Stack } from "expo-router";
import "./styles/global.css";

export default function ScreensLayout() {
  return (
    <Stack >
      <Stack.Screen name="index" options={{ title: "Inicio sesion", headerShown:false }} />
    </Stack>
  );
}
