import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';

const PutApi = () => {
  const [formData, setFormData] = useState({ id: '', name: '', email: '' });

  const handleInput = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleUpdate = async () => {
    if (!formData.id || !formData.name || !formData.email) {
      Alert.alert('Validation', 'Please fill all fields');
      return;
    }

    try {
      const id = Number(formData.id);
      const response = await axios.put(
        `http://192.168.100.53:3000/users/${id}`,
        { name: formData.name, email: formData.email },
      );

      console.log('Updated Response:', response.data);
      setFormData({ id: '', name: '', email: '' });
      Alert.alert('Success', 'DATA Updated Successfully');
    } catch (error) {
      console.log('Update Error:', error.message);
      Alert.alert('Failed', 'Cannot update your data');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PUT_API</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Id"
        placeholderTextColor="black"
        onChangeText={value => handleInput('id', value)}
        value={formData.id}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Name"
        placeholderTextColor="black"
        onChangeText={value => handleInput('name', value)}
        value={formData.name}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        placeholderTextColor="black"
        onChangeText={value => handleInput('email', value)}
        value={formData.email}
        keyboardType="email-address"
      />
      <Button title="Update Data" onPress={handleUpdate} />
    </View>
  );
};

export default PutApi;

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
  },
});
