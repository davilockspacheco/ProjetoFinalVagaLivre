import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function Clientes() {

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>TESTE Clientes</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#B0C4DE'
    },
    input: {
        margin: 18,
        borderWidth: 1,
        borderRadius: 6
    },
    titulo: {
        fontFamily: 'any',
        fontSize: 30,
        marginVertical: 50
    }

});