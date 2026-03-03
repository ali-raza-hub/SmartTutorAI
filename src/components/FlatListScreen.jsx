import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react';

const FlatListScreen = () => {
    const renderItem = ({item}) => (
      <View style={styles.item}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
    );

    const data = [
        {id: '1', title: 'item 01'},
        {id: '2', title: 'item 02'},
        {id: '3', title: 'item 03'},
        {id: '4', title: 'item 04'},
        {id: '5', title: 'item 05'},
        {id: '6', title: 'item 06'},
        {id: '7', title: 'item 07'},
        {id: '8', title: 'item 08'},
        {id: '9', title: 'item 09'},
        {id: '10', title: 'item 10'},
        {id: '11', title: 'item 11'},
        {id: '12', title: 'item 12'},
        {id: '13', title: 'item 13'},
        {id: '14', title: 'item 14'},
        {id: '15', title: 'item 15'},
        {id: '16', title: 'item 16'},
        {id: '17', title: 'item 17'},
        {id: '18', title: 'item 18'},
        {id: '19', title: 'item 19'},
        {id: '20', title: 'item 20'},
        {id: '21', title: 'item 21'},
        {id: '22', title: 'item 22'},
    ];
  return (
    <View style={styles.container}> 
     <FlatList
        data = {data}
        renderItem={renderItem}
        keyExtractor={item => {item.id}}
        contentContainerStyle={styles.list}
     />
    </View>
  );
};

export default FlatListScreen;

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#fff",
        paddingTop:20
    },
    list:{
        paddingHorizontal:20
    },
    item:{
        backgroundColor:'crimson',
        borderWidth:3,
        borderColor:'red',
        shadowColor:'#000000',
        shadowOffset:{width:0, height:2},
        shadowOpacity: 0.5,
        elevation:3,
        shadowRadius:8
    },
    title:{
      fontSize:30,
      textAlign:'center',
      color:'black'
    }
});

// import React from 'react';
// import { View, FlatList, StyleSheet, Text } from 'react-native';

// const FlatListScreen = () => {
//     const renderItem = ({item})=>(
//         <View style={styles.item}>
//             <Text style={styles.title}>
//                 {item.title}
//             </Text>
//         </View>
//     );
//     const data = [
//         { id: '1', title: 'item  01' },
//         { id: '2', title: 'item  02' },
//         { id: '3', title: 'item  03' },
//         { id: '4', title: 'item  04' },
//         { id: '5', title: 'item  05' },
//         { id: '6', title: 'item  06' },
//         { id: '7', title: 'item  07' },
//         { id: '8', title: 'item  08' },
//         { id: '9', title: 'item  09' },
//         { id: '10', title: 'item 10' },
//         { id: '11', title: 'item 11' },
//         { id: '12', title: 'item 12' },
//         { id: '13', title: 'item 13' },
//         { id: '14', title: 'item 14' },
//         { id: '15', title: 'item 15' },
//         { id: '16', title: 'item 16' },
//         { id: '17', title: 'item 17' },
//         { id: '18', title: 'item 18' },
//         { id: '19', title: 'item 19' },
//         { id: '20', title: 'item 20' },
//     ]
//   return (
//     <View style={styles.container}>
//         <FlatList 
//             data = {data}
//             renderItem={renderItem}
//             keyExtractor={item => item.id}
//             contentContainerStyle={styles.list}
//         />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//     container:{
//         flex:1,
//         backgroundColor:"#f8f8f8",
//         paddingTop:20,

//     },
//     list:{
//         paddingHorizontal:15,
//     },
//     item:{
//         backgroundColor:'Crimson',
//         borderWidth:5,
//         // borderColor:'pink',
//         padding:20,
//         marginVertical:8,
//         borderRadius:10,
//         shadowColor:'black',
//         shadowOffset:{width:0, height:2},
//         shadowOpacity:0.5,
//         shadowRadius:8,
//         elevation:2
//     },
//     title:{
//         fontSize:30,
//         // color:'lavender'
//         textAlign:'center'
//     }
// })

// export default FlatListScreen;