
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://d7837e65b8d4.ngrok-free.app';

interface ApiResponse<T> {
  success: boolean;
  data: T | string;
}

export async function login(username: string, password: string): Promise<ApiResponse<{ token: string }>> {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        data: typeof data.data === 'string' ? data.data : 'Error de autenticación',
      };
    }

    return data;
  } catch (error: any) {
    throw new Error(error.message || 'Error al conectar con el servidor');
  }
}

export async function getAuthToken(): Promise<string | null> {
  try {
    const { getItemAsync } = await import('expo-secure-store');
    return await getItemAsync('auth_token');
  } catch {
    return null;
  }
}

export async function getScore(rut: string): Promise<ApiResponse<{ score: number }>> {
  try {
    const response = await fetch(`${API_BASE_URL}/score?rut=${rut}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${await getAuthToken()}`,
      },
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        success: false,
        data: typeof data.data === 'string' ? data.data : 'Error al obtener el score',
      };
    }
    return data;
  } catch (error: any) {
    throw new Error(error.message || 'Error al conectar con el servidor');
  }
}

export async function register(body: { username: string, password: string, rut: string, role: string, score: number }): Promise<ApiResponse<{ message: string }>> {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) {
      return {
        success: false,
        data: typeof data.data === 'string' ? data.data : 'Error al registrar el usuario',
      };
    }
    return data;
  }
  catch (error: any) {
    throw new Error(error.message || 'Error al conectar con el servidor');
  }
}