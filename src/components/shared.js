import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export function AppInput({ value, onChangeText, placeholder, secureTextEntry = false, theme, style }) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.muted}
      secureTextEntry={secureTextEntry}
      style={[
        styles.input,
        {
          borderColor: theme.inputBorder,
          backgroundColor: theme.input,
          color: theme.text,
        },
        style,
      ]}
    />
  );
}

export function AppButton({ children, onPress, color = '#6C63FF', outline = false, style }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        outline
          ? { borderWidth: 2, borderColor: color, backgroundColor: 'transparent' }
          : { backgroundColor: color },
        style,
      ]}
      activeOpacity={0.8}
    >
      <Text style={[styles.buttonText, { color: outline ? color : '#fff' }]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

export function Card({ children, theme, style }) {
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          shadowColor: '#000',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SectionLabel({ children, color }) {
  return (
    <Text style={[styles.sectionLabel, { color }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: 'System',
  },
  button: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 4,
  },
});
