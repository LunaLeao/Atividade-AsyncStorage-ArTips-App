import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  container: {
    flex: 1,
    padding: 20,
  },

  headerTitle: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },

  label: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#1D1428',
    color: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#625276',
    elevation: 5,
  },

  saveButton: {
    backgroundColor: '#8012ED',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },

  saveButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  
  spacer: {
    flex: 1,
  },
  
  logoutButton: {
    backgroundColor: '#1E0A37',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#8012ED',
    padding: 16,
    alignItems: 'center',
  },

  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});