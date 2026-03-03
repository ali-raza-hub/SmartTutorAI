 import { View, Text } from 'react-native';
import React from 'react';

let name = 'Ali Raza';
let age = 19;


const JSX = () => {
  return (
    <View>
      <Text style={{fontSize:27, fontWeight:'bold'}}>JSX Learning My own Pratice</Text>
       <Text  style={{fontSize:35, fontWeight:'bold'}}>{name}</Text>
      <Text  style={{fontSize:37, fontWeight:'bold'}}>age:{age}</Text>

    </View>
  );
};

export default JSX;
// import React from "react";
// import {View,Text} from 'react-native';
// let name = "Ali Raza Developer";
// let age = 19;

// const JSX = ()=>{
//     return(
//     <View>
//         <Text style={{fontSize:35, textAlign:'center'}}>JSX</Text>
//         <Text style={{fontSize:35, textAlign:'center'}}>{name}</Text>
//         <Text style={{fontSize:35, textAlign:'center'}}>Age: {age}</Text>

//         </View>
//     );
// };

// export default JSX;