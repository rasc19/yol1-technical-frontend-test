import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { login as apiLogin } from '@/services/api';

interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'auth_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar token al iniciar la app
  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    try {
      const storedToken = await SecureStore.getItemAsync(TOKEN_KEY);
      if (storedToken) {
        setToken(storedToken);
      }
    } catch (error) {
      console.error('Error al cargar el token:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await apiLogin(username, password);
      console.log('response', response);
      
      if (response.success && response.data) {
        // El backend devuelve { success: true, data: { token: "..." } }
        const token = typeof response.data === 'object' && 'token' in response.data 
          ? (response.data as { token: string }).token 
          : null;
        
        if (token) {
          await SecureStore.setItemAsync(TOKEN_KEY, token);
          setToken(token);
          console.log('Token guardado y estado actualizado');
          return { success: true };
        } else {
          return { success: false, error: 'Token no recibido del servidor' };
        }
      } else {
        const errorMessage = typeof response.data === 'string' 
          ? response.data 
          : 'Error de autenticación';
        return { success: false, error: errorMessage };
      }
    } catch (error: any) {
      const errorMessage = error?.message || 'Error al conectar con el servidor';
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      setToken(null);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        token,
        login,
        logout,
        isLoading,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}

