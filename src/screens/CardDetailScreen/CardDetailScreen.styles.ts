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

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2d1850ff',
  },

  headerTitle: {
    fontSize: 20,
    color: '#fff',
  },

  iconButton: {
    padding: 4,
  },

  contentContainer: {
    flex: 1,
    padding: 20,
  },

  stepCounter: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },

  description: {
    fontSize: 18,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 24,
  },

  tutorialImage: {
    width: '100%',
    height: 300,
    borderRadius: 16,
    backgroundColor: '#2d1850ff',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#2d1850ff',
  },

  navButton: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
  },

  navButtonPrimary: {
    backgroundColor: '#8012ED',
  },

  navButtonSecondary: {
    backgroundColor: '#2d1850ff',
  },

  navButtonDisabled: {
    backgroundColor: '#1f1235ff',
  },

  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  navButtonTextDisabled: {
    color: '#9d98a5ff',
  }
});

export default styles;