import { View, Text, Button, Alert } from 'react-native';
import React from 'react';

const showAlert =()=>{
    Alert.alert(
        'ASSLAMUALIKUM',
        'RAMZAN KAREEM MUBARAK',
        [
            {
                text : 'Cancel',
                onPress : () =>
                    console.log('Cancel'),
                style : 'cancel'
            },
            {
                text : 'Ok',
                onPress : ()=> console.log('OK')
                
            }
        ],
        {cancelable: false}
    );
};

const AlertExample = () => {
  return (
    <View>
      <Text style={{fontSize:24}}>AlertExample</Text>
      <Button title = 'Show Alert' onPress={showAlert}/>
    </View>
  );
};

export default AlertExample;