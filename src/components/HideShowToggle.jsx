import { View, Button, Text } from 'react-native';
import React, { useState } from 'react';
import My from '../components/My';
const HideShowToggle = () => {
    const [status, setStatus] = useState(true);
  return (
    <View>
      <Text style={{fontSize:30}}>HideShowToggle</Text>
      {
        status ? <My/>: null
      }
      <Button title='Toggle' onPress={()=> setStatus(!status)}/> 
      </View>

  );
};

export default HideShowToggle;