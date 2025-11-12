import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  View,
} from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { ErrorModal } from '@/components/error-modal';
import { useAuth } from '@/contexts/auth-context';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { register } from '@/services/api';

/**
 * Pantalla de registro
 */
export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rut, setRut] = useState('');
  const [role, setRole] = useState('user');
  const [score, setScore] = useState<string>('0');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();
  const tintColor = useThemeColor({ light: '#0a7ea4', dark: '#fff' }, 'tint');
  const colorScheme = useColorScheme();
  const textColor = useThemeColor({}, 'text');
  const borderColor = colorScheme === 'dark' ? '#333' : '#ddd';
  const inputBackgroundColor = colorScheme === 'dark' ? '#1a1a1a' : '#f9f9f9';

  // Redirigir automáticamente cuando el usuario se autentica
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, router]);

  const handleRegister = async () => {
    const body = {
      username: username.trim(),
      password: password.trim(),
      rut: rut.trim(),
      role: role.trim(),
      score: parseInt(score.trim()),
    };
    if (!body.username || !body.password || !body.rut || !body.role || !body.score) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await register(body);
      if (!response.success) {
        setError(response.data as string);
        return;
      }
      router.replace('/login');
    } catch (err: any) {
      setError(err.message || 'Error registering user');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await login(username.trim(), password);

      if (!result.success) {
        setError(result.error || 'Invalid credentials');
      }
    } catch (err: any) {
      setError(err.message || 'Error logging in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Sign Up
        </ThemedText>

        <ThemedText style={styles.subtitle}>
          Enter your information to sign up
        </ThemedText>

        <ThemedView style={styles.form}>
          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.label}>Rut</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: textColor,
                },
              ]}
              placeholder="Rut"
              placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
              value={rut}
              onChangeText={setRut}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.label}>Role</ThemedText>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Pressable
                style={[
                  styles.roleButton,
                  role === 'user' && styles.roleButtonSelected,
                  { flex: 1, marginRight: 8 },
                ]}
                onPress={() => setRole('user')}
                disabled={isLoading}
              >
                <ThemedText style={styles.roleButtonText}>User</ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.roleButton,
                  role === 'admin' && styles.roleButtonSelected,
                  { flex: 1 }
                ]}
                onPress={() => setRole('admin')}
                disabled={isLoading}
              >
                <ThemedText style={styles.roleButtonText}>Admin</ThemedText>
              </Pressable>
            </View>
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.label}>Username</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: textColor,
                },
              ]}
              placeholder="Username"
              placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
              onSubmitEditing={handleRegister}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.label}>Password</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: textColor,
                },
              ]}
              placeholder="Password"
              placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
              onSubmitEditing={handleLogin}
            />
          </ThemedView>

          <ThemedView style={styles.inputContainer}>
            <ThemedText style={styles.label}>Score</ThemedText>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: inputBackgroundColor,
                  borderColor,
                  color: textColor,
                },
              ]}
              placeholder="0 to 100"
              placeholderTextColor={colorScheme === 'dark' ? '#666' : '#999'}
              value={score}
              onChangeText={setScore}
              keyboardType="numeric"
              editable={!isLoading}
            />
          </ThemedView>

          <Pressable
            style={[
              styles.button,
              { backgroundColor: tintColor },
              isLoading && styles.buttonDisabled,
            ]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={styles.buttonText}>Register</ThemedText>
            )}
          </Pressable>
        </ThemedView>
      </ThemedView>

      <ErrorModal
        visible={!!error}
        message={error || ''}
        onClose={() => setError(null)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 32,
    opacity: 0.7,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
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
  roleButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  roleButtonSelected: {
    backgroundColor: '#0a7ea4',
    color: '#fff',
  },
  roleButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
});
