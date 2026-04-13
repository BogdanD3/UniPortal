import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ExamCard from '../components/ExamCard';
import { getDaysUntil, formatDate, getDaysInMonth, getFirstDayOfMonth } from '../utils/dateHelpers';
import { subjectColors, typeLabel, typeColor } from '../theme';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const EXAM_TYPES = ['midterm', 'final', 'practical'];

const FORM_FIELDS = [
  { label: 'Subject', key: 'subject', placeholder: 'e.g. Mathematics' },
  { label: 'Date', key: 'date', placeholder: 'YYYY-MM-DD' },
  { label: 'Time', key: 'time', placeholder: '09:00' },
  { label: 'Room', key: 'room', placeholder: 'e.g. A-201' },
];

const EMPTY_FORM = { subject: '', date: '', time: '09:00', room: '', type: 'midterm' };

export default function CalendarScreen({ exams, setExams, theme, dark, isAdmin }) {
  const [view, setView] = useState('list');
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(2);
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editId, setEditId] = useState(null);

  const upcoming = exams
    .filter((e) => getDaysUntil(e.date) >= 0)
    .sort((a, b) => getDaysUntil(a.date) - getDaysUntil(b.date));
  const past = exams.filter((e) => getDaysUntil(e.date) < 0);

  const monthName = new Date(calYear, calMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const examsByDate = {};
  exams.forEach((e) => {
    examsByDate[e.date] = [...(examsByDate[e.date] || []), e];
  });

  const selectedDateStr = selected
    ? `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(selected).padStart(2, '0')}`
    : null;
  const selectedExams = selectedDateStr ? examsByDate[selectedDateStr] || [] : [];

  const prevMonth = () => {
    setSelected(null);
    if (calMonth === 0) { setCalMonth(11); setCalYear((y) => y - 1); }
    else { setCalMonth((m) => m - 1); }
  };

  const nextMonth = () => {
    setSelected(null);
    if (calMonth === 11) { setCalMonth(0); setCalYear((y) => y + 1); }
    else { setCalMonth((m) => m + 1); }
  };

  const saveExam = () => {
    if (!form.subject || !form.date) return;
    const color = subjectColors[exams.length % subjectColors.length];
    if (editId) {
      setExams((prev) => prev.map((e) => (e.id === editId ? { ...e, ...form } : e)));
      setEditId(null);
    } else {
      setExams((prev) => [...prev, { id: Date.now(), ...form, color }]);
    }
    setForm(EMPTY_FORM);
    setShowAdd(false);
  };

  const deleteExam = (id) => setExams((prev) => prev.filter((e) => e.id !== id));

  const startEdit = (exam) => {
    setForm({ subject: exam.subject, date: exam.date, time: exam.time, room: exam.room, type: exam.type });
    setEditId(exam.id);
    setShowAdd(true);
  };

  if (showAdd) {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
        <TouchableOpacity
          onPress={() => { setShowAdd(false); setEditId(null); setForm(EMPTY_FORM); }}
          style={styles.backBtn}
        >
          <Text style={[styles.backText, { color: theme.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.formTitle, { color: theme.text }]}>{editId ? 'Edit Exam' : 'Add Exam'}</Text>

        {FORM_FIELDS.map((field) => (
          <View key={field.key} style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: theme.sub }]}>{field.label.toUpperCase()}</Text>
            <TextInput
              value={form[field.key]}
              onChangeText={(val) => setForm((f) => ({ ...f, [field.key]: val }))}
              placeholder={field.placeholder}
              placeholderTextColor={theme.muted}
              style={[styles.fieldInput, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
            />
          </View>
        ))}

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>TYPE</Text>
          <View style={styles.typeRow}>
            {EXAM_TYPES.map((tp) => (
              <TouchableOpacity
                key={tp}
                onPress={() => setForm((f) => ({ ...f, type: tp }))}
                style={[
                  styles.typeBtn,
                  {
                    borderColor: form.type === tp ? typeColor[tp] : theme.border,
                    backgroundColor: form.type === tp ? `${typeColor[tp]}20` : theme.card,
                  },
                ]}
              >
                <Text style={{ fontSize: 12, fontWeight: '700', color: form.type === tp ? typeColor[tp] : theme.sub }}>
                  {typeLabel[tp]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity onPress={saveExam} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>{editId ? 'Save Changes' : 'Add Exam'}</Text>
        </TouchableOpacity>
        <View style={{ height: 20 }} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Exams</Text>
          <Text style={[styles.headerSub, { color: theme.muted }]}>{upcoming.length} upcoming</Text>
        </View>
        <View style={styles.headerRight}>
          {isAdmin && (
            <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addBtn}>
              <Text style={styles.addBtnText}>+ Add</Text>
            </TouchableOpacity>
          )}
          <View style={[styles.viewToggle, { backgroundColor: theme.pill }]}>
            {[['list', '☰'], ['grid', '📆']].map(([v, icon]) => (
              <TouchableOpacity
                key={v}
                onPress={() => setView(v)}
                style={[styles.viewBtn, { backgroundColor: view === v ? theme.card : 'transparent' }]}
              >
                <Text style={{ fontSize: 14, color: view === v ? theme.accent : theme.muted }}>{icon}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {view === 'grid' ? (
        <>
          <View style={[styles.calendarCard, { backgroundColor: theme.card }]}>
            <View style={styles.calNav}>
              <TouchableOpacity onPress={prevMonth} style={styles.navBtn}>
                <Text style={[styles.navBtnText, { color: theme.accent }]}>‹</Text>
              </TouchableOpacity>
              <Text style={[styles.monthName, { color: theme.text }]}>{monthName}</Text>
              <TouchableOpacity onPress={nextMonth} style={styles.navBtn}>
                <Text style={[styles.navBtnText, { color: theme.accent }]}>›</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekdayRow}>
              {WEEKDAYS.map((d) => (
                <View key={d} style={styles.weekdayCell}>
                  <Text style={[styles.weekdayText, { color: theme.muted }]}>{d}</Text>
                </View>
              ))}
            </View>

            <View style={styles.daysGrid}>
              {Array.from({ length: getFirstDayOfMonth(calYear, calMonth) }).map((_, i) => (
                <View key={`empty-${i}`} style={styles.dayCell} />
              ))}
              {Array.from({ length: getDaysInMonth(calYear, calMonth) }).map((_, i) => {
                const day = i + 1;
                const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const hasExam = examsByDate[dateStr];
                const isToday = day === 3 && calMonth === 2 && calYear === 2026;
                const isSel = selected === day;

                return (
                  <TouchableOpacity
                    key={day}
                    onPress={() => hasExam && setSelected(isSel ? null : day)}
                    style={[
                      styles.dayCell,
                      {
                        backgroundColor: isSel ? '#6C63FF' : isToday ? `${theme.accent}22` : 'transparent',
                      },
                    ]}
                    activeOpacity={hasExam ? 0.7 : 1}
                  >
                    <Text style={[
                      styles.dayNumber,
                      {
                        color: isSel ? '#fff' : isToday ? theme.accent : theme.text,
                        fontWeight: isToday || hasExam ? '700' : '400',
                      },
                    ]}>
                      {day}
                    </Text>
                    {hasExam && (
                      <View style={styles.examDots}>
                        {hasExam.slice(0, 3).map((e, idx) => (
                          <View
                            key={idx}
                            style={[styles.examDot, { backgroundColor: isSel ? 'rgba(255,255,255,0.8)' : e.color }]}
                          />
                        ))}
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {selectedExams.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: theme.accent }]}>
                {new Date(calYear, calMonth, selected)
                  .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
                  .toUpperCase()}
              </Text>
              {selectedExams.map((e) => (
                <ExamCard key={e.id} exam={e} theme={theme} dark={dark} isAdmin={isAdmin} onEdit={() => startEdit(e)} onDelete={() => deleteExam(e.id)} />
              ))}
            </>
          )}

          {!selected && (() => {
            const monthExams = exams.filter((e) => {
              const d = new Date(e.date);
              return d.getFullYear() === calYear && d.getMonth() === calMonth;
            });
            return (
              <>
                <Text style={[styles.sectionLabel, { color: theme.muted }]}>THIS MONTH</Text>
                {monthExams.length === 0
                  ? <Text style={[styles.emptyText, { color: theme.muted }]}>No exams this month</Text>
                  : monthExams.map((e) => (
                    <ExamCard key={e.id} exam={e} theme={theme} dark={dark} isAdmin={isAdmin} onEdit={() => startEdit(e)} onDelete={() => deleteExam(e.id)} />
                  ))
                }
              </>
            );
          })()}
        </>
      ) : (
        <>
          {upcoming[0] && (
            <LinearGradient
              colors={[upcoming[0].color, upcoming[0].color + 'bb']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.featuredCard}
            >
              <Text style={styles.featuredLabel}>NEXT EXAM</Text>
              <Text style={styles.featuredSubject}>{upcoming[0].subject}</Text>
              <Text style={styles.featuredDetails}>{formatDate(upcoming[0].date)} · {upcoming[0].time}</Text>
              <View style={styles.featuredFooter}>
                <View style={styles.roomPill}>
                  <Text style={styles.roomPillText}>Room {upcoming[0].room}</Text>
                </View>
                <View>
                  <Text style={styles.featuredDays}>{getDaysUntil(upcoming[0].date)}</Text>
                  <Text style={styles.featuredDaysUnit}>days left</Text>
                </View>
              </View>
            </LinearGradient>
          )}

          <Text style={[styles.sectionLabel, { color: theme.accent }]}>UPCOMING</Text>
          {upcoming.slice(1).map((e) => (
            <ExamCard key={e.id} exam={e} theme={theme} dark={dark} isAdmin={isAdmin} onEdit={() => startEdit(e)} onDelete={() => deleteExam(e.id)} />
          ))}

          {past.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: theme.muted, marginTop: 8 }]}>COMPLETED</Text>
              {past.map((e) => (
                <ExamCard key={e.id} exam={e} theme={theme} dark={dark} isAdmin={isAdmin} onEdit={() => startEdit(e)} onDelete={() => deleteExam(e.id)} />
              ))}
            </>
          )}
        </>
      )}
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
  headerSub: { fontSize: 12, marginTop: 2 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  addBtn: { backgroundColor: '#6C63FF', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  viewToggle: { flexDirection: 'row', borderRadius: 12, padding: 3, gap: 2 },
  viewBtn: { padding: 6, borderRadius: 10, paddingHorizontal: 10 },
  calendarCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  calNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  navBtn: { paddingHorizontal: 6 },
  navBtnText: { fontSize: 22 },
  monthName: { fontSize: 15, fontWeight: '800' },
  weekdayRow: { flexDirection: 'row', marginBottom: 6 },
  weekdayCell: { flex: 1, alignItems: 'center', paddingVertical: 4 },
  weekdayText: { fontSize: 10, fontWeight: '700' },
  daysGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    position: 'relative',
  },
  dayNumber: { fontSize: 12 },
  examDots: { flexDirection: 'row', gap: 2, position: 'absolute', bottom: 3 },
  examDot: { width: 4, height: 4, borderRadius: 2 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 4 },
  emptyText: { textAlign: 'center', fontSize: 13, padding: 24 },
  featuredCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  featuredLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.8)', letterSpacing: 1.2, marginBottom: 6 },
  featuredSubject: { fontSize: 20, fontWeight: '800', color: '#fff' },
  featuredDetails: { fontSize: 13, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  featuredFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 },
  roomPill: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  roomPillText: { fontSize: 12, color: '#fff' },
  featuredDays: { fontSize: 38, fontWeight: '900', color: '#fff', lineHeight: 38, textAlign: 'right' },
  featuredDaysUnit: { fontSize: 11, color: 'rgba(255,255,255,0.8)', textAlign: 'right' },
  backBtn: { paddingVertical: 16 },
  backText: { fontSize: 14, fontWeight: '700' },
  formTitle: { fontSize: 18, fontWeight: '900', marginBottom: 20 },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  fieldInput: {
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
  },
  typeRow: { flexDirection: 'row', gap: 8 },
  typeBtn: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  saveBtn: {
    backgroundColor: '#6C63FF',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
