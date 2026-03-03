import { View, Text, StyleSheet, Platform } from 'react-native';
import React from 'react';

const PlatFormExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>{Platform.OS === 'android' ? 'WeLcoMe Andriod User' : 'Welcome ios USers'}</Text>  
      <Text style={styles.platformText}>{Platform.select({
        ios:'You are Using An IOS Device',
        android:'You are Using An Android Device',
        macos:'You are Using MacOS'
      }) }</Text>
    </View>
  );
};

export default PlatFormExample;


const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: Platform.select({
            ios:'lighblue',
            android:'lightgreen'
        }),
        justifyContent:'center',
        alignItems:'center'
    },
    welcomeText:{
        fontSize:30,
        color:Platform.select({
            ios:'gren',
            android:'black'
        }),
        marginBottom:20
    },
    platformText:{
        fontSize:20,
        color:'white',
        fontWeight:'bold'
    }
})