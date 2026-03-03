import { View, Text, TextInput, Button } from 'react-native';
import React, { useState } from 'react';

const inputText = () => {
  const [userName, setuserName] = useState('');
  return (
    <View>
      <Text style={{ fontSize: 50, textAlign: 'center' }}>InputText</Text>
      <Text style={{ fontSize: 30 }}>UserName: {userName}</Text>
      <TextInput
        style={{
          fontSize: 25,
          borderWidth: 2,
          borderColor: 'black',
          margin: 10,
          color: 'black',
        }}
        placeholder="Enter Username"
        placeholderTextColor={'black'}
        onChangeText={(change)=> setuserName(change)}
        value={userName}
      ></TextInput>
      <Button title="Update UserName" onPress={()=> setuserName('')}/>
    </View>
  );
};

export default inputText;

// import { View, Text, TextInput, Button} from 'react-native';
// import React, { useState } from 'react';

// const inputText = () => {
//     const [userName, setUserName] = useState('');
//       return (
//     <View>
//       <Text style={{ fontSize: 40 }}>InputText</Text>
//       <Text style={{ fontSize: 20 }}>UserName: {userName}</Text>

//       <TextInput
//         style={{
//           fontSize: 20,
//           borderWidth: 2,
//           borderColor: 'green',
//           margin: 10,
//           color:"black"
//         }}
//         placeholder="Enter UserName"
//         onChangeText={(change)=>setUserName(change)}
//         placeholderTextColor={'black'}
//         value={userName}

//       ></TextInput>
//       <Button title="Clear" onPress={()=>setUserName('')}/>
//     </View>
//   );
// };

// export default inputText;
