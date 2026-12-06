import React, { forwardRef } from "react";
import {
  StyleSheet,
  Text,
  TextInput as NativeTextInput,
  type TextInputProps as NativeTextInputProps,
  View,
} from "react-native";

type Props = NativeTextInputProps & {
  label: string;
  error?: string;
};

const TextInput = forwardRef<React.ComponentRef<typeof NativeTextInput>, Props>(
  ({ label, error, style, ...props }, ref) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <NativeTextInput
        ref={ref}
        accessibilityLabel={label}
        placeholderTextColor="#7B8798"
        style={[styles.input, error ? styles.inputError : undefined, style]}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  ),
);

TextInput.displayName = "TextInput";

const styles = StyleSheet.create({
  field: { gap: 6 },
  label: { color: "#002562", fontSize: 15, fontWeight: "700" },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#C7D3E2",
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    color: "#17253A",
    fontSize: 16,
    paddingHorizontal: 14,
  },
  inputError: { borderColor: "#B42318" },
  error: { color: "#B42318", fontSize: 13 },
});

export default TextInput;
