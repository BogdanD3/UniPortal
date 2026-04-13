import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

import { lightTheme, darkTheme } from './src/theme';
import { EXAMS_INIT, MESSAGES_INIT, TODOS_INIT } from './src/data/mockData';

import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import InboxScreen from './src/screens/InboxScreen';
import PollsScreen from './src/screens/PollsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import BottomNav from './src/components/BottomNav';

export default function App() {
  const [dark, setDark] = useState(false);
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('home');
  const [messages, setMessages] = useState(MESSAGES_INIT);
  const [exams, setExams] = useState(EXAMS_INIT);
  const [todos, setTodos] = useState(TODOS_INIT);

  const theme = dark ? darkTheme : lightTheme;
  const isAdmin = user?.role === 'admin';
  const unreadCount = messages.filter((m) => !m.read).length;

  const handleLogin = (u) => {
    setUser(u);
    setTab('home');
  };

  const handleLogout = () => {
    setUser(null);
    setTab('home');
  };

  const renderScreen = () => {
    switch (tab) {
      case 'home':
        return (
          <HomeScreen
            setTab={setTab}
            messages={messages}
            todos={todos}
            setTodos={setTodos}
            exams={exams}
            theme={theme}
            user={user}
          />
        );
      case 'calendar':
        return (
          <CalendarScreen
            exams={exams}
            setExams={setExams}
            theme={theme}
            dark={dark}
            isAdmin={isAdmin}
          />
        );
      case 'inbox':
        return (
          <InboxScreen
            messages={messages}
            setMessages={setMessages}
            theme={theme}
            isAdmin={isAdmin}
          />
        );
      case 'polls':
        return <PollsScreen theme={theme} isAdmin={isAdmin} />;
      case 'profile':
        return (
          <ProfileScreen
            user={user}
            onLogout={handleLogout}
            theme={theme}
            dark={dark}
            setDark={setDark}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        {!user ? (
          <LoginScreen
            onLogin={handleLogin}
            theme={theme}
            dark={dark}
            setDark={setDark}
          />
        ) : (
          <>
            <View style={styles.screen}>{renderScreen()}</View>
            <BottomNav
              active={tab}
              setActive={setTab}
              unreadCount={unreadCount}
              theme={theme}
              isAdmin={isAdmin}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
});
