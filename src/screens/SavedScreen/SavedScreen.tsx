import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './SavedScreen.styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { TUTORIAL_DATA, TutorialItem } from '../../data/TutorialData';
import { useSaved } from '../../context/SavedContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainAppStackParamList } from '../../navigation/types';
import AppText from '../../components/AppText';
import LinearGradient from 'react-native-linear-gradient';


// Tipagem das Props
type Props = NativeStackScreenProps<MainAppStackParamList, 'MainTabs'>;

function SavedScreen({ navigation }: Props) {
  const { savedIds } = useSaved(); // Pega o array de IDs salvos

  // Filtra a lista principal de tutoriais para conter apenas os IDs salvos
  const savedTutorials = TUTORIAL_DATA.filter(item =>
    savedIds.includes(item.id)
  );

  // Navega para o detalhe
  const handleCardPress = (id: string, title: string) => {
    navigation.navigate('CardDetail', {
      tutorialId: id,
      tutorialTitle: `Desenho de ${title}`,
    });
  };

  // Componente de renderização do Card
  const renderCard = ({ item }: { item: TutorialItem }) => (
    <TouchableOpacity
      style={styles.cardContainer}
      onPress={() => handleCardPress(item.id, item.title)}
    >
      <Image source={item.image} style={styles.cardImage} />
      <AppText weight='regular' style={styles.cardTitle}>{item.title}</AppText>
    </TouchableOpacity>
  );

  // Componente para quando a lista estiver vazia
  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Icon name="bookmark-outline" size={80} color="#B0B0C0" />
      <AppText weight='regular' style={styles.emptyText}>
        Você ainda não salvou nenhum tutorial.
      </AppText>
      <AppText weight='regular' style={styles.emptyText}>
        Clique no ícone de salvar em um tutorial para vê-lo aqui!
      </AppText>
    </View>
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
          <AppText weight='bold' style={styles.headerTitle}>Tutoriais Salvos</AppText>

          <FlatList
            data={savedTutorials}
            renderItem={renderCard}
            keyExtractor={(item) => item.id}
            numColumns={2}
            style={styles.gridList}
            ListEmptyComponent={renderEmptyList} // Mostra isso se a lista estiver vazia
            contentContainerStyle={savedTutorials.length === 0 ? { flex: 1 } : {}}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SavedScreen;