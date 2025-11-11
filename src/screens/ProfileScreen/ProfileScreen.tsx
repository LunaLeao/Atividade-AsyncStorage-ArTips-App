import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './ProfileScreen.styles';

// 1. Importar o hook do AuthContext
import { useAuth } from '../../context/AuthContext';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainAppStackParamList } from '../../navigation/types';
import AppText from '../../components/AppText';
import LinearGradient from 'react-native-linear-gradient';

type Props = NativeStackScreenProps<MainAppStackParamList, 'MainTabs'>;

function ProfileScreen({ navigation }: Props) {
  // 2. Pegar os dados e funções do Contexto
  const { userData, updateUser, logout } = useAuth();

  // 3. Criar estados locais para os inputs
  // Iniciamos os inputs com os dados do usuário
  const [email, setEmail] = useState(userData?.email || '');
  const [pass, setPass] = useState(userData?.pass || '');

  // 4. Função para o botão Salvar
  const handleUpdate = () => {
    // Validação simples
    if (email.trim() === '' || pass.trim() === '') {
      Alert.alert('Erro', 'Email e senha não podem estar vazios.');
      return;
    }

    updateUser(email, pass);
  };

  // 5. Função para o botão Logout
  const handleLogout = () => {
    // A função logout do AuthContext vai apagar o token
    // e o RootNavigator vai automaticamente levar para a tela de Login.
    logout();
  };

  return (
    <LinearGradient
      colors={['#1E0A37', '#0F0B15']}
      style={styles.gradient}
      start={{ x: 0.8, y: 1.5 }}
      end={{ x: 0.2, y: 0 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.container}>

            <AppText weight='bold' style={styles.headerTitle}>Editar Perfil</AppText>

            <AppText weight='regular' style={styles.label}>Editar Email</AppText>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <AppText weight='regular' style={styles.label}>Editar Senha</AppText>
            <TextInput
              style={styles.input}
              value={pass}
              onChangeText={setPass}
              secureTextEntry
              autoCapitalize="none"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleUpdate}
            >
              <Text style={styles.saveButtonText}>Salvar Informações</Text>
            </TouchableOpacity>

            <View style={styles.spacer} />

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={handleLogout}
            >
              <AppText weight='bold' style={styles.logoutButtonText}>Logout</AppText>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ProfileScreen;