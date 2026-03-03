import { View, Text, Button } from 'react-native';
import React, { useState, useEffect } from 'react';

const UseEffectHookUpdatingPhase = () => {
    const [counter, setCounter]= useState(0);
    const [score, setScore]= useState(20);

    useEffect(() =>{
        console.log("UseEffect Called")
    }, []);
       useEffect(() =>{
        console.log("Score Updated ")
    }, [score]);
  return (
    <View>
      <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>UseEffect Hook</Text>
      <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>Counter:{counter}</Text>
      <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>Score:{score}</Text>
      <Button title="Counter" onPress={()=> setCounter(counter+1)}/>
      <Button title="Score" onPress={()=> setScore(score+10)}/>
      <InfoDetails count={counter} points={score} />
    </View>
  );
};

const InfoDetails =({count, points})=>{
    useEffect(()=>{
        console.log("I am a Developer Ali Raza")
    }, [count])
    return(
       <View>
            <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>
                InfoDetails Component
            </Text>
            <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>
                Counter:{count} 
            </Text>
            <Text style={{fontSize:30, marginBottom:10, textAlign:'center'}}>
              Score:{points}
            </Text>
       </View>
    );
}
export default UseEffectHookUpdatingPhase;