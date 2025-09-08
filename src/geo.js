// src/utils/geo.js
export function generateMockData(numPoints = 500) {
  const points = [];
  for (let i = 0; i < numPoints; i++) {
    points.push({
      lat: 15 + Math.random() * 20, // 15–35 latitude
      lng: 70 + Math.random() * 15, // 70–85 longitude
      intensity: Math.random(),
      time: Math.floor(Math.random() * 24), // hour
    });
  }
  return points;
}

export function latLngInRect(lat, lng, bounds) {
  if (!bounds) return false;
  const [[lat1, lng1], [lat2, lng2]] = bounds; // [[SW],[NE]]
  return lat >= lat1 && lat <= lat2 && lng >= lng1 && lng <= lng2;
}
