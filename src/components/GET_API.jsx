import { View, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import BASE_URL from '../config/ApiConfig';

const GET_API = () => {
  const [myData, setMyData] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/users`)
      .then(res => res.json())
      .then(data => setMyData(data))
      .catch(err => console.error('Fetch error:', err));
  }, []);

  return (
    <View>
      <Text style={{ fontSize: 30, marginBottom: 20 }}>GET API METHOD</Text>
      {myData.map(item => (
        <Text key={item.id} style={{ fontSize: 25, marginBottom: 15 }}>
          {item.name}
        </Text>
      ))}
    </View>
  );
};

export default GET_API;