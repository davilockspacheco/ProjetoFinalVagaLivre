import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { firebaseConfig } from '../firebaseConfig';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import Inicial from './Inicial';

export default function Login({ navigation }) {

    // const [email, setEmail] = useState('');
    // const [senha, setSenha] = useState('');

    // const auth = getAuth();

    // const CriarConta = () => {
    //     createUserWithEmailAndPassword(auth, email, senha)
    //         .then((userCredential) => {
    //             // Signed up 
    //             console.log('Conta criada')
    //             const user = userCredential.user;
    //             console.log(user)
    //             // ...
    //         })
    //         .catch((error) => {
    //             console.log(error)
    //             //Alert.alert(error.message)
    //         });
    // }

    // const EntrarConta = () => {
    //     signInWithEmailAndPassword(auth, email, senha)
    //         .then((userCredential) => {
    //             // Signed in 
    //             const user = userCredential.user;
    //             console.log(user)
    //             navigation.navigate('AddProduct')
    //             // ...
    //         })
    //         .catch((error) => {
    //             console.log(error)
    //         });

    // }



    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Login</Text>
            <TextInput
                style={styles.input}
                placeholder="E-Mail" //Oque esta escrito dentro do textInput
                // value={email}
                // onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Senha"
                // value={senha}
                // onChangeText={setSenha}
            />
            <Button
                title='Entrar'
                color={"#008080"}   
                // onPress={EntrarConta}
                onPress={() => navigation.navigate('Inicial')} 
            />
            <Button
                title='Criar Conta'
                color={"#008080"}
                // onPress={CriarConta}
            />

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
        fontSize: 40,
        marginVertical: 50
    }

});