// server/services/aiService.js
// Secure Anthropic Claude AI integration + Smart fallback engine

import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const apiKey = process.env.ANTHROPIC_API_KEY;
const isRealApiKey = apiKey && apiKey !== 'your_anthropic_api_key_here' && apiKey.startsWith('sk-ant-');

let anthropicClient = null;
if (isRealApiKey) {
  try {
    anthropicClient = new Anthropic({ apiKey });
  } catch (e) {
    console.warn('[AIService] Failed to initialize Anthropic client:', e.message);
  }
}

/**
 * Generate primary day-wise trip itinerary
 */
export async function generateTripItinerary({ destination, days, budget, travellers, interests, weatherInfo }) {
  const numDays = Math.max(1, parseInt(days) || 3);
  const userBudget = Math.max(500, parseInt(budget) || 10000);
  const numTravellers = Math.max(1, parseInt(travellers) || 1);
  const userInterests = Array.isArray(interests) && interests.length > 0 ? interests : ["Sightseeing", "Local Cuisine"];

  if (anthropicClient) {
    try {
      console.log(`[AIService] Requesting Claude AI itinerary for ${destination} (${numDays} days)...`);

      const prompt = `You are an expert AI Travel Planner and Itinerary Optimization System.
Create a personalized, day-by-day travel itinerary for:
- Destination: ${destination}
- Duration: ${numDays} days
- Total User Budget: ₹${userBudget} (INR)
- Travellers: ${numTravellers} person(s)
- Interests: ${userInterests.join(', ')}
- Destination Weather: ${weatherInfo?.condition || 'Pleasant'} (${weatherInfo?.temp || '25°C'}), Rain Probability: ${weatherInfo?.rainProbability || '15%'}
- Weather Note: ${weatherInfo?.weatherNote || 'No extreme weather alerts.'}

CRITICAL RULES:
1. Logically group activities by physical proximity to minimize travel time and transit cost.
2. Ensure morning, afternoon, and evening activities fit the weather (e.g. indoor during rainy/hottest hours).
3. Compute an realistic budget breakdown for ${numDays} days across Accommodation, Food, Transportation, Activities, Shopping & Miscellaneous.
4. Calculate 'total' budget. If total > user budget (${userBudget}), set budget_status to "over_budget" and provide specific cost-saving alternatives in 'budget_alternatives'. Otherwise set to "within_budget".
5. Return ONLY a single raw valid JSON object (no markdown formatting, no code blocks, no trailing comments).

SCHEMA REQUIREMENTS:
{
  "destination": "${destination}",
  "days": [
    {
      "day": 1,
      "theme": "Short catchy theme for the day",
      "morning": {
        "activity": "Morning activity title",
        "location": "Specific place/spot name",
        "note": "Short travel/timing optimization note"
      },
      "afternoon": {
        "activity": "Afternoon activity title",
        "location": "Specific place/spot name",
        "note": "Short travel/timing optimization note"
      },
      "evening": {
        "activity": "Evening activity title",
        "location": "Specific place/spot name",
        "note": "Short travel/timing optimization note"
      }
    }
  ],
  "budget_breakdown": {
    "accommodation": number,
    "food": number,
    "transportation": number,
    "activities": number,
    "shopping_misc": number,
    "total": number
  },
  "budget_status": "within_budget" or "over_budget",
  "budget_alternatives": [
    {
      "original": "Luxury 4-Star Resort",
      "alternative": "Boutique Heritage Homestay near North Goa",
      "saving": "₹3,500"
    }
  ],
  "tips": ["Tip 1", "Tip 2", "Tip 3"],
  "packing_suggestions": ["Suggestion 1", "Suggestion 2", "Suggestion 3"],
  "weather_note": "${weatherInfo?.weatherNote || ''}",
  "optimization_notes": [
    "Activities were logically grouped by cluster to reduce inter-city transit time.",
    "Peak heat / rain hours are scheduled with indoor dining and museum visits."
  ]
}`;

      const response = await anthropicClient.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 3000,
        messages: [{ role: 'user', content: prompt }]
      });

      const text = response.content[0]?.text || '';
      const cleanJsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJsonStr);

      if (parsed && parsed.days && Array.isArray(parsed.days)) {
        return sanitizeItineraryData(parsed, destination, userBudget, weatherInfo);
      }
    } catch (err) {
      console.warn('[AIService] Claude API call failed or timed out. Switching to fallback generator:', err.message);
    }
  }

  // Graceful Fallback Generator
  return generateIntelligentFallbackItinerary(destination, numDays, userBudget, numTravellers, userInterests, weatherInfo);
}

