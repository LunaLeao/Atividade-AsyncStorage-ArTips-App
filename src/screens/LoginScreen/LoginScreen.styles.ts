import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(34, 23, 48, 0.8)', 
    justifyContent: 'center',
  },

  safeArea: {
    flex: 1,
    fontFamily: 'Comfortaa-Bold'
  },

  container: {
    flex: 1,
    justifyContent: 'center',
  },

  logo: {
    width: 300,
    height: 260,
    marginTop: 50,
    alignSelf: 'center'
  },

  title: {
    fontFamily: 'Comfortaa-Bold',
    fontSize: 30,
    marginTop: 50,
    color: '#fff',
    alignSelf: 'center'
  },

  formContainer: {
    backgroundColor: 'rgba(88, 0, 177, 0.2)',
    paddingHorizontal: 25,
    paddingVertical: 40,
    borderTopWidth: 3,
    borderTopColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: 430
  },

  titleLogin: {
    fontSize: 30,
    fontFamily: 'Comfortaa-Bold',
    alignSelf: 'center',
    marginBottom: 20,
    color: '#fff',
    backgroundColor: 'rgb(40, 0, 80)',
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 25
  },

  input: {
    backgroundColor: '#B497D8',
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    color: 'black',
    fontWeight: 500,
    marginBottom: 20,
    elevation: 5,
  },

  button: {
    backgroundColor: '#A142FF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    elevation: 5,
  },

  buttonText: {
    fontFamily: 'Comfortaa-Bold',
    color: '#fff',
    fontSize: 16,
  },
});

export default styles;