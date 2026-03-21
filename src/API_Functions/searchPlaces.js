const GOOGLE_API_KEY = "AIzaSyBS1YvHqfQSiiBb5d6FgrXtPRi_3VGiSMM";

export async function searchPlaces(query) {
  if (!query || query.length < 3) {
    return [];
  }

  try {
    // Using Google Places Autocomplete API
    const url =
      `https://maps.googleapis.com/maps/api/place/autocomplete/json` +
      `?input=${encodeURIComponent(query)}` +
      `&components=country:in` +
      `&key=${GOOGLE_API_KEY}`;

    const res = await fetch(url);
    const data = await res.json();

    if (data.status !== "OK") {
      console.log("Places search failed:", data.status);
      return [];
    }

    // Get place details for each prediction to get lat/lon
    const results = await Promise.all(
      (data.predictions || []).slice(0, 5).map(async (prediction) => {
        try {
          const detailsUrl =
            `https://maps.googleapis.com/maps/api/place/details/json` +
            `?place_id=${prediction.place_id}` +
            `&fields=geometry,formatted_address,name` +
            `&key=${GOOGLE_API_KEY}`;

          const detailsRes = await fetch(detailsUrl);
          const detailsData = await detailsRes.json();

          if (detailsData.status === "OK" && detailsData.result.geometry) {
            return {
              id: prediction.place_id,
              name: prediction.main_text,
              address: prediction.description,
              lat: detailsData.result.geometry.location.lat,
              lon: detailsData.result.geometry.location.lng,
            };
          }
        } catch (error) {
          console.error("Error getting place details:", error);
        }
        return null;
      }),
    );

    return results.filter((r) => r !== null);
  } catch (error) {
    console.error("Error searching places:", error);
    return [];
  }
}
