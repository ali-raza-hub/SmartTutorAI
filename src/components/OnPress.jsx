import { View, Text, Button } from 'react-native';
import React from 'react';

const OnPress = () => {
     let name = "Ali Raza"
     const handlePress = () =>{
        name = "Ali Developer"
        console.log("Name:", name)

     }
  return (
    <View style={{padding:20}}>
      <Text style={{fontSize:27, fontWeight:'bold'}}>{name}</Text>
      <Button title="Change Name" onPress={handlePress}/>    
     </View>
  );
};

export default OnPress;






// import React from "react";
// import { View, Text, Button, StyleSheet } from "react-native";

// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//   },
//   text: {
//     fontSize: 30,
//   },
// });

// const OnPress = () => {
//   let name = "Ali Raza"
//     const handlePress = ()=>{
//       name = "Ali Developer";
//         console.warn('Name:', name);
//     };
//   return (
//     <View style={styles.container}>
//       <Text style={styles.text}>{name}</Text>
//       <Button title="Press" onPress={handlePress}/>
//     </View>
//   );
// };

// export default OnPress;