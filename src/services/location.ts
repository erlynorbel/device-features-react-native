import * as Location from 'expo-location';

export async function getCurrentAddress(): Promise<string> {
  const location = await Location.getCurrentPositionAsync({});
  const geocode = await Location.reverseGeocodeAsync({
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  });

  if (!geocode.length) {
    return 'Address not available';
  }

  const firstAddress = geocode[0];
  const parts = [
    firstAddress.name,
    firstAddress.street,
    firstAddress.district,
    firstAddress.city,
    firstAddress.region,
    firstAddress.country,
  ].filter(Boolean);

  return parts.join(', ');
}
