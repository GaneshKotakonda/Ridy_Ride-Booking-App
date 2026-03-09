export function onSelectPlace(place, webViewRef, dropoff) {
  const hasPlace = !!place;
  const hasDropoff = !!dropoff;

  webViewRef.current.injectJavaScript(`
    map.flyTo({
      center: [${place.lon}, ${place.lat}],
      zoom: 12
    });
    if (!window.markers) window.markers = {};

    ${
      hasPlace
        ? `if (!window.markers.pickup) {
      window.markers.pickup = new tt.Marker();
     window.markers.pickup.addTo(map);
    }

   window.markers.pickup.setLngLat([${place.lon}, ${place.lat}]);
   `
        : ""
    }
    ${
      hasDropoff
        ? `if(!window.markers.dropoff){
   window.markers.dropoff = new tt.Marker({});
   }
  window.markers.dropoff.setLngLat([${dropoff.lon}, ${dropoff.lat}]);
  `
        : ""
    }
  `);
}
