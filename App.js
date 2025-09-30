import * as React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import {createSwitchNavigator, createAppContainer} from 'react-navigation';
import HomeScreen from "./components/HoneScreen"
import SumScreen from "./components/SummaryScreen"
export default class App extends React.Component{
  render(){
    return(
      <HomeScreen/>
    )
  }
}

