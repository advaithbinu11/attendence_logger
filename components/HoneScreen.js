
import * as React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import db from "../Config"
export default class HomeScreen extends React.Component {
  constructor(){
    super()
    this.state={
      anjali:"absent",
      rohan:"absent",
      saransh:"absent",
      date:""
    }
  }
  render() {
    return (
      <View style={{backgroundColor:'#11f5c3', height:850}}>
      <Text style={styles.titleText}>Attendence Logger</Text>
      <Text style={styles.jstate}>Current Attendence</Text>
       <Text style={styles.currentText}>- - Anjali: {this.state.anjali}</Text>
       <Text style={styles.currentText}>- - Rohan: {this.state.rohan}</Text>
       <Text style={styles.currentText}>- - Saransh: {this.state.saransh}</Text>
      <Text style={styles.buttonText}>Anjali</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'red' }]}
          onPress={() => {
            this.setState({
              anjali:"present",
            })
          }}>
          <Text style={styles.buttonText}>Present</Text>
        </TouchableOpacity>
         <TouchableOpacity
          style={[styles.button, { backgroundColor: 'blue' }]}
          onPress={() => {
            this.setState({
              anjali:"absent",
            })
          }}>
          <Text style={styles.buttonText}>Absent</Text>
        </TouchableOpacity>
              <Text style={styles.nameText}>Rohan</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'red' }]}
          onPress={() => {
            this.setState({
              rohan:"present",
            })
          }}>
          <Text style={styles.buttonText}>Present</Text>
        </TouchableOpacity>
         <TouchableOpacity
          style={[styles.button, { backgroundColor: 'blue' }]}
          onPress={() => {
            this.setState({
              rohan:"absent",
            })
          }}>
          <Text style={styles.buttonText}>Absent</Text>
          
        </TouchableOpacity>
              <Text style={styles.nameText}>Saransh</Text>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'red' }]}
          onPress={() => {
            this.setState({
              saransh:"present",
            })
          }}>
          <Text style={styles.buttonText}>Present</Text>
        </TouchableOpacity>
         <TouchableOpacity
          style={[styles.button, { backgroundColor: 'blue' }]}
          onPress={() => {
            this.setState({
              saransh:"absent",
            })
          }}>
          <Text style={styles.buttonText}>Absent</Text>
        </TouchableOpacity>
        <Text style={styles.nameText}>Date of Attendence</Text>
        <TextInput style={styles.inputBox} onChangeText={text => {
          this.setState({
              date:text,
            })}}></TextInput>
        <TouchableOpacity
          style={[styles.submitbutton, { backgroundColor: 'yellow' }]}
          onPress={() => {
            var kid = db.ref("/")
            kid.update({
              "anjali":this.state.anjali,
              "rohan":this.state.rohan,
              "saransh":this.state.saransh,
              "date of attendence":this.state.date
            }) 
          }}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  submitbutton: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 40,
    width: 315,
    height: 50,
  },
  button: {
    justifyContent: 'center',
    alignSelf: 'center',
    flexWrap:'wrap',
    flexDirection:'row',
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 10,
    width: 100,
    height: 25,
  },
  buttonText: {
    textAlign: 'center',
    color: 'black',
    fontWeight:"bold",
  },
    nameText: {
    textAlign: 'center',
    color: 'black',
    fontWeight:"bold",
    marginTop:30
  },
      currentText: {
    textAlign: 'center',
    color: 'black',
    marginTop:5,
    marginBottom:5

  },
        jstate: {
    textAlign: 'center',
    color: 'black',
    marginTop:5,
    textDecorationLine:'underline',
    marginBottom:5

  },
      titleText: {
    textAlign: 'center',
    color: 'black',
    fontWeight:"bold",
    marginTop:30,

    textDecorationLine:'underline',
    fontSize:30
  },
  inputBox:{
width:200,
height:50, 
alignSelf:"center",
 borderWidth:2, 
 borderRadius:10,
 textAlign: 'center',
  }
});
