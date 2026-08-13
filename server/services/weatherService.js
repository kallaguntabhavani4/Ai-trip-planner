// server/services/weatherService.js
// Open-Meteo weather integration (Free, no API key required)

export async function getWeatherForDestination(destination) {
  try {
    if (!destination || typeof destination !== 'string') {
      return getFallbackWeather(destination);
    }

    // 1. Geocode destination
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(destination.trim())}&count=1&language=en&format=json`;
    const geoRes = await fetch(geoUrl);
    
    if (!geoRes.ok) {
      return getFallbackWeather(destination);
    }
    
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      return getFallbackWeather(destination);
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Fetch forecast
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&timezone=auto`;
    const weatherRes = await fetch(weatherUrl);

    if (!weatherRes.ok) {
      return getFallbackWeather(destination);
    }

    const weatherData = await weatherRes.json();
    const current = weatherData.current_weather || {};
    const daily = weatherData.daily || {};

    const code = current.weathercode !== undefined ? current.weathercode : 0;
    const condition = getWeatherConditionText(code);
    const temp = Math.round(current.temperature || 26);
    const high = daily.temperature_2m_max ? Math.round(daily.temperature_2m_max[0]) : temp + 4;
    const low = daily.temperature_2m_min ? Math.round(daily.temperature_2m_min[0]) : temp - 5;
    const rainProb = daily.precipitation_probability_max ? daily.precipitation_probability_max[0] : (code >= 50 ? 80 : 15);

    let weatherNote = "";
    if (rainProb > 50 || code >= 51) {
      weatherNote = `Rain expected in ${name} (${rainProb}% chance). Indoor museums, cafes, and covered markets are suggested for rainy afternoons.`;
    } else if (temp > 32) {
      weatherNote = `Warm & sunny in ${name} (${temp}°C). Outdoor activities recommended early morning and late evening, with indoor rest during peak heat.`;
    } else {
      weatherNote = `Pleasant weather in ${name} (${temp}°C, ${condition}). Ideal condition for sight-seeing, walking tours, and outdoor exploration.`;
    }

    return {
      destination: name,
      country: country || "",
      temp: `${temp}°C`,
      condition,
      code,
      high: `${high}°C`,
      low: `${low}°C`,
      rainProbability: `${rainProb}%`,
      isRainy: rainProb > 50 || code >= 51,
      weatherNote,
      source: "Open-Meteo Live API"
    };
  } catch (err) {
    console.warn(`[WeatherService] Error fetching weather for ${destination}:`, err.message);
    return getFallbackWeather(destination);
  }
}

function getWeatherConditionText(code) {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 57) return "Drizzle";
  if (code >= 61 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 95) return "Thunderstorm";
  return "Pleasant";
}

function getFallbackWeather(destination) {
  const destLower = (destination || "").toLowerCase();
  const isTropical = destLower.includes("goa") || destLower.includes("kerala") || destLower.includes("bali") || destLower.includes("beach");
  const isHilly = destLower.includes("manali") || destLower.includes("shimla") || destLower.includes("hill") || destLower.includes("alps");

  const temp = isHilly ? "16°C" : isTropical ? "29°C" : "25°C";
  const condition = isHilly ? "Crisp & Clear" : isTropical ? "Warm & Tropical" : "Partly Sunny";

  return {
    destination: destination || "Target Destination",
    country: "",
    temp,
    condition,
    code: 1,
    high: isHilly ? "20°C" : "32°C",
    low: isHilly ? "10°C" : "22°C",
    rainProbability: "20%",
    isRainy: false,
    weatherNote: `Generally pleasant weather expected in ${destination || "your destination"}. Outdoor and indoor activities are well-balanced.`,
    source: "Fallback Engine"
  };
}
