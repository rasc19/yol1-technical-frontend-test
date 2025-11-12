import { Redirect } from 'expo-router';
import { useAuth } from '@/contexts/auth-context';
import { ActivityIndicator } from 'react-native';
import { ThemedView } from '@/components/themed-view';

/**
 * Pantalla índice que redirige según el estado de autenticación
 */
export default function Index() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/login" />;
}

