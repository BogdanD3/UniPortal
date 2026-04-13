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
import { getDaysUntil, formatDate } from '../utils/dateHelpers';
import { priorityColor } from '../theme';
import { POLLS_INIT } from '../data/mockData';

export default function HomeScreen({ setTab, messages, todos, setTodos, exams, theme }) {
  const [newTodo, setNewTodo] = useState('');

  const upcoming = exams
    .filter((e) => getDaysUntil(e.date) >= 0)
    .sort((a, b) => getDaysUntil(a.date) - getDaysUntil(b.date));
  const nextExam = upcoming[0];
  const pinned = messages.find((m) => !m.read) || messages.find((m) => m.important) || messages[0];
  const openPoll = POLLS_INIT.find((p) => !p.closed && !p.voted);
  const activeTodos = todos.filter((t) => !t.done);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: newTodo.trim(), done: false, priority: 'medium' },
    ]);
    setNewTodo('');
  };

  const toggleTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: theme.sub }]}>
            Good morning 👋
          </Text>
          <Text style={[styles.title, { color: theme.text }]}>Your Day</Text>
          <Text style={[styles.date, { color: theme.muted }]}>Tuesday, March 3rd</Text>
        </View>
        <View style={styles.avatarWrapper}>
          <LinearGradient
            colors={['#6C63FF', '#FF6584']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarEmoji}>👤</Text>
          </LinearGradient>
        </View>
      </View>

      <View style={styles.statsRow}>
        {[
          { label: "Exams", value: upcoming.length, color: '#6C63FF', tab: 'calendar' },
          { label: "To-do's", value: activeTodos.length, color: '#F7971E', tab: null },
          { label: 'Unread', value: messages.filter((m) => !m.read).length, color: '#FF6584', tab: 'inbox' },
        ].map((stat) => (
          <TouchableOpacity
            key={stat.label}
            onPress={() => stat.tab && setTab(stat.tab)}
            style={[styles.statCard, { backgroundColor: theme.pill }]}
            activeOpacity={stat.tab ? 0.7 : 1}
          >
            <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: stat.color }]}>{stat.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {nextExam && (
        <TouchableOpacity onPress={() => setTab('calendar')} activeOpacity={0.9}>
          <LinearGradient
            colors={[nextExam.color, nextExam.color + 'bb']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.nextExamCard}
          >
            <Text style={styles.nextExamLabel}>NEXT EXAM</Text>
            <Text style={styles.nextExamSubject}>{nextExam.subject}</Text>
            <Text style={styles.nextExamDetails}>
              {formatDate(nextExam.date)} · {nextExam.time} · Room {nextExam.room}
            </Text>
            <View style={styles.nextExamFooter}>
              <View style={styles.typePill}>
                <Text style={styles.typePillText}>
                  {nextExam.type.charAt(0).toUpperCase() + nextExam.type.slice(1)}
                </Text>
              </View>
              <View>
                <Text style={styles.daysNumber}>{getDaysUntil(nextExam.date)}</Text>
                <Text style={styles.daysUnit}>days</Text>
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {pinned && (
        <TouchableOpacity
          onPress={() => setTab('inbox')}
          style={[styles.pinnedCard, { backgroundColor: theme.card }]}
          activeOpacity={0.8}
        >
          <View style={styles.pinnedHeader}>
            <Text style={styles.pinnedTag}>📌 LATEST ANNOUNCEMENT</Text>
            {!pinned.read && <View style={styles.unreadDot} />}
          </View>
          <Text style={[styles.pinnedTitle, { color: theme.text }]}>{pinned.title}</Text>
          <Text style={[styles.pinnedBody, { color: theme.sub }]} numberOfLines={2}>
            {pinned.body}
          </Text>
          <Text style={styles.pinnedMore}>Read more →</Text>
        </TouchableOpacity>
      )}

      <View style={[styles.todoCard, { backgroundColor: theme.card }]}>
        <View style={styles.todoHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>To-do</Text>
          <Text style={[styles.todoCount, { color: theme.muted }]}>{activeTodos.length} left</Text>
        </View>

        <View style={styles.addRow}>
          <TextInput
            value={newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={addTodo}
            placeholder="Add a task..."
            placeholderTextColor={theme.muted}
            style={[styles.todoInput, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
            returnKeyType="done"
          />
          <TouchableOpacity onPress={addTodo} style={styles.addBtn}>
            <Text style={styles.addBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        {todos.slice(0, 5).map((todo) => (
          <TouchableOpacity
            key={todo.id}
            onPress={() => toggleTodo(todo.id)}
            style={[styles.todoItem, { borderBottomColor: theme.border }]}
          >
            <View style={[styles.checkbox, {
              borderColor: todo.done ? '#43C6AC' : theme.inputBorder,
              backgroundColor: todo.done ? '#43C6AC' : 'transparent',
            }]}>
              {todo.done && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={[styles.todoText, {
              color: todo.done ? theme.muted : theme.text,
              textDecorationLine: todo.done ? 'line-through' : 'none',
            }]}>
              {todo.text}
            </Text>
            <View style={[styles.priorityDot, {
              backgroundColor: todo.done ? theme.border : priorityColor[todo.priority],
            }]} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={[styles.comingUpCard, { backgroundColor: theme.card }]}>
        <View style={styles.comingUpHeader}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Coming up</Text>
          <TouchableOpacity onPress={() => setTab('calendar')}>
            <Text style={[styles.seeAll, { color: theme.accent }]}>See all →</Text>
          </TouchableOpacity>
        </View>
        {upcoming.slice(1, 4).map((exam) => (
          <View key={exam.id} style={[styles.comingUpItem, { borderBottomColor: theme.border }]}>
            <View style={[styles.comingUpBar, { backgroundColor: exam.color }]} />
            <View style={styles.comingUpInfo}>
              <Text style={[styles.comingUpSubject, { color: theme.text }]}>{exam.subject}</Text>
              <Text style={[styles.comingUpDate, { color: theme.sub }]}>{formatDate(exam.date)}</Text>
            </View>
            <Text style={[styles.comingUpDays, { color: getDaysUntil(exam.date) <= 7 ? '#FF6584' : theme.muted }]}>
              {getDaysUntil(exam.date)}d
            </Text>
          </View>
        ))}
      </View>

      {openPoll && (
        <TouchableOpacity
          onPress={() => setTab('polls')}
          style={[styles.pollNudge, { backgroundColor: theme.card }]}
          activeOpacity={0.8}
        >
          <Text style={styles.pollNudgeTag}>📊 YOUR VOTE IS NEEDED</Text>
          <Text style={[styles.pollNudgeQuestion, { color: theme.text }]}>{openPoll.question}</Text>
          <Text style={styles.pollNudgeDeadline}>Deadline: {openPoll.deadline} — Tap to vote →</Text>
        </TouchableOpacity>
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
    alignItems: 'flex-start',
    paddingVertical: 14,
    marginBottom: 4,
  },
  greeting: { fontSize: 13 },
  title: { fontSize: 24, fontWeight: '900', lineHeight: 28, marginTop: 2 },
  date: { fontSize: 12 },
  avatarWrapper: { alignItems: 'center', gap: 4 },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarEmoji: { fontSize: 18 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: { fontSize: 26, fontWeight: '900', lineHeight: 28 },
  statLabel: { fontSize: 10, fontWeight: '600', marginTop: 2, opacity: 0.8 },
  nextExamCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  nextExamLabel: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.75)', letterSpacing: 1.2, marginBottom: 4 },
  nextExamSubject: { fontSize: 19, fontWeight: '800', color: '#fff' },
  nextExamDetails: { fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 3 },
  nextExamFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 },
  typePill: { backgroundColor: 'rgba(255,255,255,0.22)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  typePillText: { fontSize: 11, color: '#fff', fontWeight: '600' },
  daysNumber: { fontSize: 40, fontWeight: '900', color: '#fff', lineHeight: 40, textAlign: 'right' },
  daysUnit: { fontSize: 13, color: 'rgba(255,255,255,0.8)', textAlign: 'right' },
  pinnedCard: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#6C63FF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  pinnedHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  pinnedTag: { fontSize: 10, fontWeight: '700', color: '#6C63FF', letterSpacing: 1 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#6C63FF' },
  pinnedTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  pinnedBody: { fontSize: 12 },
  pinnedMore: { fontSize: 11, color: '#6C63FF', marginTop: 6, fontWeight: '600' },
  todoCard: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  todoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: '800' },
  todoCount: { fontSize: 11 },
  addRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  todoInput: {
    flex: 1,
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 20, fontWeight: '300', lineHeight: 24 },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: { color: '#fff', fontSize: 11, fontWeight: '900' },
  todoText: { flex: 1, fontSize: 13 },
  priorityDot: { width: 6, height: 6, borderRadius: 3 },
  comingUpCard: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  comingUpHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  seeAll: { fontSize: 11, fontWeight: '700' },
  comingUpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 7,
    borderBottomWidth: 1,
  },
  comingUpBar: { width: 4, height: 34, borderRadius: 2 },
  comingUpInfo: { flex: 1 },
  comingUpSubject: { fontSize: 13, fontWeight: '600' },
  comingUpDate: { fontSize: 11 },
  comingUpDays: { fontSize: 13, fontWeight: '700' },
  pollNudge: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: '#F7971E30',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  pollNudgeTag: { fontSize: 10, fontWeight: '700', color: '#F7971E', letterSpacing: 1, marginBottom: 6 },
  pollNudgeQuestion: { fontSize: 13, fontWeight: '700' },
  pollNudgeDeadline: { fontSize: 11, color: '#F7971E', marginTop: 6, fontWeight: '600' },
});
