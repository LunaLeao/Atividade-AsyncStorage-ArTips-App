import React, { createContext, useState, useEffect, useContext } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1. Definição das Chaves
const TOKEN_KEY = '@meuApp:userToken';
const USER_DATA_KEY = '@meuApp:userData';

// 2. Definição dos Tipos
interface UserData {
  email: string;
  pass: string; 
}

interface AuthContextData {
  userToken: string | null;
  userData: UserData | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (novoEmail: string, novaSenha: string) => Promise<void>;
}

// 3. Dados fixos iniciais
const FIXED_USER: UserData = {
  email: 'lunaleao.maria@gmail.com',
  pass: 'Lu150206@',
};

// 4. Criação do Contexto
const AuthContext = createContext<AuthContextData | null>(null);

// 5. Criação do Provedor
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 5. Função para carregar dados
  useEffect(() => {
    const carregarDados = async () => {
      try {
        const dados = await AsyncStorage.multiGet([TOKEN_KEY, USER_DATA_KEY]);
        const tokenSalvo = dados[0][1];
        const dadosSalvos = dados[1][1];

        if (tokenSalvo) {
          setUserToken(tokenSalvo);
        }

        if (dadosSalvos) {
          setUserData(JSON.parse(dadosSalvos));
        } else {
          await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify(FIXED_USER));
          setUserData(FIXED_USER);
        }
      } catch (error) {
        console.error('Erro ao carregar dados do AsyncStorage:', error);
      } finally {
        setIsLoading(false);
      }
    };

    carregarDados();
  }, []);

  // 6. Função de Login
  const login = async (email: string, pass: string) => { 
    const dadosSalvos = await AsyncStorage.getItem(USER_DATA_KEY);
    const usuarioAtual: UserData | null = dadosSalvos ? JSON.parse(dadosSalvos) : null;

    if (usuarioAtual && email === usuarioAtual.email && pass === usuarioAtual.pass) {
      try {
        const token = 'simulacao-token-123';
        await AsyncStorage.setItem(TOKEN_KEY, token);
        setUserToken(token);
      } catch (error) {
        console.error('Erro ao salvar o token:', error);
      }
    } else {
      Alert.alert('Erro', 'Email ou senha incorretos!'); 
    }
  };

  // 7. Função de Logout
  const logout = async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
      setUserToken(null);
    } catch (error) {
      console.error('Erro ao remover o token:', error);
    }
  };

  // 8. Função para editar Perfil
  const updateUser = async (novoEmail: string, novaSenha: string) => { 
    const novosDados: UserData = { email: novoEmail, pass: novaSenha };
    try {
      const jsonValue = JSON.stringify(novosDados);
      await AsyncStorage.setItem(USER_DATA_KEY, jsonValue);
      setUserData(novosDados);
      // <--- CORREÇÃO 2: Usar Alert.alert()
      Alert.alert('Sucesso', 'Perfil atualizado!');
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o perfil.');
    }
  };

  // 9. Disponibiliza os valores
  return (
    <AuthContext.Provider value={{ userToken, userData, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// 10. Hook customizado
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};