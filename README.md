# Travel Diary App (Expo SDK 54)

A React Native + TypeScript travel diary app built with Expo SDK 54 for iOS compatibility.

## Features

- Home screen with FlatList of saved travel entries
- Each saved entry shows photo, detected address, and remove button
- Empty-state text: `No Entries yet`
- Add Travel Entry screen
- Take a photo or choose one from the photo library
- Automatically gets current address using reverse geocoding
- Saves entries with AsyncStorage
- Sends a local push notification after save
- Draft entry clears when the user goes back without saving
- Dark mode / light mode toggle
- TypeScript + validation + organized folder structure

## Install

```bash
npm install
npx expo start
```

## Recommended create command

```bash
npx create-expo-app device-features-react-native --template
```

Then replace the generated files with the files from this project.

## Required packages

```bash
npx expo install expo-image-picker expo-location expo-notifications expo-constants expo-status-bar react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
npm install @react-navigation/native @react-navigation/native-stack
```

## Notes for iOS

- Test on a real iPhone because camera and notification behavior is limited in simulators.
- Local notifications require permission from the device.
- Reverse geocoding depends on the device location service being enabled.
- If you build with EAS, replace the placeholder `projectId` in `app.json`.

## GitHub repository name

Use this exact repository name:

```bash
device-features-react-native
```
