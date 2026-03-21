export function onSelectPlace(place, webViewRef, type) {
  webViewRef.current?.injectJavaScript(`
    (function () {
      const map = window.map;
      if (!map) return;

      map.flyTo({
        center: [${place.lon}, ${place.lat}],
        zoom: 12
      });

      if (!window.markers) window.markers = {};

      if ("${type}" === "pickup") {
        if (!window.markers.pickup) {
          window.markers.pickup = new tt.Marker().addTo(map);
        }
        window.markers.pickup.setLngLat([${place.lon}, ${place.lat}]);
      }

      if ("${type}" === "dropoff") {
        if (!window.markers.dropoff) {
          window.markers.dropoff = new tt.Marker().addTo(map);
        }
        window.markers.dropoff.setLngLat([${place.lon}, ${place.lat}]);
      }
    })();
    true;
  `);
}
