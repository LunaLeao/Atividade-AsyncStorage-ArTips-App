import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './HomeScreen.styles';
import { TUTORIAL_DATA, TutorialItem } from '../../data/TutorialData';
import LinearGradient from 'react-native-linear-gradient';
import AppText from '../../components/AppText';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainAppStackParamList } from '../../navigation/types';


// --- Tipagem das Props de Navegação ---
type Props = NativeStackScreenProps<MainAppStackParamList, 'MainTabs'>;

// --- O Componente da Tela ---
function HomeScreen({ navigation }: Props){

  // Função para navegar para o detalhe
  const handleCardPress = (id: string, title: string) => {
    navigation.navigate('CardDetail', {
      tutorialId: id,
      tutorialTitle: `Desenho de ${title}`,
    });
  };

  // Componente para renderizar cada Card
  const renderCard = ({ item }: { item: TutorialItem }) => (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => handleCardPress(item.id, item.title)}
    >
      <Image source={item.image} style={styles.cardImage} />
      <AppText weight='regular' style={styles.cardTitle}>{item.title}</AppText>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#1E0A37', '#0F0B15']}
      style={styles.gradient}
      start={{ x: 0.8, y: 1.5 }}
      end={{ x: 0.2, y: 0 }}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>

          <AppText weight="bold" style={styles.headerTitle}>
            Desenhos
          </AppText>

          <View style={styles.bannerContainer}>
            <AppText weight='bold' style={styles.bannerText}>
              Escolha um tutorial e comece a desenhar!
            </AppText>
          </View>

          <FlatList
            data={TUTORIAL_DATA}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            style={styles.gridList}
          />

        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeScreen;