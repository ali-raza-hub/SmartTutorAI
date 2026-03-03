import { View, Text } from 'react-native';
import React, { useEffect } from 'react';

const ShowChild = () => {
    useEffect(()=>{
        // console.log('Show Child Component');
        return()=>{
            console.log('Show Child Component Unmounted');
        }
    }, [])
  return (
    <View>
      <Text style={{fontSize:30, textAlign:'center'}}>Show Child Component</Text>
    </View>
  );
};

export default ShowChild;