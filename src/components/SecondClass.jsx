import { Text, View, Button } from 'react-native';
import React, { Component } from 'react';

class SecondClass extends Component {

  constructor() {
    super();
    this.state = {
      myName: 'Ali Raza',
      age:22
    };
  }
  UpdateName = () =>{
    this.setState({myName:'Developer Ali'})
  }
  
  render() {
    return (
      <View>
        <Text style={{ fontSize: 20 }}>
          Name: {this.state.myName}  Age:{this.props.umer}
        </Text>
        <Button title="Update Name" onPress={this.UpdateName}/>
      </View>
    );
  }
}

export default SecondClass;