/**
 * Replan an existing trip with new preferences
 */
export async function replanTripItinerary({ originalTrip, updatedParams, weatherInfo }) {
  const destination = updatedParams.destination || originalTrip.destination || 'Destination';
  const days = updatedParams.days || originalTrip.daysCount || originalTrip.days?.length || 3;
  const budget = updatedParams.budget || originalTrip.budget || 12000;
  const travellers = updatedParams.travellers || originalTrip.travellers || 2;
  const interests = updatedParams.interests || originalTrip.interests || ['Beaches', 'Food'];

  if (anthropicClient) {
    try {
      const prompt = `Replan the trip for ${destination}.
New Days: ${days}, New Budget: ₹${budget}, Travellers: ${travellers}, Interests: ${interests.join(', ')}.
Modifications requested: ${updatedParams.customNote || 'Optimize for budget and weather constraints'}.
Return strictly structured JSON following the exact same schema with updated day-wise itinerary, budget breakdown, budget_status, packing suggestions, tips, and weather notes.`;

      const response = await anthropicClient.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 3000,
        messages: [{ role: 'user', content: prompt }]
      });

      const text = response.content[0]?.text || '';
      const cleanJsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJsonStr);
      if (parsed && parsed.days) {
        return sanitizeItineraryData(parsed, destination, budget, weatherInfo);
      }
    } catch (err) {
      console.warn('[AIService] Replan Claude call failed, using intelligent fallback:', err.message);
    }
  }

  return generateIntelligentFallbackItinerary(destination, days, budget, travellers, interests, weatherInfo);
}

/**
 * AI Travel Assistant Chat endpoint
 */
export async function chatAssistant({ tripContext, message }) {
  const userMsg = (message || '').trim();

  if (anthropicClient) {
    try {
      const systemPrompt = `You are an expert AI Travel Assistant assigned to help a traveller during their trip to ${tripContext?.destination || 'their destination'}.
Trip Details:
- Destination: ${tripContext?.destination || 'Goa'}
- Duration: ${tripContext?.daysCount || tripContext?.days?.length || 3} days
- Budget: ₹${tripContext?.budget || 12000}
- Travellers: ${tripContext?.travellers || 2}
- Interests: ${(tripContext?.interests || []).join(', ')}

Answer concisely, accurately, and politely in markdown. Give actionable suggestions, specific budget numbers in INR (₹) when relevant, and local travel tips.`;

      const response = await anthropicClient.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 800,
        messages: [
          { role: 'user', content: `Context: ${JSON.stringify(tripContext || {})}\n\nQuestion: ${userMsg}` }
        ]
      });

      return { reply: response.content[0]?.text || "I'm here to assist with your travel questions!" };
    } catch (err) {
      console.warn('[AIService] Chat assistant Claude API error:', err.message);
    }
  }

  // Smart Chat Assistant Fallback
  return { reply: generateChatFallbackResponse(userMsg, tripContext) };
}

// Helper sanitizers and fallback logic

