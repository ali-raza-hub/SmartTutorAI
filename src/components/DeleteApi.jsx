import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import axios from 'axios';

const DeleteApi = () => {
  const [id, setID] = useState('');

  const handleDelete = async () => {
    if (!id.trim()) {
      Alert.alert('Error', 'Please enter ID');
      return;
    }

    try {
      const response = await axios.delete(`http://192.168.0.100:3000/users/${id}`);
      console.log(response.data)
      Alert.alert('Success', `User with ID ${id} deleted successfully`);
      setID('');
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Failed To Delete Data. Check network or ID');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delete_API</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Id"
        placeholderTextColor="black"
        value={id}
        onChangeText={value => setID(value)}
        keyboardType="numeric"
      />

      {/* TouchableOpacity Button */}
      <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
        <Text style={styles.deleteBtnText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DeleteApi;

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
  deleteBtn: {
    backgroundColor: '#1E3A8A', // Navy Blue
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});