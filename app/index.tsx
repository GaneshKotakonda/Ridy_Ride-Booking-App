import { StyleSheet, View } from "react-native";
import HomeScreen from "../src/screens/HomeScreen";

export default function Index() {
  return (
    <View style={styles.container}>
      <HomeScreen></HomeScreen>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
