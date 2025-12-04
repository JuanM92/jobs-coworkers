import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { User } from '../types/auth';
import SERVER from '../config/config';

const AUTH_STORAGE_KEY = '@auth_user';
const API_BASE_URL = SERVER;

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (phone: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      });
      const info = await response.text();
      console.log(info);
      let result: any = {};
      let isJson = false;
      try {
        if (info.trim() !== '') {
          result = JSON.parse(info);
          isJson = true;
        }
      } catch (e) {
        console.warn('Respuesta no es JSON');
      }
      if (result.error) {
        console.warn('Error del servidor:', result.error);
        return false;
      }
      if (!response.ok) {
        console.warn('Login failed');
        return false;
      }
      const { user: userData } = result;
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      setUser(userData);
      return true;
    } catch (error) {
      console.error('Network/login error:', error);
      return false;
    }
  }, []);

  const register = useCallback(async (userData: {
  name: string;
  phone: string;
  password: string;
  email?: string;
  address?: string;
  specialty?: string;
  photo: string;
}): Promise<boolean> => {
  try {
    const formData = new FormData();
    formData.append('name', userData.name);
    formData.append('phone', userData.phone);
    formData.append('password', userData.password);
    if (userData.email) formData.append('email', userData.email);
    if (userData.address) formData.append('address', userData.address);
    if (userData.specialty) formData.append('specialty', userData.specialty);
    if (userData.photo) {
      const fileName = `user_${Date.now()}.jpg`;
      const file = {
        uri: userData.photo,
        name: fileName,
        type: 'image/jpeg',
      };
      formData.append('photo', file as any);
    }
    const response = await fetch(`${API_BASE_URL}/api/register`, {
      method: 'POST',
      body: formData,
    });
    const textResponse = await response.text();
    console.log(textResponse);
    let result: any = {};
    let isJson = false;
    try {
      if (textResponse.trim() !== '') {
        result = JSON.parse(textResponse);
        isJson = true;
      }
    } catch (e) {
      console.warn('Respuesta no es JSON:', textResponse.substring(0, 200));
    }
    if (!response.ok) {
      console.warn('Registro falló');
      return false;
    }
    if (result.error) {
      console.warn('Error del servidor:', result.error);
      return false;
    }
    if(result.message) {
      console.log(result.message);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error en registro:', error);
    return false;
  }
}, []);

  const logout = useCallback(async () => {
    try {
      await AsyncStorage.clear();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, []);

  return useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );
});