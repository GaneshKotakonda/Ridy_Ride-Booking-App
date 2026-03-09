import LoginScreen from "@/src/screens/LoginScreen";
import { StyleSheet, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <LoginScreen></LoginScreen>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
