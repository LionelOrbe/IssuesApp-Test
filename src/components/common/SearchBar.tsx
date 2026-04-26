// src/components/common/SearchBar.tsx
import React, { useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle, Image } from 'react-native';
import { Colors, Radii, Typography } from '../../theme';

interface Props {
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  hasError?: boolean;
  errorText?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export const SearchBar: React.FC<Props> = ({
  value, onChangeText, placeholder = 'Search for', hasError, errorText, disabled, style,
}) => {
  const ref = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);

  const borderColor = hasError ? Colors.borderError : focused ? Colors.borderFocused : Colors.borderDefault;
  const bg = disabled ? Colors.bgInputDisabled : Colors.bgInput;

  return (
    <View style={style}>
      <View style={[styles.container, { borderColor, backgroundColor: bg }, focused && styles.focused]}>
        <TextInput
          ref={ref}
          style={[styles.input, disabled && styles.inputDisabled]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textMuted}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={!disabled}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          accessibilityLabel="Search issues"
          accessibilityState={{ disabled }}
        />
        {value.length > 0 && !disabled
          ? <TouchableOpacity onPress={() => { onChangeText(''); ref.current?.focus(); }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              accessibilityLabel="Clear" accessibilityRole="button">
              <Text style={styles.clear}>✕</Text>
            </TouchableOpacity>
          : <Image source={require('../../../assets/icons/search.png')} style={styles.icon} />
        }
      </View>
      {hasError && errorText
        ? <Text style={styles.error}>{errorText}</Text>
        : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', height: 44,
    borderWidth: 1, borderRadius: Radii.md,
    paddingHorizontal: 12, gap: 8,
  },
  focused: { borderWidth: 1.5 },
  input: {
    flex: 1, fontSize: Typography.fontSize.md, color: Colors.textPrimary,
    paddingVertical: 0, includeFontPadding: false,
  },
  inputDisabled: { color: Colors.textMuted },
  clear: { fontSize: 11, color: Colors.textMuted },
  error: {
    marginTop: 4, fontSize: Typography.fontSize.sm,
    color: Colors.textError, fontWeight: Typography.fontWeight.medium,
  },
  icon: {
    width: 15,
    height: 15,
    resizeMode: 'contain',
    tintColor: Colors.textMuted,
  },
});
