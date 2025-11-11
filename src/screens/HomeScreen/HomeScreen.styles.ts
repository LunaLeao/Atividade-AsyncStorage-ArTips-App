import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 24,
    color: '#fff',
    padding: 20,
    paddingBottom: 10,
    textAlign: 'center'
  },
  
  bannerContainer: {
    backgroundColor: 'rgba(62, 34, 91, 0.5)',
    borderRadius: 12,
    padding: 10,
    marginHorizontal: 20,
    marginBottom: 15,
    alignItems: 'center',
  },

  bannerText: {
    fontSize: 20,
    textAlign: 'center',
    color: '#fff',
  },
  
  gridList: {
    paddingHorizontal: 12,
  },
  
  cardContainer: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5
  },

  cardImage: {
    width: '100%',
    height: 160,
  },
  
  cardTitle: {
    fontSize: 16,
    color: '#fff',
    marginTop: 10,
    marginLeft: 4,
  },
});

export default styles;