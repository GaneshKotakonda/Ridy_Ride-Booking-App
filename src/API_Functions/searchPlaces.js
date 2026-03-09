import { API_KEY } from "../constants/conts";
const TOMTOM_KEY = API_KEY;
export async function searchPlaces(query) {
  if (!query || query.length < 3) {
    return [];
  }
  const url =
    `https://api.tomtom.com/search/2/search/${encodeURIComponent(query)}.json` +
    `?key=${TOMTOM_KEY}&limit=5&countrySet=IN`;
  const res = await fetch(url);
  const data = await res.json();

  return (data.results || []).map((item) => ({
    id: item.id,
    name: item.poi?.name || item.address.freeformAddress,
    address: item.address.freeformAddress,
    lat: item.position.lat,
    lon: item.position.lon,
  }));
}
