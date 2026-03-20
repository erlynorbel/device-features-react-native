import React, { useEffect, useLayoutEffect, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';

import { RootStackParamList } from '../types/navigation';
import { DraftEntry } from '../types/entry';
import { useAppColors } from '../hooks/useAppColors';
import PrimaryButton from '../components/PrimaryButton';
import { requestCameraPermission, requestLocationPermission, requestMediaLibraryPermission, requestNotificationPermission } from '../services/permissions';
import { getCurrentAddress } from '../services/location';
import { useEntries } from '../context/EntryContext';
import { createId } from '../utils/createId';
import { isNonEmptyString, isValidImageUri } from '../utils/validation';
import { sendSaveNotification } from '../services/notifications';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTravelEntry'>;

const initialDraft: DraftEntry = {
  imageUri: '',
  address: '',
};

export default function AddTravelEntryScreen({ navigation }: Props) {
  const colors = useAppColors();
  const { addEntry } = useEntries();
  const [draft, setDraft] = useState<DraftEntry>(initialDraft);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);

  useEffect(() => {
    return () => {
      setDraft(initialDraft);
    };
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerBackTitle: 'Home',
    });
  }, [navigation]);

  const loadAddress = async () => {
    const hasLocationPermission = await requestLocationPermission();
    if (!hasLocationPermission) {
      Alert.alert('Permission required', 'Location permission is required to detect your current address.');
      return;
    }

    setIsLoadingAddress(true);
    try {
      const address = await getCurrentAddress();
      setDraft((currentDraft) => ({ ...currentDraft, address }));
    } catch {
      Alert.alert('Location error', 'Unable to fetch your current address right now.');
      setDraft((currentDraft) => ({ ...currentDraft, address: 'Address not available' }));
    } finally {
      setIsLoadingAddress(false);
    }
  };

  const handleTakePhoto = async () => {
    const hasCameraPermission = await requestCameraPermission();
    if (!hasCameraPermission) {
      Alert.alert('Permission required', 'Camera permission is required to take a picture.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: true,
    });

    if (result.canceled || !result.assets.length) {
      return;
    }

    setDraft((currentDraft) => ({
      ...currentDraft,
      imageUri: result.assets[0].uri,
      address: '',
    }));

    await loadAddress();
  };

  const handlePickImage = async () => {
    const hasMediaPermission = await requestMediaLibraryPermission();
    if (!hasMediaPermission) {
      Alert.alert('Permission required', 'Photo library permission is required to select a picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
      allowsEditing: true,
      selectionLimit: 1,
    });

    if (result.canceled || !result.assets.length) {
      return;
    }

    setDraft((currentDraft) => ({
      ...currentDraft,
      imageUri: result.assets[0].uri,
      address: '',
    }));

    await loadAddress();
  };

  const clearDraftAndGoBack = () => {
    setDraft(initialDraft);
    navigation.goBack();
  };

  const handleSave = async () => {
    const hasImage = isValidImageUri(draft.imageUri);
    const hasAddress = isNonEmptyString(draft.address);

    if (!hasImage) {
      Alert.alert('Validation error', 'Please take or select a photo before saving.');
      return;
    }

    if (!hasAddress) {
      Alert.alert('Validation error', 'Address is still missing. Please try again.');
      return;
    }

    setIsSaving(true);
    try {
      const hasNotificationPermission = await requestNotificationPermission();

      await addEntry({
        id: createId(),
        imageUri: draft.imageUri,
        address: draft.address,
        createdAt: new Date().toISOString(),
      });

      if (hasNotificationPermission) {
        await sendSaveNotification();
      }

      setDraft(initialDraft);
      navigation.goBack();
    } catch {
      Alert.alert('Save error', 'Unable to save your travel entry right now.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}> 
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
          <Text style={[styles.title, { color: colors.text }]}>Add a new memory</Text>
          <Text style={[styles.subtitle, { color: colors.subtext }]}>Take or choose a photo, then save it with your current address.</Text>

          {draft.imageUri ? (
            <Image source={{ uri: draft.imageUri }} style={styles.imagePreview} />
          ) : (
            <View style={[styles.emptyImage, { borderColor: colors.border }]}> 
              <Text style={[styles.emptyImageText, { color: colors.placeholder }]}>No image selected</Text>
            </View>
          )}

          <View style={styles.buttonGroup}>
            <PrimaryButton title="Take Picture" onPress={() => void handleTakePhoto()} />
            <PrimaryButton title="Select Picture" onPress={() => void handlePickImage()} variant="secondary" />
          </View>

          <View style={[styles.addressBox, { borderColor: colors.border }]}> 
            <Text style={[styles.addressLabel, { color: colors.subtext }]}>Detected address</Text>
            <Text style={[styles.addressValue, { color: colors.text }]}> 
              {isLoadingAddress ? 'Getting your current address...' : draft.address || 'Address will appear after selecting a photo.'}
            </Text>
          </View>

          <View style={styles.bottomGroup}>
            <PrimaryButton title="Save Entry" onPress={() => void handleSave()} loading={isSaving} />
            <PrimaryButton title="Back Without Saving" onPress={clearDraftAndGoBack} variant="danger" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    gap: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  imagePreview: {
    width: '100%',
    height: 280,
    borderRadius: 14,
  },
  emptyImage: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
  },
  emptyImageText: {
    fontSize: 15,
    fontWeight: '600',
  },
  buttonGroup: {
    gap: 10,
  },
  addressBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 6,
  },
  addressLabel: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
  },
  addressValue: {
    fontSize: 15,
    lineHeight: 21,
  },
  bottomGroup: {
    gap: 10,
  },
});
