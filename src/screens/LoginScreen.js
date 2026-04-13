import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { USERS } from '../data/mockData';
import { AppInput, AppButton } from '../components/shared';

const DEMO_ACCOUNTS = [
  { label: 'Student', email: 'marko@student.edu', pass: 'student123' },
  { label: 'Admin', email: 'admin@uni.edu', pass: 'admin123' },
];

export default function LoginScreen({ onLogin, theme, dark, setDark }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find((u) => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid email or password.');
        setLoading(false);
      }
    }, 600);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: theme.bg }]}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity onPress={() => setDark((d) => !d)} style={styles.themeToggle}>
          <View style={[styles.themeBtn, { backgroundColor: theme.pill }]}>
            <Text style={styles.themeIcon}>{dark ? '☀️' : '🌙'}</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.logoSection}>
          <LinearGradient
            colors={['#6C63FF', '#FF6584']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoGradient}
          >
            <Text style={styles.logoEmoji}>🎓</Text>
          </LinearGradient>
          <Text style={[styles.appName, { color: theme.text }]}>UniPortal</Text>
          <Text style={[styles.tagline, { color: theme.sub }]}>Your student companion</Text>
        </View>

        <View style={styles.form}>
          <AppInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email address"
            theme={theme}
            style={styles.inputSpacing}
          />
          <AppInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            theme={theme}
          />
        </View>

        {error !== '' && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <AppButton onPress={handleLogin} color="#6C63FF">
          {loading ? <ActivityIndicator color="#fff" size="small" /> : 'Sign In'}
        </AppButton>

        <View style={[styles.demoBox, { backgroundColor: theme.pill }]}>
          <Text style={[styles.demoHeader, { color: theme.muted }]}>DEMO ACCOUNTS</Text>
          {DEMO_ACCOUNTS.map((account) => (
            <TouchableOpacity
              key={account.label}
              onPress={() => { setEmail(account.email); setPassword(account.pass); }}
              style={[styles.demoRow, { borderBottomColor: theme.border }]}
            >
              <Text style={[styles.demoLabel, { color: theme.text }]}>{account.label}</Text>
              <Text style={[styles.demoEmail, { color: theme.sub }]}>{account.email}</Text>
            </TouchableOpacity>
          ))}
          <Text style={[styles.demoHint, { color: theme.muted }]}>Tap a row to autofill</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
  },
  themeToggle: {
    position: 'absolute',
    top: 16,
    right: 24,
  },
  themeBtn: {
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  themeIcon: {
    fontSize: 16,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logoGradient: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  logoEmoji: {
    fontSize: 32,
  },
  appName: {
    fontSize: 26,
    fontWeight: '900',
  },
  tagline: {
    fontSize: 13,
    marginTop: 4,
  },
  form: {
    gap: 12,
    marginBottom: 16,
  },
  inputSpacing: {
    marginBottom: 0,
  },
  errorBox: {
    backgroundColor: '#FFF0F4',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  errorText: {
    color: '#FF6584',
    fontSize: 13,
  },
  demoBox: {
    borderRadius: 16,
    padding: 14,
    marginTop: 24,
  },
  demoHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
  },
  demoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  demoLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  demoEmail: {
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  demoHint: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
