import { ImageSourcePropType } from 'react-native';

// --- Interface para os dados ---
export interface TutorialItem {
  id: string;
  title: string;
  image: ImageSourcePropType;
}

// --- DADOS MOCK ---
export const TUTORIAL_DATA: TutorialItem[] = [
  {
    id: '1',
    title: 'Flores',
    image: require('../../assets/flor.jpg'),
  },
  {
    id: '2',
    title: 'Animais',
    image: require('../../assets/animal.jpg'),
  },
  {
    id: '3',
    title: 'Paisagens',
    image: require('../../assets/paisagem.jpg'),
  },
  {
    id: '4',
    title: 'Pessoas',
    image: require('../../assets/pessoa.jpg'),
  },
  {
    id: '5',
    title: 'Objetos',
    image: require('../../assets/objeto.jpg'),
  },
  {
    id: '6',
    title: 'Árvores',
    image: require('../../assets/arvore/arvore.jpg'),
  },
];