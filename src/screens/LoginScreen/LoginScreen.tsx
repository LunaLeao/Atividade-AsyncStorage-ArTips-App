import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Alert } from 'react-native';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Image, ImageBackground } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import styles from './LoginScreen.styles';
import AppText from '../../components/AppText';

function LoginScreen(){

  const imgLogin = require('../../../assets/fundoLogin.jpg');
  const Logo = require('../../../assets/Logo.png')

  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const { login } = useAuth();

  const handleLogin = async () => {
    if (email && pass) {
      await login(email, pass);
    } else {
      Alert.alert('Por favor, preencha os campos de Email e Senha');
    }
  };

  return (
    <ImageBackground
      source={imgLogin}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <SafeAreaProvider style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
          >
            <Image
              source={Logo}
              style={styles.logo}
            />

            <AppText weight="bold" style={styles.title}>
              Tutoriais de Desenhos
            </AppText>

            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}>

              <View style={styles.formContainer}>

                <View>
                  <AppText style={styles.titleLogin}>LOGIN</AppText>
                </View>

                <TextInput
                  style={styles.input}
                  placeholder="Insira seu Email"
                  placeholderTextColor="#625276"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Insira sua Senha"
                  placeholderTextColor="#625276"
                  value={pass}
                  onChangeText={setPass}
                  secureTextEntry
                />

                <TouchableOpacity
                  style={styles.button}
                  onPress={handleLogin}
                >
                  <AppText style={styles.buttonText}>ENTRAR</AppText>
                </TouchableOpacity>

              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaProvider>
      </View>
    </ImageBackground >
  );
};

export default LoginScreen;