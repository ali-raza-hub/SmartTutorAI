import { View, Text, FlatList, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GETListAPI = () => {
    const [myData, setMyData] = useState([]);
    useEffect(()=>{
        axios.get('http://192.168.100.53:3000/users').then((response)=>{
            setMyData(response.data)
        })
    },[]);
     const renderItem =({item})=>(
        <View style={styles.cards}>
            <Text style={styles.name}>
                {item.name}
            </Text>
             <Text style={styles.email}>
                {item.email}
            </Text>
        </View>
    );
  return (
    <View style={styles.container}>
      <Text style={styles.header}>USERS</Text>
      <FlatList
        data={myData}
        renderItem={renderItem}
        keyExtractor={(item) =>item.id.toString()}
      />
    </View>
  );
};

export default GETListAPI;

const styles = StyleSheet.create({
    container:{
     flex:1,
     backgroundColor:'#e0f7fa',
     padding:20
    },
    header:{
        fontSize:28,
        fontWeight:'bold',
        color:'#00796b',
        marginBottom:20,
        textAlign:'center'
    },
    cards:{
        backgroundColor:'#fff',
        padding:30,
        marginBottom:35,
        borderRadius:20,
        shadowColor:'#000',
        shadowOffset:{width:0, height:4},
        shadowOpacity:0.3,
        shadowRadius:10,
        elevation:8,
        borderLeftWidth:5,
        borderRightWidth:5,
        borderColor:'#00796b'
    },
    name:{
        fontSize:20,
        fontWeight:'600',
        color:'#004d40',
        marginBottom:5
    },
    email:{
        fontSize:16,
        color:'#00796b'
    }
});