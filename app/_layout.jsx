import "../global.css";
import "../lib/nativewind-interop";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import GlobalProvider from "../context/GlobalProvider";

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const [fontsLoaded, error] = useFonts({
    "Poppins-Black": require("../assets/fonts/Poppins-Black.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf"),
    "Poppins-ExtraBold": require("../assets/fonts/Poppins-ExtraBold.ttf"),
    "Poppins-ExtraLight": require("../assets/fonts/Poppins-ExtraLight.ttf"),
    "Poppins-Light": require("../assets/fonts/Poppins-Light.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Poppins-Thin": require("../assets/fonts/Poppins-Thin.ttf"),
  });

  useEffect(() => {
    if (error) throw error;

    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded, error]);

  if (!fontsLoaded && !error) return null;

  return (
    <GlobalProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="search/[query]" options={{ headerShown: false }} />
      </Stack>
    </GlobalProvider>
  );
};

// Shown instead of a blank page when a screen crashes.
export function ErrorBoundary({ error, retry }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#161622",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <Text style={{ color: "#fff", fontSize: 20, marginBottom: 8 }}>
        Something went wrong
      </Text>
      <Text
        style={{ color: "#CDCDE0", fontSize: 14, textAlign: "center", marginBottom: 24 }}
      >
        {error?.message ?? "Unknown error"}
      </Text>
      <TouchableOpacity
        onPress={retry}
        style={{ backgroundColor: "#FF9C01", borderRadius: 12, paddingVertical: 14, paddingHorizontal: 28 }}
      >
        <Text style={{ color: "#161622", fontSize: 16 }}>Try again</Text>
      </TouchableOpacity>
    </View>
  );
}

export default RootLayout;
