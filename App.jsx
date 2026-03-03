import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/navigations-screens/Home';
import About from './src/navigations-screens/About';
import Login from './src/navigations-screens/Login';


const stack = createNativeStackNavigator();
const App = () => {
  return (
   <NavigationContainer>
    <stack.Navigator>
    <stack.Screen name='Login' component={Login}/>
      <stack.Screen name='Home' component={Home} options={{headerShown:false}}/>
      <stack.Screen name='About' component={About}/>
      
    </stack.Navigator>
   </NavigationContainer>
  );
};

export default App;