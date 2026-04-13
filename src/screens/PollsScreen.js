import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { POLLS_INIT } from '../data/mockData';

export default function PollsScreen({ theme, isAdmin }) {
  const [polls, setPolls] = useState(POLLS_INIT);
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ question: '', deadline: '', opts: ['', '', ''] });

  const vote = (pollId, optId) =>
    setPolls((prev) =>
      prev.map((p) => {
        if (p.id !== pollId || p.voted || p.closed) return p;
        return {
          ...p,
          voted: optId,
          totalVotes: p.totalVotes + 1,
          options: p.options.map((o) => (o.id === optId ? { ...o, votes: o.votes + 1 } : o)),
        };
      })
    );

  const closePoll = (pollId) =>
    setPolls((prev) =>
      prev.map((p) => {
        if (p.id !== pollId) return p;
        const winner = p.options.reduce((a, b) => (a.votes >= b.votes ? a : b)).id;
        return { ...p, closed: true, winner };
      })
    );

  const deletePoll = (pollId) =>
    setPolls((prev) => prev.filter((p) => p.id !== pollId));

  const createPoll = () => {
    const opts = form.opts.filter((o) => o.trim());
    if (!form.question.trim() || opts.length < 2) return;
    setPolls((prev) => [
      {
        id: Date.now(),
        question: form.question,
        options: opts.map((text, i) => ({ id: String.fromCharCode(97 + i), text, votes: 0 })),
        deadline: form.deadline || 'TBD',
        voted: null,
        totalVotes: 0,
        closed: false,
      },
      ...prev,
    ]);
    setForm({ question: '', deadline: '', opts: ['', '', ''] });
    setShowCreate(false);
  };

  if (showCreate) {
    return (
      <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={() => setShowCreate(false)} style={styles.backBtn}>
          <Text style={[styles.backText, { color: theme.accent }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.formTitle, { color: theme.text }]}>Create Poll</Text>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>QUESTION</Text>
          <TextInput
            value={form.question}
            onChangeText={(val) => setForm((f) => ({ ...f, question: val }))}
            placeholder="What do you want to ask?"
            placeholderTextColor={theme.muted}
            multiline
            numberOfLines={3}
            style={[styles.textArea, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>DEADLINE (optional)</Text>
          <TextInput
            value={form.deadline}
            onChangeText={(val) => setForm((f) => ({ ...f, deadline: val }))}
            placeholder="e.g. March 10, 2026"
            placeholderTextColor={theme.muted}
            style={[styles.fieldInput, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text }]}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={[styles.fieldLabel, { color: theme.sub }]}>OPTIONS (min 2)</Text>
          {form.opts.map((opt, i) => (
            <TextInput
              key={i}
              value={opt}
              onChangeText={(val) =>
                setForm((f) => ({ ...f, opts: f.opts.map((o, j) => (j === i ? val : o)) }))
              }
              placeholder={`Option ${i + 1}`}
              placeholderTextColor={theme.muted}
              style={[styles.fieldInput, { borderColor: theme.inputBorder, backgroundColor: theme.input, color: theme.text, marginBottom: 8 }]}
            />
          ))}
          <TouchableOpacity
            onPress={() => setForm((f) => ({ ...f, opts: [...f.opts, ''] }))}
            style={[styles.addOptBtn, { borderColor: theme.border }]}
          >
            <Text style={[styles.addOptText, { color: theme.muted }]}>+ Add option</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={createPoll} style={styles.publishBtn}>
          <Text style={styles.publishBtnText}>Publish Poll</Text>
        </TouchableOpacity>
        <View style={{ height: 20 }} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Polls</Text>
          <Text style={[styles.headerSub, { color: theme.muted }]}>Vote on class decisions</Text>
        </View>
        {isAdmin && (
          <TouchableOpacity onPress={() => setShowCreate(true)} style={styles.createBtn}>
            <Text style={styles.createBtnText}>+ Create</Text>
          </TouchableOpacity>
        )}
      </View>

      {polls.map((poll) => {
        const showResults = poll.voted || poll.closed;
        return (
          <View key={poll.id} style={[styles.pollCard, { backgroundColor: theme.card }]}>
            <View style={styles.pollHeader}>
              <View style={{ flex: 1 }}>
                <View style={[styles.statusPill, {
                  backgroundColor: poll.closed ? theme.pill : '#43C6AC20',
                }]}>
                  <Text style={[styles.statusText, { color: poll.closed ? theme.muted : '#43C6AC' }]}>
                    {poll.closed ? 'CLOSED' : 'OPEN'}
                  </Text>
                </View>
                <Text style={[styles.pollQuestion, { color: theme.text }]}>{poll.question}</Text>
              </View>
              {isAdmin && (
                <View style={styles.adminBtns}>
                  {!poll.closed && (
                    <TouchableOpacity onPress={() => closePoll(poll.id)} style={styles.closeBtn}>
                      <Text style={styles.closeBtnText}>Close</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity onPress={() => deletePoll(poll.id)} style={styles.deleteBtn}>
                    <Text style={styles.deleteBtnText}>Del</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            <View style={styles.options}>
              {poll.options.map((opt) => {
                const pct = poll.totalVotes > 0 ? Math.round((opt.votes / poll.totalVotes) * 100) : 0;
                const isWinner = poll.closed && opt.id === poll.winner;
                const isVoted = poll.voted === opt.id;

                return (
                  <TouchableOpacity
                    key={opt.id}
                    onPress={() => vote(poll.id, opt.id)}
                    disabled={!!showResults}
                    style={[
                      styles.optionBtn,
                      {
                        borderColor: isVoted ? theme.accent : isWinner ? '#43C6AC' : theme.border,
                        overflow: 'hidden',
                      },
                    ]}
                    activeOpacity={0.75}
                  >
                    {showResults && (
                      <View style={[
                        styles.optionBar,
                        {
                          width: `${pct}%`,
                          backgroundColor: isWinner ? '#43C6AC20' : isVoted ? `${theme.accent}15` : `${theme.border}50`,
                        },
                      ]} />
                    )}
                    <View style={styles.optionContent}>
                      <View style={styles.optionLeft}>
                        {isVoted && <Text style={styles.optionCheck}>✓ </Text>}
                        {isWinner && !isVoted && <Text>🏆 </Text>}
                        <Text style={[
                          styles.optionText,
                          { color: theme.text, fontWeight: isVoted || isWinner ? '700' : '400' },
                        ]}>
                          {opt.text}
                        </Text>
                      </View>
                      {showResults && (
                        <Text style={[styles.optionPct, { color: isWinner ? '#43C6AC' : theme.muted }]}>
                          {pct}%
                        </Text>
                      )}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.pollFooter}>
              <Text style={[styles.pollMeta, { color: theme.muted }]}>{poll.totalVotes} votes</Text>
              <Text style={[styles.pollMeta, { color: theme.muted }]}>
                {poll.closed ? 'Closed' : `Deadline: ${poll.deadline}`}
              </Text>
            </View>
          </View>
        );
      })}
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
  createBtn: { backgroundColor: '#F7971E', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 },
  createBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  pollCard: {
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  pollHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
  statusPill: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 20, marginBottom: 8 },
  statusText: { fontSize: 10, fontWeight: '700' },
  pollQuestion: { fontSize: 15, fontWeight: '700', lineHeight: 22 },
  adminBtns: { flexDirection: 'row', gap: 6, marginLeft: 8 },
  closeBtn: { backgroundColor: '#F7971E20', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  closeBtnText: { fontSize: 11, color: '#F7971E', fontWeight: '700' },
  deleteBtn: { backgroundColor: '#FF658420', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  deleteBtnText: { fontSize: 11, color: '#FF6584', fontWeight: '700' },
  options: { gap: 8 },
  optionBtn: {
    borderWidth: 2,
    borderRadius: 12,
    position: 'relative',
    marginBottom: 0,
  },
  optionBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: 10,
  },
  optionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  optionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  optionCheck: { fontWeight: '900' },
  optionText: { fontSize: 13 },
  optionPct: { fontSize: 13, fontWeight: '700' },
  pollFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  pollMeta: { fontSize: 11 },
  backBtn: { paddingVertical: 16 },
  backText: { fontSize: 14, fontWeight: '700' },
  formTitle: { fontSize: 18, fontWeight: '900', marginBottom: 20 },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  fieldInput: { borderWidth: 2, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  textArea: { borderWidth: 2, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, minHeight: 90, textAlignVertical: 'top' },
  addOptBtn: { borderWidth: 2, borderStyle: 'dashed', borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  addOptText: { fontSize: 13 },
  publishBtn: { backgroundColor: '#F7971E', borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginTop: 6 },
  publishBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
