import { View, Text, Button } from 'react-native';
import React, {useState} from 'react';
import Child from '../components/Child';
const Props = () => {
    const [Count, setCount] = useState(0);
    const [Item,  setItem] = useState(5);
  return (
    <View>;
      <Text>PARENT Props</Text>
      <Button title="Counter" onPress={()=> setCount (Count +1)}/>
    <Child data={Count} Item={Item}/>
    <Button style={{padding:20, marginBottom:30}} title='Increase Item' onPress={() => setItem(Item*10)}/>
    </View>
  );
};

export default Props;

// import { View, Text, Button } from 'react-native';
// import React, {useState} from 'react';
// import Child from './Child';
// const Props = () => {
// const [count, setCount] = useState(0);
// const[item, setItem] = useState(10)
//     return (
//     <View>
//       <Text style={{fontSize:30}}>Parent Props</Text>
//       <Button title="Counter" onPress={()=> setCount(count +1)}/>
//  <Child data ={count} item={item}/>
//       <Button title="item"  onPress={()=> setItem(item *10)}/>
     
     
//     </View>
//   );
// };

// export default Props;