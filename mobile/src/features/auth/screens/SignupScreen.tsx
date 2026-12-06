import { Link } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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

export default function SignupScreen() {
  const { configured, signUp } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async (email: string, password: string) => {
    setSubmitting(true);
    try {
      const result = await signUp(email, password);
      if (result.needsEmailConfirmation) {
        Alert.alert(
          "Check your UVA email",
          "Open the confirmation email from Hoos in Love before logging in.",
        );
      }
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
            <Logo />
          </View>
          <View style={styles.card}>
            <Text style={styles.title}>Create your account</Text>
            <Text style={styles.subtitle}>
              Registration is currently limited to the UVA community.
            </Text>
            {!configured ? (
              <Text accessibilityRole="alert" style={styles.configWarning}>
                Authentication is not configured. Add the Supabase values to mobile/.env.
              </Text>
            ) : null}
            <AuthForm mode="signup" loading={submitting} onSubmit={handleSignup} />
            <Text style={styles.footerText}>
              Already have an account?{" "}
              <Link href="/login" style={styles.link}>
                Log in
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
    paddingVertical: 40,
  },
  logoWrap: { alignItems: "center", marginBottom: 22 },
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
  title: { color: "#002562", fontSize: 28, fontWeight: "900", textAlign: "center" },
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