function sanitizeItineraryData(data, destination, budget, weatherInfo) {
  return {
    destination: data.destination || destination,
    days: data.days || [],
    budget_breakdown: data.budget_breakdown || {
      accommodation: Math.round(budget * 0.4),
      food: Math.round(budget * 0.25),
      transportation: Math.round(budget * 0.15),
      activities: Math.round(budget * 0.12),
      shopping_misc: Math.round(budget * 0.08),
      total: budget
    },
    budget_status: data.budget_status || (data.budget_breakdown?.total > budget ? "over_budget" : "within_budget"),
    budget_alternatives: data.budget_alternatives || [],
    tips: data.tips || [
      "Carry water and sunscreen during outdoor walking tours.",
      "Use pre-booked cabs or local scooty rentals for efficient transit.",
      "Keep digital copies of tickets and photo IDs handy."
    ],
    packing_suggestions: data.packing_suggestions || [
      "Light breathable cotton clothing",
      "Comfortable walking shoes & sandals",
      "Power bank & universal adapter",
      "Sunscreen SPF 50+ & sunglasses"
    ],
    weather_note: data.weather_note || weatherInfo?.weatherNote || "Weather looks good for exploration.",
    optimization_notes: data.optimization_notes || [
      "Activities were logically grouped by geographic location to minimize travel time.",
      "Morning and evening slots prioritize high-value sight-seeing."
    ]
  };
}

