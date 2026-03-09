import { useEffect, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { s } from "react-native-size-matters";
import { WebView } from "react-native-webview";
import { onSelectPlace } from "../API_Functions/onSelectPlace";
import { searchPlaces } from "../API_Functions/searchPlaces";
import AppInput from "../components/AppInput";
import { API_KEY } from "../constants/conts";
const TOMTOM_KEY = API_KEY;

export default function MapScreen() {
  const webViewRef = useRef(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [query2, setQuery2] = useState("");
  const [results2, setResults2] = useState([]);
  const onChangeText = async (query) => {
    setQuery(query);
  };
  const onChangeText2 = async (query2) => {
    setQuery2(query2);
  };
  useEffect(() => {
    const timeout = setTimeout(async () => {
      console.log("query:", query);
      const places = await searchPlaces(query);

      console.log("places:", places);
      setResults(places);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      console.log("query:", query2);
      const places = await searchPlaces(query2);

      console.log("places:", places);
      setResults2(places);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query2]);

  const html = useMemo(
    () => `
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="https://api.tomtom.com/maps-sdk-for-web/cdn/6.x/6.25.0/maps/maps.css">
    <script src="https://api.tomtom.com/maps-sdk-for-web/cdn/6.x/6.25.0/maps/maps-web.min.js"></script>
    <style>
      html, body, #map { height: 100%; margin: 0; }
    </style>
  </head>
  <body>
    <div id="map"></div>
    <script>
      window.map = tt.map({
        key: "${TOMTOM_KEY}",
        container: "map",
        center: [77.5946, 12.9716],
        zoom: 12
      });
    </script>
  </body>
</html>
`,
    [],
  );
  return (
    <View style={{ flex: 1 }}>
      <WebView source={{ html }} style={styles.map} ref={webViewRef} />

      <View style={styles.input}>
        <Text style={styles.Logo}>Ridy</Text>

        <AppInput
          placeholder={"🔍 enter your location"}
          value={query2}
          onChangeText={onChangeText2}
        ></AppInput>
        {results2.map((item) => (
          <TouchableOpacity
            style={styles.dropmenu}
            key={item.id}
            onPress={() => {
              onSelectPlace(item, webViewRef, false);
            }}
          >
            <Text>{item.name}</Text>
            <Text style={{ color: "#6B7280", fontSize: 12 }}>
              {item.address}
            </Text>
          </TouchableOpacity>
        ))}
        <AppInput
          placeholder={"📍 enter your destination"}
          value={query}
          onChangeText={onChangeText}
        ></AppInput>

        {results.map((item) => (
          <TouchableOpacity
            style={styles.dropmenu}
            key={item.id}
            onPress={() => {
              onSelectPlace(item, webViewRef, false);
            }}
          >
            <Text>{item.name}</Text>
            <Text style={{ color: "#6B7280", fontSize: 12 }}>
              {item.address}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  input: {
    height: s(350),
    padding: s(10),
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: s(30),
    position: "absolute",

    left: 0,
    right: 0,
    bottom: 0,
  },
  map: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  Logo: {
    fontSize: s(20),
    textAlign: "center",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  dropmenu: {
    marginHorizontal: s(10),
    borderBottomWidth: s(1),
    paddingBottom: s(4),
    paddingTop: s(4),
  },
});
