import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'
import { s } from 'react-native-size-matters'
const AppButton = ({
  title,
  style,
  textStyle,
  onPress,
  ...rest
}) => {
  return (
  <TouchableOpacity
      style={[styles.touchable, style]}
      onPress={onPress}
      {...rest}
    >
      <Text

        style={[styles.text, textStyle]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  )
}

export default AppButton

const styles = StyleSheet.create({
    touchable:{
borderRadius:s(30),
        borderWidth:1,
        borderColor:"black",
        alignItems: 'center',
        justifyContent:"center",
        width: '100%',
   backgroundColor: "#d6ad0a",

    },
    text:{
        fontSize:s(20),
        color:"white"
    }
})