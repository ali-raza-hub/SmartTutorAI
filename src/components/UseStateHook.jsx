import { View, Text, Button } from 'react-native'
import React, {useState }from 'react';

const useStateHook = ()=>{
    const [name, setName] = useState("Ali Raza");
    const updateName = ()=>{
        setName('Developer Ali')
    }
    return(
    <View>
         <Text style={{fontSize:30}}>USE STATE HOOK</Text>
         <Text style={{fontSize:25, padding:20}}>Name : {name}</Text>
         <Button title="UpdateName" onPress={updateName}/>
    </View>
    )
};

export default useStateHook;


// import React, {useState} from "react";
// import {View, Text, Button} from "react-native";

// const useStateHook = () =>{
//     const [name, setName] = useState("aliraza");
//     const updateName = ()=>{
//         setName('Alisahab')
//     };
// return(
//     <View>
//         <Text style={{fontSize:30}}>Use State Hook</Text>
//         <Text style={{fontSize:20}}> Name :{name}</Text>
//          <Button title="Press" onPress={updateName}/> 

//     </View>
// );
// };

// export default useStateHook;

