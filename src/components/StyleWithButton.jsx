import {
  View,
  Text,
  Button,
  TouchableOpacity,
  TouchableHighlight,
    StyleSheet,
} from 'react-native';
import React from 'react';

const StyleWithButton = () => {
  return (
    <View>
      <Button title="Press Me" color="red" />

      <TouchableOpacity style={styles.Button} activeOpacity={0.5}>
        <Text style={styles.ButtonText}>Touchable Opacity</Text>
      </TouchableOpacity>
      <TouchableHighlight style={styles.Button} underlayColor={'lightblue'} onPress={()=>{
        console.log('HEllO its ali raza')
      }}>
        <Text style={styles.ButtonText}>Touchable Highlight</Text>
      </TouchableHighlight>
    </View>
  );
};

export default StyleWithButton;

const styles = StyleSheet.create({
    Button:{
        margin:10,
        backgroundColor:'purple',
        padding:10,
        borderRadius:25,
        elevation:5,
        
    },
    ButtonText:{
        color:'white',
        fontSize:20,
        fontWeight:'bold',
        textAlign:'center',
    }
})
