import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getDaysUntil, formatDate } from '../utils/dateHelpers';
import { typeLabel, typeColor, typeBg } from '../theme';

export default function ExamCard({ exam, theme, dark, isAdmin, onEdit, onDelete }) {
  const days = getDaysUntil(exam.date);
  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <View style={[styles.colorBar, { backgroundColor: exam.color }]} />

      <View style={styles.info}>
        <View style={styles.row}>
          <Text style={[styles.subject, { color: theme.text }]}>{exam.subject}</Text>
          <View style={[styles.typePill, { backgroundColor: typeBg(dark)[exam.type] }]}>
            <Text style={[styles.typeText, { color: typeColor[exam.type] }]}>
              {typeLabel[exam.type]}
            </Text>
          </View>
        </View>
        <Text style={[styles.details, { color: theme.sub }]}>
          {formatDate(exam.date)} · {exam.time} · {exam.room}
        </Text>
      </View>

      <View style={styles.right}>
        {days >= 0 && (
          <View style={styles.daysContainer}>
            <Text style={[styles.daysNumber, { color: days <= 5 ? '#FF6584' : exam.color }]}>
              {days}
            </Text>
            <Text style={[styles.daysLabel, { color: theme.muted }]}>DAYS</Text>
          </View>
        )}
        {isAdmin && (
          <View style={styles.adminActions}>
            <TouchableOpacity onPress={onEdit} style={[styles.actionBtn, { backgroundColor: theme.pill }]}>
              <Text>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
              <Text>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    gap: 12,
  },
  colorBar: {
    width: 5,
    height: 46,
    borderRadius: 3,
  },
  info: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  subject: {
    fontWeight: '700',
    fontSize: 14,
    flex: 1,
  },
  typePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  details: {
    fontSize: 12,
    marginTop: 3,
  },
  right: {
    alignItems: 'center',
    gap: 4,
  },
  daysContainer: {
    alignItems: 'center',
  },
  daysNumber: {
    fontSize: 20,
    fontWeight: '800',
  },
  daysLabel: {
    fontSize: 9,
    fontWeight: '600',
  },
  adminActions: {
    flexDirection: 'row',
    gap: 4,
  },
  actionBtn: {
    borderRadius: 6,
    padding: 5,
  },
  deleteBtn: {
    backgroundColor: '#FF658420',
    borderRadius: 6,
    padding: 5,
  },
});
