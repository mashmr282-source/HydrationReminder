# HydrationReminder&#x20;

## Mobile Application Development – Practical Tutorial 06

**Department of Statistics & Computer Science**
**University of Kelaniya**
**Academic Year:** 2024/2025 (Semester 2)

---

## 1. Introduction

HydrationReminder is a mobile application developed using React Native and Expo. The application helps users remember to drink water by scheduling repeating local notifications at user-defined intervals.

This practical demonstrates how to implement local notifications using `expo-notifications` and bottom tab navigation using Expo Router.

## 2. Objectives

- Understand the difference between Local and Push (Remote) Notifications.
- Request and handle OS-level notification permissions.
- Schedule, trigger, and cancel repeating local notifications.
- Implement multi-tab navigation using Expo Router.

## 3. Technologies Used

- React Native
- Expo
- TypeScript
- Expo Router
- expo-notifications

## 4. Application Features

### Reminder Tab

- Request notification permissions.
- Enter a custom reminder message.
- Set a reminder interval in minutes.
- Start repeating hydration reminders.
- Stop and cancel scheduled reminders.
- Display the current reminder status (Active or Inactive).

### Tips Tab

Displays information about the benefits of drinking water:

- Boosts skin health and beauty.
- Regulates body temperature.
- Flushes body waste.
- Maintains blood pressure.

### About Tab

Displays information about the application, practical session, technologies used, and developer.

## 5. Local Notifications

This application uses local notifications, which are scheduled and triggered entirely on the user's device.

The application uses the following notification functions:

- `Notifications.requestPermissionsAsync()` – Requests permission to display notifications.
- `Notifications.setNotificationHandler()` – Handles notifications while the application is in the foreground.
- `Notifications.scheduleNotificationAsync()` – Schedules repeating notifications.
- `Notifications.cancelAllScheduledNotificationsAsync()` – Cancels scheduled notifications.

**Note:** This practical focuses strictly on Local Notifications, not Push (Remote) Notifications.

## 6. Project Structure

```text
HydrationReminder/
│
├── src/
│   └── app/
│       ├── _layout.tsx
│       ├── index.tsx
│       │
│       └── (tabs)/
│           ├── _layout.tsx
│           ├── index.tsx
│           ├── tips.tsx
│           └── about.tsx
│
├── assets/
├── Output_Screens/
├── app.json
├── package.json
└── README.md
```

## 7. Installation and Setup

Create the Expo project:

```bash
npx create-expo-app HydrationReminder
```

Navigate into the project directory:

```bash
cd HydrationReminder
```

Install the notification package:

```bash
npx expo install expo-notifications
```

Start the development server:

```bash
npx expo start -c
```

## 8. Testing Instructions

1. Start the application using Expo.
2. Open the application on a physical device using Expo Go.
3. Allow notification permissions when prompted.
4. Navigate to the Reminder tab.
5. Set the reminder interval to 1 minute.
6. Enter a custom reminder message.
7. Tap **START REMINDERS**.
8. Navigate to the phone's home screen or another tab.
9. Observe the notification when it arrives.
10. Tap **STOP REMINDERS** to cancel scheduled notifications.

**Note:** The practical guide recommends testing on a physical device because notification UI and sounds may not work correctly on laboratory emulators.

## 9. Screenshots

Application output screenshots are included in the `Output_Screens` folder.

##

##
