import React, { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { s } from "react-native-size-matters";
import AppButton from "../components/AppButton";
import AppInput from "../components/AppInput";
const LoginScreen = () => {
  const[userName , SetUserName] = useState('');
  const[password , SetPassword] = useState('');
  return (
    <View style={styles.container}>
      <View>
        <Image
          source={require("../assets/images/image.png")}
          style={styles.img}
        ></Image>
      </View>

      <View>
<AppInput placeholder='email' secureTextEntry={false} value={userName} onChangeText={SetUserName} keyboardType='email-address' style={{}}></AppInput>
<AppInput placeholder='Password' secureTextEntry={true} value={userName} onChangeText={SetUserName} keyboardType='password' style={{}}></AppInput>

<View style={styles.buttonContainer}>
<AppButton title="Submit" onPress={()=>{}} style={styles.submitButton}></AppButton>
<AppButton title="SignUp" onPress={()=>{}} style={styles.submitButton}></AppButton>
</View>
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  img: {
    height: s(350),
    width: s(350),
  },
  container: {

     backgroundColor:'rgb(237, 195, 89)',
    flex:1,
  
  },
  text: {
    color: "white",
    fontSize: s(40),
  },
  button:{
marginHorizontal:s(100),
marginTop:s(30),
borderRadius:s(30),
borderWidth: s(2),
paddingBottom:s(5),
  },
 submitButton: {
  flex: 1,                // 👈 each button takes equal width
  marginHorizontal: s(10), // 👈 space between buttons
  alignItems: "center",
  borderWidth:0,
  marginTop:s(10),

},
  buttonContainer:{

    flexDirection:"row",
    justifyContent: "space-between",
  }
});
