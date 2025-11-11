import { NavigatorScreenParams } from '@react-navigation/native';

// --- Tipos para o App Logado (MainApp) ---

// Define os parâmetros para o CardDetail
// Usa um ID para buscar os passos
type CardDetailParams = {
  tutorialId: string;
  tutorialTitle: string;
};

// Define o Stack principal do app
export type MainAppStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>; // Aninha as abas
  CardDetail: CardDetailParams; // A tela de detalhes do card
};

// Define as abas inferiores
export type MainTabParamList = {
  Home: undefined;
  Salvos: undefined;
  Perfil: undefined;
};