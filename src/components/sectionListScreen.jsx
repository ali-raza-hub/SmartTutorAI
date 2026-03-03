import { View, Text, SectionList, StyleSheet } from 'react-native';
import React from 'react';

const listItems = [
  {
    title: 'Vegetables',
    data: [
      { id: 1,  name: 'Potato'},
      { id: 2,  name: 'Carrot'},
      { id: 3,  name: 'Tomato'},
      { id: 4,  name: 'Peas'},
      { id: 5,  name: 'LadyFinger'},
    ],
},
{
    title: 'Fruits',
    data: [
      { id: 5,  name: 'Apricot'},
      { id: 6,  name: 'Cherry'},
      { id: 7,  name: 'WaterMelon'},
      { id: 8,  name: 'Pine Apple'},
    ],
  },
];

const SectionListScreen = () => {
    const renderItem = ({item})=>(
     <View style={styles.items}>
        <Text style={styles.title}>{item.name}</Text>
     </View>
       );
     const renderSectionHeader = ({section}) =>(
        <View style={styles.header}>
            <Text style={styles.headerTitle}>{section.title}</Text>
        </View>
     )
  
  return (
    <View style={styles.container}>
      <SectionList
        sections={listItems}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
};

export default SectionListScreen;

const styles = StyleSheet.create({
    container:{
        backgroundColor:'#f0f0f0',
        paddingTop:15
    },
    items:{
        backgroundColor:'#add8e6',
        padding:10,
        marginVertical:5,
        borderRadius:5

    },
    title:{
       fontSize:18,
    },
    header:{
        backgroundColor:'#90ee90',
        padding:10,
        borderRadius:5,
        marginVertical:5
    },
    headerTitle:{
    fontSize:18,
    fontWeight:'bold'
    }
});
