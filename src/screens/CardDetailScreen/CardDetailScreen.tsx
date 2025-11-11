import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { useSaved } from '../../context/SavedContext';
import styles from './CardDetailScreen.styles';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainAppStackParamList } from '../../navigation/types';
import LinearGradient from 'react-native-linear-gradient';
import AppText from '../../components/AppText';

// Define a "forma" de um único passo
interface TutorialStep {
  stepNumber: number;
  description: string;
  image: ImageSourcePropType;
}

// Define a "forma" do tutorial completo
interface TutorialData {
  steps: TutorialStep[];
}

//Banco de Dados Mock
// A chave é o 'tutorialId' que vem da HomeScreen
const TUTORIALS_DATABASE: { [key: string]: TutorialData } = {
  '1': {
    steps: [
      {
        stepNumber: 1,
        description: 'Faça um círculo para delimitar o tamanho das pétalas e outro menor do lado de dentro para definir o centro da flor, no caso o ponto de partida de todas as pétalas.',
        image: require('../../../assets/flor/flor_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Com traços simples, defina a direção que as pétalas tomarão, saindo sempre do centro.',
        image: require('../../../assets/flor/flor_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Comece com a primeira pétala, normalmente é aquela que fica mais amostra.',
        image: require('../../../assets/flor/flor_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Desenhe a segunda pétala, respeitando a perpectiva e profundidade do desenho.',
        image: require('../../../assets/flor/flor_passo4.jpg'),
      },
      {
        stepNumber: 5,
        description: 'Repita o processo com a terceira pétala.',
        image: require('../../../assets/flor/flor_passo5.jpg'),
      },
      {
        stepNumber: 6,
        description: 'Saindo do centro da flor, desenhe os "cabinhos" que algumas flores possuem, porém fica a seu critério.',
        image: require('../../../assets/flor/flor_passo6.jpg'),
      },
      {
        stepNumber: 7,
        description: 'Continue a desenhar as pétalas.',
        image: require('../../../assets/flor/flor_passo7.jpg'),
      },
      {
        stepNumber: 8,
        description: 'nunca se esqueça da profundidade e perspectiva.',
        image: require('../../../assets/flor/flor_passo8.jpg'),
      },
      {
        stepNumber: 9,
        description: 'Do lado de fora do círculo maior, acrescente algumas folhas para enfeitar o caule da flor.',
        image: require('../../../assets/flor/flor_passo9.jpg'),
      },
      {
        stepNumber: 10,
        description: 'Finalize apagando o esboço e adicionando detalhes de cor, luz e sombra.',
        image: require('../../../assets/flor/flor_passo10.jpg'),
      },
    ],
  },

  '2': {
    steps: [
      {
        stepNumber: 1,
        description: 'Comece definido o formato e perspectiva do tronco e cabeça do gato.',
        image: require('../../../assets/gato/gato_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Acrescente o focinho e o início das patas, ou seja, a região que as liga ao tronco.',
        image: require('../../../assets/gato/gato_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Defina as orelhas e as patas traseiras, sempre respeitando a perspectiva. Também defina o lugar que os olhos devem ocupar.',
        image: require('../../../assets/gato/gato_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Acrescento o rabo e as patas dianteiras do bichano, e também é uma boa hora para começar o rosto.',
        image: require('../../../assets/gato/gato_passo4.jpg'),
      },
      {
        stepNumber: 5,
        description: 'Continue definindo todas as partes que deseja apresentar do felino, não esqueça de forcar na proporção e perspectiva.',
        image: require('../../../assets/gato/gato_passo5.jpg'),
      },
      {
        stepNumber: 6,
        description: 'Finalize com um traço mais forte, definindo os detalhes de pelo e bigode.',
        image: require('../../../assets/gato/gato_passo6.jpg'),
      },
    ],
  },

  '3': {
    steps: [
      {
        stepNumber: 1,
        description: 'Defina uma cor base para seu solo e preencha com ela todo o espaço que deseja ocupar.',
        image: require('../../../assets/paisagem/paisagem_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Defina os pontos de destaque com cores diferentes, mas que pertençam a mesma palheta. Defina aqueles pontos que serão mais claros ou escuros, respeitando a profundidade que deseja atribuir ao desenho.',
        image: require('../../../assets/paisagem/paisagem_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Adicione a grama, mas ATENÇÃO, não utilize traços retos, de a eles uma certa curvatura e atribua tamanhos diferentes, desenhando montinhos e alguns separados. Acrescente folhas caso seja de seu interesse.',
        image: require('../../../assets/paisagem/paisagem_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Capriche com detalhes de flores ou pequenos pontos que podem trazer mais vida e cor ao seu cenário.',
        image: require('../../../assets/paisagem/paisagem_passo4.jpg'),
      },
      {
        stepNumber: 5,
        description: 'Finalize com os detalhes que desejar.',
        image: require('../../../assets/paisagem/paisagem_passo5.jpg'),
      },
    ],
  },

  '4': {
    steps: [
      {
        stepNumber: 1,
        description: 'Comece com o formato que deseja atribuir à cabeça, defina a posição dos olhos e das sobrancelhas, o centro do rosto, as orelhas e a linha no topo que define o começo do couro cabeludo.',
        image: require('../../../assets/pessoa/pessoa_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Depois de ter todos os pontos demarcados, inicie com traços simples o formato e tamanho. Não se preocupe com traços perfeitos, faça existir primeiro para depois aperfeiçoá-lo.',
        image: require('../../../assets/pessoa/pessoa_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Após definir as proporções, agora é o momento de ir aperfeiçoando o traço para dar a esse rosto a expressão desejada, também adicione detalhes caso seja de seu agrado.',
        image: require('../../../assets/pessoa/pessoa_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Para finalizar, adione adornos e cabelo de sua preferência, respeitando sempre a perspectiva do início.',
        image: require('../../../assets/pessoa/pessoa_passo4.jpg'),
      },
    ],
  },

  '5': {
    steps: [
      {
        stepNumber: 1,
        description: 'Inicie definindo o formato do objeto, suas partes em que se divide, como por exemplo desse banco, a parte acolchoada e as pernas. Defina também a perspectiva que deseja apresentar o objeto.',
        image: require('../../../assets/objeto/objeto_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Agora atribua à primeira parte um formato mais apresentável, de realmente passe o que deseja que se torne. Lembre-se sempre de respeitar a perspectiva definida.',
        image: require('../../../assets/objeto/objeto_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Repita o processo com a(s) outra(s) parte(s), sempre respeitando a perpectiva definida.',
        image: require('../../../assets/objeto/objeto_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Por fim, finalize com um traço mais firme, que define o traço final, apagando o esboço e atribuindo com e, se desejar, sombra e luz.',
        image: require('../../../assets/objeto/objeto_passo4.jpg'),
      },
    ],
  },

  '6': {
    steps: [
      {
        stepNumber: 1,
        description: 'Comece definindo o formato, o tamanho e a localização das folhas, defina também a largura do tronco.',
        image: require('../../../assets/arvore/arvore_passo1.jpg'),
      },
      {
        stepNumber: 2,
        description: 'Agora, adicione os galhos principais, conectando o tronco à copa (folhas).',
        image: require('../../../assets/arvore/arvore_passo2.jpg'),
      },
      {
        stepNumber: 3,
        description: 'Detalhe a copa com hachuras para dar volume e sombra. Adicione galhos menores.',
        image: require('../../../assets/arvore/arvore_passo3.jpg'),
      },
      {
        stepNumber: 4,
        description: 'Finalize com a grama e sombras no chão para "assentar" a árvore no cenário.',
        image: require('../../../assets/arvore/arvore.jpg'),
      },
    ],
  },
};

// --- Tipagem das Props ---
type Props = NativeStackScreenProps<MainAppStackParamList, 'CardDetail'>;

function CardDetailScreen({ route, navigation }: Props){
  // 1. Receber parâmetros da rota
  const { tutorialId, tutorialTitle } = route.params;

  const { isSaved, toggleSave } = useSaved();

  // 2. Estados da tela
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const isBookmarked = isSaved(tutorialId);

  // 3. Lógica de dados
  // Busca os dados do tutorial (ou um array vazio se não achar)
  const tutorialData = TUTORIALS_DATABASE[tutorialId] || { steps: [] };
  const totalSteps = tutorialData.steps.length;

  const currentStep = tutorialData.steps[currentStepIndex];

  // 4. Lógica de Navegação dos Passos
  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  // Variáveis para desabilitar os botões
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === totalSteps - 1;

  // --- Renderização ---
  return (
    <LinearGradient
      colors={['#1E0A37', '#0F0B15']}
      style={styles.gradient}
      start={{ x: 0.8, y: 1.5 }}
      end={{ x: 0.2, y: 0 }}
    >
      <SafeAreaView style={styles.safeArea}>

        {/* 1. Cabeçalho Customizado */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.goBack()}
          >
            <Icon name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>

          <AppText weight='bold' style={styles.headerTitle}>{tutorialTitle}</AppText>

          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => toggleSave(tutorialId)}
          >
            <Icon
              name={isBookmarked ? "bookmark" : "bookmark-outline"}
              size={24}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* 2. Conteúdo (Passos) */}
        <View style={styles.contentContainer}>
          <AppText style={styles.stepCounter}>
            Passo {currentStep.stepNumber} de {totalSteps}
          </AppText>
          <AppText weight='regular' style={styles.description}>
            {currentStep.description}
          </AppText>
          <Image source={currentStep.image} style={styles.tutorialImage} resizeMode="contain" />
        </View>

        {/* 3. Footer (Botões de Navegação) */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[
              styles.navButton,
              styles.navButtonSecondary,
              isFirstStep && styles.navButtonDisabled
            ]}
            onPress={handlePrevious}
            disabled={isFirstStep}
          >
            <AppText style={[
              styles.navButtonText,
              isFirstStep && styles.navButtonTextDisabled
            ]}>
              Passo anterior
            </AppText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navButton,
              styles.navButtonPrimary,
              isLastStep && styles.navButtonDisabled
            ]}
            onPress={handleNext}
            disabled={isLastStep}
          >
            <AppText style={[
              styles.navButtonText,
              isLastStep && styles.navButtonTextDisabled
            ]}>
              Próximo passo
            </AppText>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </LinearGradient>

  );
};

export default CardDetailScreen;