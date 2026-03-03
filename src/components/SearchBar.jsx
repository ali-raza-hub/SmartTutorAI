import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const contacts = [
    { id: 1, name: 'Ali Raza', phone: '+923001234567' },
    { id: 2, name: 'Sara Khan', phone: '+923001234568' },
    { id: 3, name: 'Hassan Ahmed', phone: '+923001234569' },
    { id: 4, name: 'Ayesha Siddiqui', phone: '+923001234570' },
    { id: 5, name: 'Bilal Mustafa', phone: '+923001234571' },
    { id: 6, name: 'Zoya Malik', phone: '+923001234572' },
    { id: 7, name: 'Usman Tariq', phone: '+923001234573' },
    { id: 8, name: 'Hina Qureshi', phone: '+923001234574' },
    { id: 9, name: 'Fahad Iqbal', phone: '+923001234575' },
    { id: 10, name: 'Nadia Javed', phone: '+923001234576' },
    { id: 11, name: 'Imran Zafar', phone: '+923001234577' },
    { id: 12, name: 'Maryam Shafi', phone: '+923001234578' },
    { id: 13, name: 'Samiya Rauf', phone: '+923001234579' },
    { id: 14, name: 'Omar Farooq', phone: '+923001234580' },
    { id: 15, name: 'Anum Khalid', phone: '+923001234581' },
    { id: 16, name: 'Rizwan Ali', phone: '+923001234582' },
    { id: 17, name: 'Sania Mirza', phone: '+923001234583' },
    { id: 18, name: 'Tariq Jameel', phone: '+923001234584' },
    { id: 19, name: 'Kiran Ahmed', phone: '+923001234585' },
    { id: 20, name: 'Adeel Khan', phone: '+923001234586' },
  ];
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase()),
  );

  const renderItem = ({ item }) => (
    <View style={styles.contactItems}>
      <Text style={styles.contactName}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact List</Text>
      
      <View style={styles.searchContainer}>
  <TextInput
    style={styles.searchBar}
    placeholder="Search Contacts"
    placeholderTextColor="black"
    value={searchQuery}
    onChangeText={setSearchQuery}
  />

  <Ionicons
    name="search"
    size={22}
    color="#1e88e5"
    style={styles.searchIcon}
  />
</View>

      <FlatList
        data={filteredContacts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

export default SearchBar;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3f2fd',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e88e5',
    marginBottom: 20,
    textAlign: 'center',
  },
  searchBar: {
    height: 60,
    borderColor: '#90caf9',
    borderWidth: 2,
    borderRadius: 30,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  contactItems: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactName: {
    fontSize: 20,
    color: '#424242',
  },
  searchContainer: {
  position: 'relative',
  justifyContent: 'center',
},

searchBar: {
  height: 45,
  borderColor: '#90caf9',
  borderWidth: 2,
  borderRadius: 25,
  paddingHorizontal: 20,
  paddingRight: 45, // IMPORTANT space for icon
  backgroundColor: '#fff',
  fontSize: 18,
},

searchIcon: {
  position: 'absolute',
  right: 15,
},
});