function generateIntelligentFallbackItinerary(destination, days, budget, travellers, interests, weatherInfo) {
  const destName = destination || "Goa";
  const numDays = parseInt(days) || 3;
  const totalBudget = parseInt(budget) || 12000;
  const isRainy = weatherInfo?.isRainy || false;

  // Custom location database for common popular destinations
  const destTemplates = {
    goa: [
      {
        theme: "Coastal Vibe & Historic Architecture",
        morning: { activity: "Explore Fontainhas Latin Quarter & Portuguese Villas", location: "Panaji, Old Goa", note: "Best morning light for photography & cooler shade." },
        afternoon: { activity: isRainy ? "Visit Houses of Goa Museum & Indo-Portuguese Dining" : "Sun & Surf at Anjuna & Baga Beaches", location: isRainy ? "Porvorim" : "North Goa Coast", note: "Grouped nearby to reduce transit." },
        evening: { activity: "Sunset Cruise on Mandovi River & Beachside Dining", location: "Panaji / Calangute", note: "Enjoy seafood & acoustic live music." }
      },
      {
        theme: "Heritage Forts & Spice Plantations",
        morning: { activity: "Visit Aguada Fort & Lighthouse", location: "Sinquerim, Candolim", note: "Early morning to beat peak afternoon crowds." },
        afternoon: { activity: "Guided Organic Spice Plantation Tour with Traditional Lunch", location: "Ponda, Central Goa", note: "Includes buffet lunch & herbal tea." },
        evening: { activity: "Sunset at Chapora Fort ('Dil Chahta Hai' Spot)", location: "Vagator", note: "30-min scenic hill climb." }
      },
      {
        theme: "Waterfalls & South Goa Serenity",
        morning: { activity: "Jeep Safari to Dudhsagar Waterfalls & Bhagwan Mahavir Sanctuary", location: "Mollem", note: "Early departure recommended." },
        afternoon: { activity: "Relaxation & Seafood Lunch at Palolem Beach", location: "Canacona, South Goa", note: "Serene & shallow calm waters." },
        evening: { activity: "Night Market Shopping & Silent Noise Clubbing", location: "Palolem / Baga", note: "Popular evening souvenir shopping." }
      }
    ],
    manali: [
      {
        theme: "Pine Forests & Old Manali Culture",
        morning: { activity: "Visit Hadimba Temple & Van Vihar National Park", location: "Dhungri, Manali", note: "Walk amidst giant cedar trees." },
        afternoon: { activity: "Cafe Hopping & Local Trout Tasting in Old Manali", location: "Old Manali Village", note: "Cozy indoor vibe." },
        evening: { activity: "Stroll along Mall Road for Handicrafts & Souvenirs", location: "Mall Road", note: "Central hub for evening street food." }
      },
      {
        theme: "High Altitude Adventure & Snow Peaks",
        morning: { activity: "Excursion to Solang Valley for Paragliding & Cable Car", location: "Solang Valley", note: "Check weather forecast early morning." },
        afternoon: { activity: "Visit Atal Tunnel & Sissu Waterfalls in Lahaul Valley", location: "Atal Tunnel / Sissu", note: "Breathtaking mountain pass views." },
        evening: { activity: "Bonfire & Himalayan Dinner at Riverside Camp", location: "Beas Riverfront", note: "Stargazing and local songs." }
      }
    ]
  };

  const key = destName.toLowerCase().trim();
  const template = destTemplates[key] || [
    {
      theme: `Arrival & Highlights of ${destName}`,
      morning: { activity: `Sightseeing at iconic city landmark`, location: `${destName} City Center`, note: "Centrally located starting point." },
      afternoon: { activity: isRainy ? `Indoor Museum & Heritage Gallery Visit` : `Guided Scenic Nature & Heritage Walk`, location: `${destName} Central District`, note: "Optimal route grouping." },
      evening: { activity: `Sunset Point & Culinary Street Food Tour`, location: `${destName} Promenade`, note: "Enjoy vibrant local evening nightlife." }
    },
    {
      theme: `Cultural Immersion & Hidden Gems`,
      morning: { activity: `Visit historical temple / monument & local bazaar`, location: `Old Town ${destName}`, note: "Beats afternoon heat/crowds." },
      afternoon: { activity: `Traditional Lunch & Craft Artisan Workshop`, location: `Craft District, ${destName}`, note: "Support local artisans." },
      evening: { activity: `Relaxing Evening Viewpoint & Musical Performance`, location: `Hill Viewpoint / Amphitheater`, note: "Panoramic views of city lights." }
    },
    {
      theme: `Adventure & Local Excursions`,
      morning: { activity: `Nature Trail / Lake Exploration / Outdoor Trek`, location: `Outskirts of ${destName}`, note: "Fresh morning air & wildlife." },
      afternoon: { activity: `Local Specialty Dining & Souvenir Market`, location: `Main Market Square`, note: "Great shopping discounts." },
      evening: { activity: `Farewell Dinner at Top-rated Panoramic Restaurant`, location: `Rooftop ${destName}`, note: "Memorable finale to the trip." }
    }
  ];

  const generatedDays = [];
  for (let i = 1; i <= numDays; i++) {
    const tIndex = (i - 1) % template.length;
    const baseDay = template[tIndex];
    generatedDays.push({
      day: i,
      theme: `Day ${i}: ${baseDay.theme}`,
      morning: baseDay.morning,
      afternoon: baseDay.afternoon,
      evening: baseDay.evening
    });
  }

  // Calculate estimated budget breakdown
  const perPersonPerDay = Math.round(totalBudget / (numDays * travellers));
  const isTightBudget = totalBudget < (numDays * 3000 * travellers);

  const accom = Math.round(totalBudget * (isTightBudget ? 0.35 : 0.40));
  const food = Math.round(totalBudget * 0.28);
  const transit = Math.round(totalBudget * 0.15);
  const activities = Math.round(totalBudget * 0.12);
  const misc = Math.round(totalBudget * 0.05);

  const calculatedTotal = accom + food + transit + activities + misc;
  const isOverBudget = calculatedTotal > totalBudget;

  const budgetAlternatives = isOverBudget ? [
    {
      original: "3-Star Hotel / Resort Stay",
      alternative: "Boutique Homestay / Deluxe Hostel Private Room",
      saving: `₹${Math.round(accom * 0.3)}`
    },
    {
      original: "Private SUV Cabs for all days",
      alternative: "Scooty / Bike Rental + Local Shared Express Transit",
      saving: `₹${Math.round(transit * 0.4)}`
    }
  ] : [
    {
      original: "Fine-dining Restaurants",
      alternative: "Famous Local Heritage Food Stalls & Cafe Combos",
      saving: "₹1,500"
    }
  ];

  return {
    destination: destName,
    days: generatedDays,
    budget_breakdown: {
      accommodation: accom,
      food: food,
      transportation: transit,
      activities: activities,
      shopping_misc: misc,
      total: calculatedTotal
    },
    budget_status: isOverBudget ? "over_budget" : "within_budget",
    budget_alternatives: budgetAlternatives,
    tips: [
      `Pre-book popular attractions in ${destName} to bypass ticket queues.`,
      `Use offline map apps like Google Maps offline for smooth navigation.`,
      `Keep small cash denominations for local rickshaws and street vendors.`,
      `Carry sun protection, hydration, and weather-appropriate attire.`
    ],
    packing_suggestions: [
      "Comfortable walking shoes & extra pair of footwear",
      "Light cotton clothes & sunglasses",
      "Power bank (10,000mAh+) & mobile waterproof pouch",
      "Essential personal medication & wet wipes"
    ],
    weather_note: weatherInfo?.weatherNote || `Favorable weather in ${destName}. Outdoor activities scheduled during pleasant hours.`,
    optimization_notes: [
      "Activities were logically grouped by geographic cluster to minimize transit time.",
      "Indoor options prioritized during midday heat or peak precipitation windows."
    ]
  };
}

