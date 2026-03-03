import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';

const PatchApi = () => {
const [formData, setFormData] = useState({id:'', name:'', email:''});

const handleInput =(field, value)=>{
      setFormData({...formData, [field]: value })
    };
   const handleUpdate = async ()=>{
     try {
      const response = await axios.patch(`http://192.168.100.53:3000/users/${formData.id}`, {
        ...formData.name && {name:formData.name},
        ...formData.email &&{email: formData.email}
      });
      Alert.alert('Success', 'Data Update Successfully');
      console.log(response.data);
      setFormData({id:'', name:'', email:''});
     } catch (error) {
      Alert.alert('Error', 'Failed To Update Data')
     }
   }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Patch_Api</Text>
      <TextInput
      style={styles.input}
        placeholder='Enter Id'
        placeholderTextColor={'black'}
        onChangeText={(value)=>handleInput('id', value)}
        value={formData.id}
      />
       <TextInput
       style={styles.input}
        placeholder='Enter Name'
        placeholderTextColor={'black'}
        onChangeText={(value)=>handleInput('name', value)}
        value={formData.name}

      />
       <TextInput
       style={styles.input}
        placeholder='Enter Email'
        placeholderTextColor={'black'}
        onChangeText={(value)=>handleInput('email', value)}
        value={formData.email}
      />
         <TouchableOpacity onPress={handleUpdate} style={styles.updateBtn}>
        <Text style={styles.updateBtnText}>Update Data</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PatchApi;

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 30, marginBottom: 30, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    color: 'black',
    borderWidth:2
  },
    updateBtn: {
  backgroundColor: '#001ff4',   
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: 10,
  elevation: 3, 
  },
updateBtnText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
}
});