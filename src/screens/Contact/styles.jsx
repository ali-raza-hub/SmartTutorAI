import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  heading: {
    fontSize: 30,
    color: 'crimson',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  list: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 20,
  },
  item: {
    backgroundColor: 'crimson',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  email: {
    fontSize: 16,
    color: 'yellow',
  },
  mobile: {
    fontSize: 18,
    color: 'yellow',
  },
});

export default styles;