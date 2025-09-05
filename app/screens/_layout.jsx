import { Tabs } from "expo-router";
import '../styles/global.css';


export default function ScreensLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="Dashboard"
        options={{ title: "Dashboard", headerShown: false }}
      />
      <Tabs.Screen
        name="Products"
        options={{ title: "Gestion de productos", headerShown: false }}
      />
      
      <Tabs.Screen
        name="logout"
        options={{
          title: "Cerrar sesión",
          tabBarLabelStyle: { color: "red" },
        }}
      />
    </Tabs>
  );
}
