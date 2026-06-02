import { StyleSheet, Text, View, Button } from 'react-native';

export default function Inicial({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Seja bem vindo - Vaga Livre</Text>

      <Button
        title="Vagas"
        color="#008080"
        onPress={() => navigation.navigate('Home')}
      />


      <Button
        title="Clientes"
        color="#008080"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#B0C4DE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    marginBottom: 50,
  },
});