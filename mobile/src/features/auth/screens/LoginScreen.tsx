import { Link } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import Logo from "../../../components/Logo";
import PrettyBackground from "../../../components/PrettyBackground";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../AuthProvider";

export default function LoginScreen() {
  const { configured, signIn } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    setSubmitting(true);
    try {
      await signIn(email, password);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PrettyBackground>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoWrap}>
            <Logo scale={1.25} />
          </View>
          <View style={styles.card}>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Log in with your UVA email to continue.</Text>
            {!configured ? (
              <Text accessibilityRole="alert" style={styles.configWarning}>
                Authentication is not configured. Add the Supabase values to mobile/.env.
              </Text>
            ) : null}
            <AuthForm mode="login" loading={submitting} onSubmit={handleLogin} />
            <Text style={styles.footerText}>
              New to Hoos in Love?{" "}
              <Link href="/signup" style={styles.link}>
                Create an account
              </Link>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </PrettyBackground>
  );
}

const styles = StyleSheet.create({
  keyboardView: { flex: 1, width: "100%" },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 22,
    paddingVertical: 48,
  },
  logoWrap: { alignItems: "center", marginBottom: 28 },
  card: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.96)",
    padding: 24,
    shadowColor: "#002562",
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  title: { color: "#002562", fontSize: 30, fontWeight: "900", textAlign: "center" },
  subtitle: {
    color: "#516176",
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 22,
    marginTop: 6,
    textAlign: "center",
  },
  configWarning: {
    backgroundColor: "#FFF0D8",
    borderRadius: 10,
    color: "#7A4600",
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 16,
    padding: 10,
  },
  footerText: { color: "#516176", marginTop: 20, textAlign: "center" },
  link: { color: "#002562", fontWeight: "800", textDecorationLine: "underline" },
});
