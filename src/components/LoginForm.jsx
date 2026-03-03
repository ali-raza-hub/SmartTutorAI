import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useState } from 'react';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleLogin = () =>{
    console.log('Email:', email);
    console.log('Password:', password);


    setEmail('');
    setPassword('');
  }
  return (
    <View style={styles.container}>
      <Text  style={styles.heading}> Login </Text>
      <TextInput style={styles.input}
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        keyboardType='email-address'
        autoCapitalize='none'
        placeholderTextColor='black'
      />
      <TextInput style={styles.input}
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        placeholderTextColor='black'
        secureTextEntry
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}> 
        <Text style={styles.buttonText}>
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginForm;


const styles = StyleSheet.create({
container:{
  justifyContent:'center',
  paddingHorizontal:20,
  paddingTop:40,
  backgroundColor:'#f0f0f0'
},
heading:{
fontSize:35,
fontWeight:'bold',
marginBottom:30,
textAlign:'center',
color:'#333'
},
input:{
  height:50,
  borderColor:'#999',
  borderWidth:1,
  marginBottom:20,
  paddingHorizontal:15,
  borderRadius:10,
  backgroundColor:'#FFF',
  fontSize:18,
  color:'black'
},
button:{
  backgroundColor:"#6200EE",
  paddingVertical:15,
  borderRadius:10,
  alignItems:'center'
},
buttonText:{
  color:'white',
  fontSize:20,
  fontWeight:'bold'
}
});