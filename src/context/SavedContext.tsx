import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

// Chave do AsyncStorage
const SAVED_TUTORIALS_KEY = '@meuApp:savedTutorials';

// --- Definição dos Tipos ---
interface SavedContextData {
  savedIds: string[]; // Um array de IDs
  isSaved: (id: string) => boolean; // Função para checar se um ID está salvo
  toggleSave: (id: string) => Promise<void>; // Função para salvar/remover
}

// --- Criação do Contexto ---
const SavedContext = createContext<SavedContextData | null>(null);

// --- Criação do Provedor ---
export const SavedProvider = ({ children }: { children: React.ReactNode }) => {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Carregar IDs do AsyncStorage na inicialização
  useEffect(() => {
    const carregarSalvos = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(SAVED_TUTORIALS_KEY);
        const ids = jsonValue != null ? JSON.parse(jsonValue) : [];
        setSavedIds(ids);
      } catch (error) {
        console.error('Erro ao carregar tutoriais salvos:', error);
      } finally {
        setIsLoading(false);
      }
    };
    carregarSalvos();
  }, []);

  // 2. Função para checar se um ID está salvo
  const isSaved = (id: string) => {
    return savedIds.includes(id);
  };

  // 3. Função para salvar ou remover um ID
  const toggleSave = async (id: string) => {
    try {
      // Clona o array atual
      const currentIds = [...savedIds];
      const idIndex = currentIds.indexOf(id);
      
      let newIds = [];
      if (idIndex > -1) {
        // Já está salvo? Remove.
        currentIds.splice(idIndex, 1);
        newIds = currentIds;
      } else {
        // Não está salvo? Adiciona.
        newIds = [...currentIds, id];
      }

      // Atualiza o estado
      setSavedIds(newIds);
      // Atualiza o AsyncStorage
      const jsonValue = JSON.stringify(newIds);
      await AsyncStorage.setItem(SAVED_TUTORIALS_KEY, jsonValue);

    } catch (error) {
      console.error('Erro ao salvar tutorial:', error);
      Alert.alert('Erro', 'Não foi possível salvar o tutorial.');
    }
  };

  // Não renderiza nada até carregar os dados
  if (isLoading) {
    return null; // Ou um <ActivityIndicator />
  }

  return (
    <SavedContext.Provider value={{ savedIds, isSaved, toggleSave }}>
      {children}
    </SavedContext.Provider>
  );
};

// --- Hook customizado ---
export const useSaved = () => {
  const context = useContext(SavedContext);
  if (!context) {
    throw new Error('useSaved deve ser usado dentro de um SavedProvider');
  }
  return context;
};