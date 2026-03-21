import { useEffect, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";
import { s } from "react-native-size-matters";
import { getRoute } from "../API_Functions/getRoute";
import { searchPlaces } from "../API_Functions/searchPlaces";
import AppInput from "../components/AppInput";

const GOOGLE_API_KEY = "AIzaSyBS1YvHqfQSiiBb5d6FgrXtPRi_3VGiSMM";
const DEFAULT_COORDS = {
  latitude: 12.9716,
  longitude: 77.5946,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapScreen() {
  const mapRef = useRef(null);
  const skipPickupSearch = useRef(false);
  const skipDropoffSearch = useRef(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [query2, setQuery2] = useState("");
  const [results2, setResults2] = useState([]);

  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);

  const onChangeText = (text) => {
    setQuery(text);
  };

  const onChangeText2 = (text) => {
    setQuery2(text);
  };

  const handleFindRoute = async () => {
    if (!pickup || !dropoff) {
      console.log("Please select both pickup and destination");
      return;
    }

    try {
      const coords = await getRoute(pickup, dropoff);
      console.log("Route coords from API:", coords);

      if (!coords || coords.length === 0) {
        console.error("No coordinates returned from API");
        return;
      }

      // Convert [longitude, latitude] to {latitude, longitude}
      const convertedCoords = coords.map((coord) => ({
        latitude: coord[1],
        longitude: coord[0],
      }));

      setRouteCoords(convertedCoords);

      // Animate map to show route
      if (convertedCoords.length > 0) {
        mapRef.current?.fitToCoordinates(convertedCoords, {
          edgePadding: { top: 100, right: 50, bottom: 450, left: 50 },
          animated: true,
        });
      }
    } catch (error) {
      console.error("Error in handleFindRoute:", error);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    if (skipDropoffSearch.current) {
      skipDropoffSearch.current = false;
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      if (query.length < 3) {
        setResults([]);
        return;
      }

      const places = await searchPlaces(query);
      setResults(places);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (!query2.trim()) {
      setResults2([]);
      return;
    }

    if (skipPickupSearch.current) {
      skipPickupSearch.current = false;
      setResults2([]);
      return;
    }

    const timeout = setTimeout(async () => {
      if (query2.length < 3) {
        setResults2([]);
        return;
      }

      const places = await searchPlaces(query2);
      setResults2(places);
    }, 300);

    return () => clearTimeout(timeout);
  }, [query2]);

  return (
    <View style={{ flex: 1 }}>
      <MapView ref={mapRef} style={styles.map} initialRegion={DEFAULT_COORDS}>
        {/* Pickup Marker */}
        {pickup && (
          <Marker
            coordinate={{
              latitude: pickup.lat,
              longitude: pickup.lon,
            }}
            title="Pickup Location"
            pinColor="green"
          />
        )}

        {/* Dropoff Marker */}
        {dropoff && (
          <Marker
            coordinate={{
              latitude: dropoff.lat,
              longitude: dropoff.lon,
            }}
            title="Destination"
            pinColor="red"
          />
        )}

        {/* Route Polyline */}
        {routeCoords.length > 0 && (
          <Polyline
            coordinates={routeCoords}
            strokeColor="#007AFF"
            strokeWidth={4}
          />
        )}
      </MapView>

      <View style={styles.input}>
        <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={true}>
          <Text style={styles.Logo}>Ridy</Text>

          <AppInput
            placeholder={"🔍 enter your location"}
            value={query2}
            onChangeText={onChangeText2}
          />

          {results2.map((item) => (
            <TouchableOpacity
              style={styles.dropmenu}
              key={item.id}
              onPress={() => {
                skipPickupSearch.current = true;
                setQuery2(item.address);
                setResults2([]);
                setPickup({ lat: item.lat, lon: item.lon });

                // Animate to pickup location
                mapRef.current?.animateToRegion(
                  {
                    latitude: item.lat,
                    longitude: item.lon,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                  },
                  500,
                );
              }}
            >
              <Text style={styles.dropdownText}>{item.name}</Text>
              <Text style={styles.dropdownSubtext}>{item.address}</Text>
            </TouchableOpacity>
          ))}

          <AppInput
            placeholder={"📍 enter your destination"}
            value={query}
            onChangeText={onChangeText}
          />

          {results.map((item) => (
            <TouchableOpacity
              style={styles.dropmenu}
              key={item.id}
              onPress={() => {
                skipDropoffSearch.current = true;
                setQuery(item.address);
                setResults([]);
                setDropoff({ lat: item.lat, lon: item.lon });

                // Animate to dropoff location
                mapRef.current?.animateToRegion(
                  {
                    latitude: item.lat,
                    longitude: item.lon,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                  },
                  500,
                );
              }}
            >
              <Text style={styles.dropdownText}>{item.name}</Text>
              <Text style={styles.dropdownSubtext}>{item.address}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[
              styles.findRouteBtn,
              !pickup || !dropoff ? styles.disabledBtn : {},
            ]}
            onPress={handleFindRoute}
            disabled={!pickup || !dropoff}
          >
            <Text style={styles.findRouteBtnText}>Find Route</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  input: {
    maxHeight: s(600),
    padding: s(10),
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: s(30),
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  Logo: {
    fontSize: s(20),
    textAlign: "center",
    fontWeight: "700",
    letterSpacing: 0.5,
    marginBottom: s(10),
  },
  dropmenu: {
    marginHorizontal: s(10),
    borderBottomWidth: s(1),
    borderBottomColor: "#E5E7EB",
    paddingBottom: s(3),
    paddingTop: s(3),
  },
  dropdownText: {
    fontSize: s(14),
    fontWeight: "700",
    color: "#1F2937",
  },
  dropdownSubtext: {
    color: "#6B7280",
    fontSize: s(11),
    fontWeight: "500",
    marginTop: s(2),
  },
  findRouteBtn: {
    marginHorizontal: s(10),
    marginTop: s(15),
    marginBottom: s(10),
    paddingVertical: s(12),
    backgroundColor: "#007AFF",
    borderRadius: s(8),
    alignItems: "center",
    justifyContent: "center",
  },
  disabledBtn: {
    backgroundColor: "#CCCCCC",
    opacity: 0.6,
  },
  findRouteBtnText: {
    color: "white",
    fontSize: s(16),
    fontWeight: "600",
  },
});
