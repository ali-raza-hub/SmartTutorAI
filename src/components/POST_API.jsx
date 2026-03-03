import { View, Text, TextInput, Button, Alert, StyleSheet, ScrollView } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';

const POST_API = () => {
  const [formData, setFormData] = useState({ id: '', name: '', email: '' });

  const handleInput = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async () => {
    const { id, name, email } = formData;

    // Basic validation
    if (!id || !name || !email) {
      Alert.alert('Validation', 'Please fill all fields.');
      return;
    }

    try {
      const response = await axios.post(
        'http://192.168.0.103:3000/users',
        { id, name, email },
        { headers: { 'Content-Type': 'application/json' } }
      );

      Alert.alert('Success', 'Data Submitted Successfully!');
      console.log('Response:', response.data);

    
      setFormData({ id: '', name: '', email: '' });
    } catch (error) {
      console.log('Error details:', error.message);
      Alert.alert('Error', 'Failed to submit data: ' + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>POST_API</Text>

      <TextInput
        placeholder="Enter Id"
        value={formData.id}
        placeholderTextColor="black"
        style={styles.input}
        keyboardType="numeric"
        onChangeText={value => handleInput('id', value)}
      />

      <TextInput
        placeholder="Enter Name"
        value={formData.name}
        placeholderTextColor="black"
        style={styles.input}
        onChangeText={value => handleInput('name', value)}
      />

      <TextInput
        placeholder="Enter Email"
        value={formData.email}
        placeholderTextColor="black"
        style={styles.input}
        keyboardType="email-address"
        onChangeText={value => handleInput('email', value)}
      />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
};



export default POST_API;
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 30,
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#000',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    color: 'black',
  },
});