import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'important', label: 'Starred' },
];

export default function InboxScreen({ messages, setMessages, theme, isAdmin }) {
  const [activeMsg, setActiveMsg] = useState(null);
  const [filter, setFilter] = useState('all');
  const [showPost, setShowPost] = useState(false);
  const [form, setForm] = useState({ title: '', body: '' });

  const markRead = (id) =>
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
  const toggleStar = (id) =>
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, important: !m.important } : m)));
  const deleteMsg = (id) =>
    setMessages((prev) => prev.filter((m) => m.id !== id));

  const filtered = messages.filter((m) => {
    if (filter === 'unread') return !m.read;
    if (filter === 'important') return m.important;
    return true;
  });

  const postMsg = () => {
    if (!form.title.trim()) return;
    setMessages((prev) => [
      {
        id: Date.now(),
        title: form.title,
        body: form.body,
        date: 'Just now',
        read: false,
        important: false,
        author: 'Admin',
      },
      ...prev,
    ]);
    setForm({ title: '', body: '' });
    setShowPost(false);
  };

  if (showPost) {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => setShowPost(false)} style={styles.backBtn}>
          <Text style={[styles.backText, { color: theme.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.formTitle, { color: theme.text }]}>Post Announcement</Text>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>TITLE</Text>
          <TextInput
            value={form.title}
            onChangeText={(val) => setForm((f) => ({ ...f, title: val }))}
            placeholder="Announcement title"
            placeholderTextColor={theme.muted}
            style={[styles.fieldInput, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>MESSAGE</Text>
          <TextInput
            value={form.body}
            onChangeText={(val) => setForm((f) => ({ ...f, body: val }))}
            placeholder="Write your message here..."
            placeholderTextColor={theme.muted}
            multiline
            numberOfLines={5}
            style={[styles.textArea, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
          />
        </View>

        <TouchableOpacity onPress={postMsg} style={styles.postBtn}>
          <Text style={styles.postBtnText}>Post Announcement</Text>
        </TouchableOpacity>
        <View style={{ height: 20 }} />
      </ScrollView>
    );
  }

  if (activeMsg !== null) {
    const msg = messages.find((m) => m.id === activeMsg);
    if (msg && !msg.read) markRead(activeMsg);
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => setActiveMsg(null)} style={styles.backBtn}>
          <Text style={[styles.backText, { color: theme.accent }]}>← Back</Text>
        </TouchableOpacity>
        <View style={[styles.messageDetail, { backgroundColor: theme.card }]}>
          <View style={styles.messageDetailHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.messageDetailTitle, { color: theme.text }]}>{msg.title}</Text>
              <Text style={[styles.messageDetailMeta, { color: theme.muted }]}>
                From {msg.author} · {msg.date}
              </Text>
            </View>
            <View style={styles.messageActions}>
              <TouchableOpacity onPress={() => toggleStar(msg.id)}>
                <Text style={styles.actionIcon}>{msg.important ? '⭐' : '☆'}</Text>
              </TouchableOpacity>
              {isAdmin && (
                <TouchableOpacity onPress={() => { deleteMsg(msg.id); setActiveMsg(null); }}>
                  <Text style={styles.actionIcon}>🗑️</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <Text style={[styles.messageBody, { color: theme.sub }]}>{msg.body}</Text>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Inbox</Text>
          <Text style={[styles.headerSub, { color: theme.muted }]}>
            {messages.filter((m) => !m.read).length} unread
          </Text>
        </View>
        {isAdmin && (
          <TouchableOpacity onPress={() => setShowPost(true)} style={styles.postNewBtn}>
            <Text style={styles.postNewText}>+ Post</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map(({ value, label }) => (
          <TouchableOpacity
            key={value}
            onPress={() => setFilter(value)}
            style={[
              styles.filterBtn,
              { backgroundColor: filter === value ? theme.accent : theme.pill },
            ]}
          >
            <Text style={[styles.filterText, { color: filter === value ? '#fff' : theme.pillText }]}>
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.map((msg) => (
        <TouchableOpacity
          key={msg.id}
          onPress={() => setActiveMsg(msg.id)}
          style={[styles.messageRow, { backgroundColor: theme.card }]}
          activeOpacity={0.8}
        >
          <View style={[
            styles.unreadIndicator,
            {
              backgroundColor: msg.read ? 'transparent' : theme.accent,
              borderColor: msg.read ? theme.border : 'transparent',
              borderWidth: msg.read ? 2 : 0,
            },
          ]} />
          <View style={styles.messageContent}>
            <View style={styles.messageTitleRow}>
              <Text style={[styles.messageTitle, { color: theme.text, fontWeight: msg.read ? '500' : '700' }]}>
                {msg.title}
              </Text>
              {msg.important && <Text style={styles.starIcon}>⭐</Text>}
            </View>
            <Text style={[styles.messagePreview, { color: theme.sub }]} numberOfLines={1}>
              {msg.body}
            </Text>
            <Text style={[styles.messageDate, { color: theme.muted }]}>{msg.date}</Text>
          </View>
        </TouchableOpacity>
      ))}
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
  postNewBtn: { backgroundColor: '#43C6AC', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 },
  postNewText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filterBtn: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  filterText: { fontSize: 12, fontWeight: '600' },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 4,
  },
  messageContent: { flex: 1 },
  messageTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  messageTitle: { flex: 1, fontSize: 14 },
  starIcon: { fontSize: 15, marginLeft: 6 },
  messagePreview: { fontSize: 12, marginTop: 3 },
  messageDate: { fontSize: 11, marginTop: 4 },
  backBtn: { paddingVertical: 16 },
  backText: { fontSize: 14, fontWeight: '700' },
  messageDetail: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  messageDetailHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  messageDetailTitle: { fontSize: 17, fontWeight: '800', lineHeight: 22 },
  messageDetailMeta: { fontSize: 12, marginTop: 4 },
  messageActions: { flexDirection: 'row', gap: 8 },
  actionIcon: { fontSize: 22 },
  divider: { height: 1, marginVertical: 12 },
  messageBody: { fontSize: 14, lineHeight: 24 },
  formTitle: { fontSize: 18, fontWeight: '900', marginBottom: 20 },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  fieldInput: { borderWidth: 2, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  textArea: { borderWidth: 2, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, minHeight: 120, textAlignVertical: 'top' },
  postBtn: { backgroundColor: '#43C6AC', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  postBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
