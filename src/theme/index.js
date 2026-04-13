export const lightTheme = {
  bg: '#f7f7fc',
  card: '#ffffff',
  border: '#f0f0f8',
  text: '#1a1a2e',
  sub: '#888',
  muted: '#bbb',
  input: '#fafafe',
  inputBorder: '#e8e8f4',
  navBg: '#ffffff',
  navBorder: '#f0f0f8',
  pill: '#f0f0f8',
  pillText: '#888',
  accent: '#6C63FF',
};

export const darkTheme = {
  bg: '#0f0f1a',
  card: '#1a1a2e',
  border: '#2a2a40',
  text: '#f0f0ff',
  sub: '#9090b0',
  muted: '#555575',
  input: '#111128',
  inputBorder: '#2a2a44',
  navBg: '#13131f',
  navBorder: '#2a2a40',
  pill: '#1e1e32',
  pillText: '#9090b0',
  accent: '#7c74ff',
};

export const colors = {
  purple: '#6C63FF',
  pink: '#FF6584',
  teal: '#43C6AC',
  orange: '#F7971E',
  fuchsia: '#e879f9',
  sky: '#38bdf8',
};

export const subjectColors = [
  colors.purple,
  colors.pink,
  colors.teal,
  colors.orange,
  colors.fuchsia,
  colors.sky,
];

export const typeLabel = {
  midterm: 'Midterm',
  final: 'Final',
  practical: 'Practical',
};

export const typeColor = {
  midterm: '#F7971E',
  final: '#FF6584',
  practical: '#43C6AC',
};

export const typeBg = (dark) => ({
  midterm: dark ? '#3a2e1a' : '#FFF3E0',
  final: dark ? '#3a1a22' : '#FCE4EC',
  practical: dark ? '#0e2e2a' : '#E0F2F1',
});

export const priorityColor = {
  high: '#FF6584',
  medium: '#F7971E',
  low: '#43C6AC',
};
