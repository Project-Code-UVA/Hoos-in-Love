import React, { useRef, useState } from "react";
import { StyleSheet, Text, TextInput as NativeTextInput, View } from "react-native";

import Button from "../../../components/Button";
import TextInput from "../../../components/TextInput";
import { validateCredentials } from "../emailValidation";

type Props = {
  mode: "login" | "signup";
  loading: boolean;
  onSubmit: (email: string, password: string) => Promise<void>;
};

export default function AuthForm({ mode, loading, onSubmit }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const passwordRef = useRef<React.ComponentRef<typeof NativeTextInput>>(null);
  const confirmPasswordRef = useRef<React.ComponentRef<typeof NativeTextInput>>(null);

  const submit = async () => {
    const validationError = validateCredentials(email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(null);
    try {
      await onSubmit(email, password);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Authentication failed.");
    }
  };

  return (
    <View style={styles.form}>
      <TextInput
        label="UVA email"
        value={email}
        onChangeText={setEmail}
        placeholder="computing-id@virginia.edu"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <TextInput
        ref={passwordRef}
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Enter your password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete={mode === "login" ? "current-password" : "new-password"}
        returnKeyType={mode === "login" ? "done" : "next"}
        onSubmitEditing={
          mode === "login" ? () => void submit() : () => confirmPasswordRef.current?.focus()
        }
      />
      {mode === "signup" ? (
        <TextInput
          ref={confirmPasswordRef}
          label="Confirm password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Re-enter your password"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          returnKeyType="done"
          onSubmitEditing={() => void submit()}
        />
      ) : null}
      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}
      <Button
        title={mode === "login" ? "Log In" : "Create Account"}
        loading={loading}
        onPress={() => void submit()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 16 },
  error: {
    borderRadius: 10,
    backgroundColor: "#FDECEC",
    color: "#9B1C1C",
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
});
