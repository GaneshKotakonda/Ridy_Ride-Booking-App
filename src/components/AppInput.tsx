import React from 'react'
import { StyleSheet, TextInput, View } from 'react-native'
import { s, vs } from 'react-native-size-matters'
const AppInput = ({placeholder,
  secureTextEntry,
  value,
  onChangeText,
  keyboardType,
  style,}) => {
  return (
    <View>
      <TextInput
      placeholder={placeholder}
       secureTextEntry={secureTextEntry}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType}
      style={[styles.input, style]}
      >
        
      </TextInput>
    </View>
  )
}

export default AppInput

const styles = StyleSheet.create({
  input:{

    height: vs(40),
    borderRadius: s(20),
    borderColor: "#7c791a",
    borderWidth: 1,
    marginVertical: s(10),
    paddingStart: s(10),
  }
  }
);