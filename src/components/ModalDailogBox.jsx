import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import React, { useState } from 'react';

const ModalDailogBox = () => {
    const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity
      style={styles.OpenButton}
      onPress={()=> setModalVisible(true)}
      >
        <Text style={styles.buttonText}>Show Modal</Text>
      </TouchableOpacity>
      <Modal
      visible={modalVisible}
      animationType='slide'
      transparent={true}
      onRequestClose={()=> setModalVisible(false)}
      >
        <View style={styles.modalOverLay}>
            <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Beautifull Modal</Text>
                <Text style={styles.modalText}>This is Beautifull Modal</Text>
                <TouchableOpacity  style={styles.closeButton}onPress={()=> setModalVisible(false)}>
                    <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
            </View>
        </View>
      </Modal>
    </View>
  );
};

export default ModalDailogBox;

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  },
  OpenButton:{
    backgroundColor:'#6200ea',
    paddingVertical:12,
    paddingHorizontal:24,
    borderRadius:10,
    elevation:4,
  },
  buttonText:{
    color:'white',
    fontSize:16,
    fontWeight:'bold'
  },
  modalOverLay:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'rgba(0,0,0,0.8)'
  },
  modalView:{
    width:'80%',
    backgroundColor:'white',
    borderRadius:10,
    padding:20,
    alignItems:'center',
    elevation:5
  },
  modalTitle:{
    fontSize:20,
    fontWeight:'bold',
    marginBottom:10,
    color:"#333"
  },
  modalText:{
    color:'#666',
    fontSize:16,
    marginBottom:20,
    textAlign:'center',
    color:'#555'
  },
  closeButton:{
    backgroundColor:'#03dace',
    paddingVertical:10,
    paddingHorizontal:20,
    borderRadius:20,
    elevation:2
  },
  closeButtonText:{
    color:'white',
    fontSize:16,
    fontWeight:'bold'
  }
}) 