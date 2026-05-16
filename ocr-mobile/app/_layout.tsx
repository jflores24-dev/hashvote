import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { PaperProvider, MD3LightTheme } from "react-native-paper";
import { CaptureProvider } from "../context/CaptureContext";

export default function RootLayout() {
  return (
    <PaperProvider theme={MD3LightTheme}>
      <CaptureProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="camera" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="dark" />
      </CaptureProvider>
    </PaperProvider>
  );
}