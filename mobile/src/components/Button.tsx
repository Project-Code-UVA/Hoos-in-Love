import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
} from "react-native";

type Props = PressableProps & {
  title: string;
  loading?: boolean;
  variant?: "primary" | "secondary";
};

export default function Button({
  title,
  loading = false,
  disabled,
  variant = "primary",
  style,
  ...props
}: Props) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        variant === "secondary" ? styles.secondary : styles.primary,
        pressed && !isDisabled ? styles.pressed : undefined,
        isDisabled ? styles.disabled : undefined,
        typeof style === "function" ? style({ pressed }) : style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={variant === "primary" ? "#FFFFFF" : "#002562"} />
      ) : (
        <Text style={[styles.text, variant === "secondary" ? styles.secondaryText : undefined]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    paddingHorizontal: 18,
  },
  primary: { backgroundColor: "#002562" },
  secondary: { backgroundColor: "#FFF0D8", borderWidth: 1, borderColor: "#E7A64B" },
  pressed: { opacity: 0.82 },
  disabled: { opacity: 0.55 },
  text: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  secondaryText: { color: "#002562" },
});
