import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Keyboard, Alert, Pressable, ActivityIndicator } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { getScore } from '@/services/api';
import { useThemeColor } from '@/hooks/use-theme-color';

export function ScoreCardView() {
  const [rut, setRut] = useState('');
  const [score, setScore] = useState<number|null>(null);
  const [loading, setLoading] = useState(false);
  const tintColor = useThemeColor({ light: '#0a7ea4', dark: '#fff' }, 'tint');
  const fetchScore = async (rutValue: string) => {
    setLoading(true);
    setScore(null);
    Keyboard.dismiss();
    const response = await getScore(rutValue);
    console.log('response', response);
    if (response.success) {
      setScore(response.data.score as number);
    } else {
      Alert.alert(response.data as string);
    }
    setLoading(false);
  };

  const isRutValid = (value: string) => {
    return /^[0-9]+[-‐]{1}[0-9kK]{1}$/.test(value.trim());
  };

  const handleCheckScore = () => {
    if (!rut.trim()) {
      Alert.alert('Please enter a RUT.');
      return;
    }
    if (!isRutValid(rut)) {
      Alert.alert('The RUT entered is not valid (e.g.: 12345678-9)');
      return;
    }
    fetchScore(rut);
  };

  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle" style={styles.label}>
        Check your Score by RUT
      </ThemedText>
      <TextInput
        style={styles.input}
        placeholder="e.g.: 12345678-9"
        value={rut}
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={12}
        onChangeText={setRut}
        keyboardType="default"
        editable={!loading}
      />
      <Pressable
            style={[
              styles.button,
              { backgroundColor: tintColor },
              loading && styles.buttonDisabled,
            ]}
            onPress={handleCheckScore}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={styles.buttonText}>Check</ThemedText>
            )}
          </Pressable>

      {score !== null && (
        <View style={styles.scoreContainer}>
          <ThemedText type="title" style={styles.score}>
            {score} Pts
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(220,220,220,0.15)',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    gap: 10
  },
  label: {
    marginBottom: 8,
    fontSize: 18,
    textAlign: 'center'
  },
  input: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 17,
    backgroundColor: 'white',
    marginBottom: 10,
  },
  scoreContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  result: {
    marginBottom: 2,
    fontSize: 16,
  },
  score: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 32
  },
  button: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});


