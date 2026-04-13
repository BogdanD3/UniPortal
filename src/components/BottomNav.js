import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const TABS = [
  { id: 'home', icon: '⚡', label: 'Home' },
  { id: 'calendar', icon: '📅', label: 'Exams' },
  { id: 'inbox', icon: '📬', label: 'Inbox' },
  { id: 'polls', icon: '📊', label: 'Polls' },
  { id: 'profile', icon: '👤', label: 'Profile' },
];

export default function BottomNav({ active, setActive, unreadCount, theme, isAdmin }) {
  const tabs = TABS.map((tab) => {
    if (tab.id === 'profile') return { ...tab, label: isAdmin ? 'Admin' : 'Profile' };
    if (tab.id === 'inbox') return { ...tab, badge: unreadCount };
    return tab;
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.navBg, borderTopColor: theme.navBorder }]}>
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => setActive(tab.id)}
            style={styles.tab}
            activeOpacity={0.7}
          >
            {isActive && (
              <View style={[styles.activeIndicator, { backgroundColor: theme.accent }]} />
            )}
            <Text style={styles.icon}>{tab.icon}</Text>
            <Text style={[styles.label, { color: isActive ? theme.accent : theme.muted, fontWeight: isActive ? '700' : '400' }]}>
              {tab.label}
            </Text>
            {tab.badge > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{tab.badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 8,
    paddingTop: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    top: 0,
    width: 24,
    height: 3,
    borderRadius: 2,
  },
  icon: {
    fontSize: 19,
  },
  label: {
    fontSize: 9,
    marginTop: 2,
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 10,
    backgroundColor: '#FF6584',
    borderRadius: 10,
    minWidth: 16,
    paddingHorizontal: 4,
    paddingVertical: 1,
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '700',
  },
});
