import * as React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
export default class SumScreen extends React.Component {
  render() {
    return (
      <View>
      <Text style={styles.buttonText}>Thanks for taking your attendence!</Text>
    
      </View>
    );
  }
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderWidth: 2,
    borderRadius: 15,
    marginTop: 50,
    width: 200,
    height: 50,
  },
  buttonText: {
    justifyContent: 'center',
    alignSelf: 'center',
    textAlign: 'center',
    color: 'black',
  },
});
