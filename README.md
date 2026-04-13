# UniPortal — React Native Student App

A full-featured student companion app built with React Native + Expo.

## Features

- **Login** — Student and Admin roles with demo autofill
- **Home** — Dashboard with next exam countdown, to-do list, announcements, and poll nudge
- **Exams** — List and calendar grid views; admins can add, edit, and delete exams
- **Inbox** — Announcements with read/unread state, starring, and admin posting
- **Polls** — Voting with live results, admin can create and close polls
- **Profile** — User info card, light/dark mode toggle, sign out

## Project Structure

```
UniPortal/
├── App.js                        Root component, global state
├── app.json                      Expo configuration
├── package.json
├── babel.config.js
└── src/
    ├── data/
    │   └── mockData.js           Mock users, exams, messages, polls, todos
    ├── theme/
    │   └── index.js              Light/dark themes, colors, type mappings
    ├── utils/
    │   └── dateHelpers.js        Date formatting and calculation helpers
    ├── components/
    │   ├── shared.js             AppInput, AppButton, Card, SectionLabel
    │   ├── BottomNav.js          Tab navigation bar with badge support
    │   └── ExamCard.js           Reusable exam list item
    └── screens/
        ├── LoginScreen.js
        ├── HomeScreen.js
        ├── CalendarScreen.js
        ├── InboxScreen.js
        ├── PollsScreen.js
        └── ProfileScreen.js
```

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS or Android)

### Install and Run

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go on your phone, or press `i` for iOS simulator / `a` for Android emulator.

## Demo Accounts

| Role    | Email                  | Password    |
|---------|------------------------|-------------|
| Student | marko@student.edu      | student123  |
| Admin   | admin@uni.edu          | admin123    |

Admins can add/edit/delete exams, post announcements, and create/close polls.

## Tech Stack

- React Native 0.76
- Expo SDK 52
- expo-linear-gradient
- No external state management — plain React useState
