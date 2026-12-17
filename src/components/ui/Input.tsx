import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";

import { AppText } from "./AppText";
import { colors, fonts, radius, space } from "@/theme";

type Props = TextInputProps & { label?: string };

export function Input({ label, style, multiline, ...rest }: Props) {
  return (
    <View style={styles.wrap}>
      {label ? <AppText variant="label">{label}</AppText> : null}
      <TextInput
        placeholderTextColor={colors.inkFaint}
        multiline={multiline}
        style={[styles.input, multiline && styles.multiline, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.xs },
  input: {
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.ink,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.ink,
    borderRadius: radius.md,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    outlineStyle: "none",
  } as object,
  multiline: { minHeight: 120, textAlignVertical: "top" },
});
