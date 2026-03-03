import { FlatList, Text } from 'react-native';
import React from 'react';
import { userContactInfo } from '../Contact/UserContactInfo';
import styles from '../Contact/styles';
import ContactItem from '../../components/ContactItem';

const ContactListSCreen = () => {
  const renderItem = ({ item }) => (
    <ContactItem
      name={item.name}
      email={item.email}
      mobile={item.mobile}
    />
  );

  return (
    <FlatList
      data={userContactInfo}
      contentContainerStyle={styles.list}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <Text style={styles.heading}>CONTACTS</Text>
      }
    />
  );
};

export default ContactListSCreen;