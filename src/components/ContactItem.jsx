import { View, Text } from 'react-native';
import React from 'react';
import { styles } from '../screens/Contact/styles';

const ContactItem = ({name, email, mobile}) => {
  return (
    <View style={styles.item}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email}</Text> 
      <Text style={styles.mobile}>{mobile}</Text>
    </View>
  );
};

export default ContactItem;