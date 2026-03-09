import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet } from 'react-native';

const Stack = createBottomTabNavigator();

const MainAppStack = () => {
  return (
<Stack.Navigator>
<Stack.Screen name="HomeScreen" component={}> </Stack.Screen>
</Stack.Navigator>
  )
}

export default MainAppStack

const styles = StyleSheet.create({})