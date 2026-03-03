import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Styles from '../styles/styles'
const Styling = () => {
  return (
    <View>
      <Text style={{  fontSize:30,
        marginVertical:10,
        backgroundColor:'crimson',
        padding:6,
        color:'white',
        textAlign:'center',
        borderColor:'black',
        borderWidth:3,}}>InLine Styling</Text>
      <Text style={styles.text}>Internal Styling</Text>
      <Text style={Styles.text}>Styling</Text>
    </View>
  );
};

export default Styling;

const styles = StyleSheet.create({
    text:{
        fontSize:30,
        marginVertical:10,
        backgroundColor:'lightblue',
        padding:6,
        color:'white',
        textAlign:'center',
        borderColor:'black',
        borderWidth:3,
    },
});
// import { View, Text , StyleSheet} from 'react-native';
// import React from 'react';
// import styles from '../styles/styles';
// const Styling = () => {
//   return (
//     <View>
//       <Text style={{fontSize:30, backgroundColor:'crimson', color:'white'}}>InLine Styling</Text>
//       <Text style={Styles.text}>Internal Styling</Text>
//       <Text style={styles.text}>External Styling</Text>
//       <Text style={[styles.text, Styles.text, {backgroundColor:'crimson'}]}>mix Styling</Text>

//     </View>
//   );
// };

// export default Styling;

// const Styles = StyleSheet.create({
//     text:{
//         fontSize:30,
//         marginVertical:10,
//         backgroundColor:'green',
//         padding:6,
//         color:'white',
//         textAlign:'center',
//         borderColor:'yellow',
//         borderWidth:3,
//     }
// });