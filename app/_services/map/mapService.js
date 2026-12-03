export async function getAddress(lat, lng) {
  const response = await fetch(
    `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
  );

  if (!response.ok) {
    throw new Error("Unable to get address");
  }

  const data = await response.json();

  return data.display_name;
}
