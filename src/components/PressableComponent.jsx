import { View, Text, Pressable, StyleSheet } from 'react-native';
import React from 'react';

const PressableComponent = () => {
    const handlePress = () =>{
        console.log('Button Pressed!');
    };
    const handlePressIn = () =>{
        console.log('Button Pressed In!');
    };
    const handlePressOut = () =>{
        console.log('Button Pressed Out!');
    };
     const handlePressLong= () =>{
        console.log('Button Pressed Long!');
    };
  return (
    <View style={styles.container}>
        <Pressable
         style={styles.button} 
        //  onPress = {handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onLongPress={handlePressLong}
        delayLongPress={5000}
        >
            <Text style={styles.buttonText}>Press Me</Text>
        </Pressable>
    </View>
  );
};

export default PressableComponent;

const styles = StyleSheet.create ({
    container:{
        flex:1,
        backgroundColor:'#f5f5f5',
        justifyContent:'center',
        alignItems:'center'
    },
    button:{
        padding:10, 
        borderRadius:5,
        backgroundColor:'#7b68ee'
    },
    buttonText:{
        color:'white',
        fontSize:18
    }
})