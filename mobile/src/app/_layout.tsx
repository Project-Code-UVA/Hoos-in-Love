import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { AuthProvider, useAuth } from "../features/auth/AuthProvider";

function RootNavigator() {
  const { loading, session } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const isAuthRoute = segments[0] === "(auth)";
    if (!session && !isAuthRoute) router.replace("/login");
    if (session && isAuthRoute) router.replace("/lawn");
  }, [loading, router, segments, session]);

  if (loading) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    GwendolynBold: require("../../assets/fonts/Gwendolyn-Bold.ttf"),
    Faustina: require("../../assets/fonts/Faustina-VariableFont_wght.ttf"),
  });

  if (!loaded && !error) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}
