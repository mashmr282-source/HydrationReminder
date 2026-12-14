
import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
} from 'react-native';

export default function ReminderTab() {
  const [isReminding, setIsReminding] = useState(false);
  const [message, setMessage] = useState(
    'Time to drink a glass of water!'
  );
  const [intervalMinutes, setIntervalMinutes] = useState(1);

  // Request notification permissions on mount
  useEffect(() => {
    async function requestPermissions() {
      const { status } =
        await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permission required',
          'We need notifications to remind you to drink water!'
        );
      }
    }

    requestPermissions();
  }, []);

  // Schedule a notification
  async function scheduleReminder() {
    const { status } =
      await Notifications.requestPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Permission required',
        'Please allow notifications to start reminders.'
      );
      return;
    }

    if (!message.trim()) {
      Alert.alert(
        'Message required',
        'Please enter a reminder message.'
      );
      return;
    }

    if (!Number.isFinite(intervalMinutes) || intervalMinutes < 1) {
      Alert.alert(
        'Invalid interval',
        'Please enter an interval of at least 1 minute.'
      );
      return;
    }

    // Clear old notifications first
    await Notifications.cancelAllScheduledNotificationsAsync();

    // Schedule the new repeating notification
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '💧 Hydration Alert',
        body: message,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: intervalMinutes * 60,
        repeats: true,
      },
    });

    setIsReminding(true);

    Alert.alert(
      'Set!',
      `Reminding you every ${intervalMinutes} minutes.`
    );
  }

  // Stop reminders
  async function stopReminder() {
    await Notifications.cancelAllScheduledNotificationsAsync();

    setIsReminding(false);

    Alert.alert(
      'Stopped',
      'Reminders cancelled.'
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.emoji}>🥤</Text>

        <Text style={styles.heading}>
          Add a Custom Message
        </Text>

        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder="Enter your reminder message"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.heading}>
          Set Interval (minutes)
        </Text>

        <TextInput
          style={styles.input}
          value={intervalMinutes.toString()}
          onChangeText={(text) => {
            const number = parseInt(text, 10);
            setIntervalMinutes(
              Number.isNaN(number) ? 0 : number
            );
          }}
          keyboardType="numeric"
          placeholder="Enter minutes"
          placeholderTextColor="#94A3B8"
        />

        <Text style={styles.status}>
          Status: {isReminding ? 'Active 🟢' : 'Inactive 🔴'}
        </Text>

        <View style={styles.button}>
          <Button
            title="START REMINDERS"
            color="#0EA5E9"
            onPress={scheduleReminder}
          />
        </View>

        <View style={styles.space} />

        <View style={styles.button}>
          <Button
            title="STOP REMINDERS"
            color="#EF4444"
            onPress={stopReminder}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#DDF7FA',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    alignItems: 'center',
    width: '100%',
  },

  emoji: {
    fontSize: 85,
    marginBottom: 25,
  },

  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#075B61',
    marginBottom: 10,
    marginTop: 15,
  },

  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CDE7E9',
    borderRadius: 8,
    padding: 13,
    fontSize: 15,
    color: '#1E293B',
  },

  status: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#075B61',
    marginTop: 25,
    marginBottom: 20,
  },

  button: {
    width: '85%',
  },

  space: {
    height: 12,
  },
});
