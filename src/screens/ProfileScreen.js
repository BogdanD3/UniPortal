import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const INFO_FIELDS = ['studentId', 'faculty', 'year', 'group'];
const INFO_LABELS = {
  studentId: 'Student ID',
  faculty: 'Faculty',
  year: 'Year',
  group: 'Group',
};

export default function ProfileScreen({ user, onLogout, theme, dark, setDark }) {
  const isAdmin = user.role === 'admin';

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Profile</Text>
        <TouchableOpacity
          onPress={() => setDark((d) => !d)}
          style={[styles.themeBtn, { backgroundColor: theme.pill }]}
        >
          <Text style={styles.themeIcon}>{dark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.avatarSection}>
        <LinearGradient
          colors={isAdmin ? ['#F7971E', '#FF6584'] : ['#6C63FF', '#FF6584']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatar}
        >
          <Text style={styles.avatarEmoji}>{isAdmin ? '🛡️' : '👤'}</Text>
        </LinearGradient>
        <Text style={[styles.userName, { color: theme.text }]}>{user.name}</Text>
        <Text style={[styles.userEmail, { color: theme.sub }]}>{user.email}</Text>
        <View style={[styles.roleBadge, { backgroundColor: isAdmin ? '#F7971E' : '#6C63FF' }]}>
          <Text style={styles.roleText}>{isAdmin ? 'ADMIN' : 'STUDENT'}</Text>
        </View>
      </View>

      {INFO_FIELDS.map((field) => (
        <View key={field} style={[styles.infoRow, { backgroundColor: theme.card }]}>
          <Text style={[styles.infoLabel, { color: theme.sub }]}>{INFO_LABELS[field]}</Text>
          <Text style={[styles.infoValue, { color: theme.text }]}>{user[field]}</Text>
        </View>
      ))}

      {isAdmin && (
        <>
          <Text style={[styles.adminSectionLabel, { color: theme.accent }]}>ADMIN ACCESS</Text>
          <View style={[styles.adminBox, { backgroundColor: `${theme.accent}15`, borderColor: `${theme.accent}30` }]}>
            <Text style={[styles.adminBoxTitle, { color: theme.accent }]}>Full admin privileges enabled</Text>
            <Text style={[styles.adminBoxSub, { color: theme.sub }]}>
              You can add exams, post announcements, create and manage polls.
            </Text>
          </View>
        </>
      )}

      <TouchableOpacity onPress={onLogout} style={styles.signOutBtn}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    marginBottom: 4,
  },
  headerTitle: { fontSize: 22, fontWeight: '900' },
  themeBtn: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  themeIcon: { fontSize: 16 },
  avatarSection: { alignItems: 'center', paddingVertical: 16, marginBottom: 8 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  avatarEmoji: { fontSize: 32 },
  userName: { fontSize: 18, fontWeight: '800' },
  userEmail: { fontSize: 13, marginTop: 2 },
  roleBadge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  roleText: { color: '#fff', fontSize: 11, fontWeight: '700' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  infoLabel: { fontSize: 13 },
  infoValue: { fontSize: 13, fontWeight: '600' },
  adminSectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 20,
    marginBottom: 10,
  },
  adminBox: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    borderWidth: 2,
  },
  adminBoxTitle: { fontSize: 13, fontWeight: '700', marginBottom: 4 },
  adminBoxSub: { fontSize: 12 },
  signOutBtn: {
    marginTop: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFE0E0',
    backgroundColor: '#fff0f3',
    alignItems: 'center',
  },
  signOutText: { color: '#FF6584', fontSize: 14, fontWeight: '700' },
});
