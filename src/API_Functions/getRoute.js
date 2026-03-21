const GOOGLE_API_KEY = "AIzaSyBS1YvHqfQSiiBb5d6FgrXtPRi_3VGiSMM";

export async function getRoute(from, to) {
  const url =
    `https://maps.googleapis.com/maps/api/directions/json` +
    `?origin=${from.lat},${from.lon}` +
    `&destination=${to.lat},${to.lon}` +
    `&key=${GOOGLE_API_KEY}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log("ROUTE DATA:", data);

    if (data.status !== "OK" || !data.routes || data.routes.length === 0) {
      console.error("No routes found:", data.status);
      return [];
    }

    // Decode polyline from the first route
    const route = data.routes[0];
    const encodedPolyline = route.overview_polyline.points;

    // Decode polyline
    const coordinates = decodePolyline(encodedPolyline);

    console.log("Extracted coordinates:", coordinates);
    return coordinates;
  } catch (error) {
    console.error("Error fetching route:", error);
    return [];
  }
}

// Decode Google's encoded polyline format
function decodePolyline(encoded) {
  const inv = 1.0 / 1e5;
  const decoded = [];
  let previous = [0, 0];

  let i = 0;
  while (i < encoded.length) {
    let ll = [0, 0];
    for (let j = 0; j < 2; j++) {
      let shift = 0;
      let result = 0;
      let byte = 0;

      do {
        byte = encoded.charCodeAt(i++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);

      ll[j] = previous[j] + (result & 1 ? ~(result >> 1) : result >> 1);
      previous[j] = ll[j];
    }

    // Return as [longitude, latitude] for consistency
    decoded.push([ll[1] * inv, ll[0] * inv]);
  }

  return decoded;
}
