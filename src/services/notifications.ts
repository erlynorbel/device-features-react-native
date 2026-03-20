import * as Notifications from 'expo-notifications';

export async function sendSaveNotification(): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Travel entry saved',
      body: 'Your travel diary entry was saved successfully.',
      sound: 'default',
    },
    trigger: null,
  });
}
