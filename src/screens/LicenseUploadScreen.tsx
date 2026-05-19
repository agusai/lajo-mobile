import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { api } from '../api/client';

export default function LicenseUploadScreen({ navigation }: any) {
  const [verified, setVerified] = useState(false);
  const [licenseUri, setLicenseUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadLicense = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.7
    });

    if (result.canceled) {
      return;
    }

    setLoading(true);

    try {
      const image = result.assets[0];
      setLicenseUri(image.uri);

      const response = await api.post('/licenses/verify', {
        image: image.base64
      });

      setVerified(response.data?.valid ?? true);
      Alert.alert('License Upload', 'License verification completed.');
    } catch (error) {
      Alert.alert('Upload failed', 'Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upload Your License</Text>
      <Text style={styles.description}>
        Please choose a photo of your license to verify your rental eligibility.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={uploadLicense}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Uploading...' : 'Select License'}
        </Text>
      </TouchableOpacity>

      {licenseUri && (
        <Text style={styles.status}>
          {verified ? 'License verified' : 'License selected, pending verification.'}
        </Text>
      )}

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>
          Back
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#f8fafc'
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    color: '#111827'
  },
  description: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 24
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700'
  },
  secondaryButton: {
    backgroundColor: '#e2e8f0'
  },
  secondaryButtonText: {
    color: '#1f2937'
  },
  status: {
    marginTop: 16,
    fontSize: 16,
    color: '#334155'
  }
});