function generateChatFallbackResponse(query, tripContext) {
  const q = (query || "").toLowerCase();
  const dest = tripContext?.destination || "Goa";
  const budget = tripContext?.budget || "₹12,000";

  if (q.includes("pack") || q.includes("wear")) {
    return `### 🧳 Recommended Packing Checklist for ${dest}:
- **Clothing**: Breathable cotton tees, shorts, light trousers, and swimwear.
- **Footwear**: Sturdy walking sneakers + water-resistant sandals.
- **Electronics**: Power bank, chargers, waterproof phone sleeve.
- **Toiletries & Health**: Sunscreen (SPF 50+), insect repellent, moisturizer, basic first-aid.
- **Documents**: Govt Photo ID, hotel booking vouchers, cash in ₹200/₹500 notes.`;
  }

  if (q.includes("rain") || q.includes("weather")) {
    return `### 🌧️ Rain-Ready Alternatives for ${dest}:
- Swap open-beach walks with visits to historic indoor museums or art galleries.
- Enjoy cozy cafe hopping & local live music sessions.
- Visit covered spice plantations or indoor heritage mansions.
- Always keep a compact umbrella & waterproof phone cover handy!`;
  }

  if (q.includes("restaurant") || q.includes("eat") || q.includes("food") || q.includes("cheap")) {
    return `### 🍽️ Top Value-for-Money Food Spots in ${dest}:
1. **Local Heritage Eateries**: Authentic regional thalis for ₹150 - ₹250 per plate.
2. **Beach Shack / Street Stalls**: Fresh snacks, momos, rolls & beverages for ₹80 - ₹150.
3. **Popular Bakeries**: Fresh pastries, coffee & breakfast combos for ₹200.
*Tip: Dining slightly off the main tourist strip saves up to 35% on food bills!*`;
  }

  if (q.includes("photo") || q.includes("picture") || q.includes("camera")) {
    return `### 📸 Best Photography Locations in ${dest}:
1. **Golden Hour Spot**: Coastal viewpoints / Fort ramparts during sunset (5:30 PM - 6:30 PM).
2. **Historic Quarter**: Colorful street alleys with vintage balconies during early morning (7:30 AM).
3. **Nature Spots**: Waterfalls or lush green hills for aerial & wide-angle shots.`;
  }

  if (q.includes("day 2") || q.includes("feasible") || q.includes("time")) {
    return `### ⏱️ Itinerary Feasibility Note:
Yes! The Day 2 activities are optimized within a 5km radius. 
- Morning activity takes ~2.5 hrs.
- Lunch & afternoon spot takes ~2 hrs.
- Evening sunset takes ~2 hrs.
You will have plenty of buffer time for relaxed travel and rest!`;
  }

  return `### 🤖 AI Travel Assistant Guidance for ${dest}:
For your trip with budget **${budget}**, here are key tips:
- **Transport**: Renting a scooty/car or using prepaid app cabs is far cheaper than spot taxis.
- **Activities**: Prioritize morning slots for popular spots to enjoy crowd-free photos.
- **Budget**: Keep 10% cash buffer for unexpected local entry fees or auto fares.

Feel free to ask me about restaurants, packing, rain plans, or daily schedules!`;
}
