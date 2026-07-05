import axios from 'axios';

export interface Activity {
  time: 'Morning' | 'Afternoon' | 'Evening';
  description: string;
  location: string;
  costEstimate: string;
}

export interface DayItinerary {
  dayNumber: number;
  title: string;
  activities: Activity[];
}

export interface BudgetCost {
  category: string;
  percentage: number;
  amount: number;
}

export interface PackingCategory {
  categoryName: string;
  items: string[];
}

export interface FoodSpot {
  name: string;
  description: string;
  dishSuggestion: string;
}

export interface TravelPlan {
  title: string;
  overview: string;
  duration: number;
  destination: string;
  departureCity: string;
  travelType: string;
  companions: string;
  totalBudgetPKR: number;
  budgetBreakdown: BudgetCost[];
  itinerary: DayItinerary[];
  packingChecklist: PackingCategory[];
  foodRecommendations: {
    dishes: string[];
    spots: FoodSpot[];
  };
  travelTips: string[];
  safetyGuidelines: string[];
  weatherForecast: string;
  safetyRating: string; // e.g. "9.2/10 (Very Safe)"
}

export interface PlannerInputs {
  departureCity: string;
  destination: string;
  budgetPKR: number;
  days: number;
  travelType: string;
  companions: string;
  interests: string[];
  apiKey?: string;
  apiProvider?: 'groq' | 'openai';
}

const generateMockPlan = (inputs: PlannerInputs): TravelPlan => {
  const { departureCity, destination, budgetPKR, days, travelType, companions, interests } = inputs;
  
  // Custom mock plans for popular destinations
  const destLower = destination.toLowerCase();
  
  let customTitle = `Epic ${travelType} in ${destination}`;
  let customOverview = `Welcome to your bespoke travel plan from ${departureCity} to ${destination}! Designed specifically for a ${companions.toLowerCase()} trip, this itinerary balances your budget of PKR ${budgetPKR.toLocaleString()} over ${days} days, focusing on your interests in ${interests.join(', ')}.`;
  let customWeather = "Mild and sunny clear skies, average temperatures range from 15°C to 24°C. Perfect for sightseeing.";
  let customSafety = "9.4/10 (Highly Safe — general tourist precautions apply)";
  
  let customFoodDishes: string[] = ["Local Special Platters", "Traditional Street Tea", "Seasonal Fresh Fruits"];
  let customFoodSpots: FoodSpot[] = [
    { name: "The Panoramic View Restaurant", description: "Breathtaking rooftops overlooking the city skyline.", dishSuggestion: "Signature Local Fusion Platter" },
    { name: "Heritage Street Kitchen", description: "Voted #1 for authentic regional delicacies and history.", dishSuggestion: "Traditional Slow-cooked Stew" }
  ];
  
  let customTips: string[] = [
    "Purchase a local travel pass at the station for unlimited rides.",
    "Tipping is customary at around 10% in sit-down restaurants.",
    "Carry cached maps and downloaded translations on your device."
  ];
  
  let customSafetyRules: string[] = [
    "Keep emergency numbers stored in your speed dial.",
    "Use officially licensed transit services rather than hailing unmarked taxis.",
    "Stay hydrated and dress in layers to adapt to shifting evening drafts."
  ];

  // Specific itineraries based on destination
  let daysItinerary: DayItinerary[] = [];
  
  if (destLower.includes('hunza') || destLower.includes('gilgit') || destLower.includes('karakoram')) {
    customTitle = `Northern Wonders: Hunza Valley Expedition`;
    customOverview = `A breathtaking journey through the Karakoram Range. Experience the spectacular snow-capped peaks, azure blue alpine lakes, and ancient culture of the Hunza people. Your group of ${companions.toLowerCase()} will enjoy hiking, historic fort explorations, and pristine nature.`;
    customWeather = "Spring/Summer: Pleasant daytime (18°C-22°C), brisk nights (5°C-10°C). Autumn: stunning foliage but colder.";
    customSafety = "9.8/10 (Exceptionally Safe, Hunza is renowned for its peace and hospitability)";
    customFoodDishes = ["Hunza Walnut Cake", "Chapshuro (Meat-filled flatbread)", "Dowdo (Traditional noodle soup)", "Apricot Soup"];
    customFoodSpots = [
      { name: "Café de Hunza (Karimabad)", description: "Famous for its walnut cake and rich organic espresso.", dishSuggestion: "Walnut Cake & Mint Green Tea" },
      { name: "Yak Grill (Passu)", description: "Stunning views of the Passu Cones with premium, locally sourced yak meat dishes.", dishSuggestion: "Yak Burger / Steak" },
      { name: "Altit Fort Café", description: "Run by local women serving authentic organic snacks inside Altit royal gardens.", dishSuggestion: "Chapshuro & Apricot juice" }
    ];
    customTips = [
      "Carry local cash (PKR) as cellular network for digital banking can be spotty.",
      "Respect local customs; dress modestly and ask before photographing people.",
      "Stay hydrated to help your body adapt to the higher altitude (Karimabad is ~2,500m)."
    ];
    customSafetyRules = [
      "Landslides can occasionally block the Karakoram Highway; keep travel times flexible.",
      "Hire local, certified 4x4 drivers for steep coordinates like Attabad or Hoper Glacier.",
      "Boil or filter mountain stream water, or buy verified bottled mineral water."
    ];

    // Build day-by-day
    for (let i = 1; i <= days; i++) {
      if (i === 1) {
        daysItinerary.push({
          dayNumber: 1,
          title: "Arrival in Karimabad & Historic Altit",
          activities: [
            { time: "Morning", description: "Arrive in Karimabad. Check into your hotel, freshen up, and take in the panoramic views of Rakaposhi peak.", location: "Karimabad Town", costEstimate: "PKR 0" },
            { time: "Afternoon", description: "Visit the 1,100-year-old Altit Fort. Walk through its historic organic orchards and learn about Mir of Hunza dynasty.", location: "Altit Fort", costEstimate: "PKR 800 (Entry Ticket)" },
            { time: "Evening", description: "Take a leisurely walk down Karimabad Bazaar. Pick up local handicrafts, dried apricots, and enjoy fresh walnut cake.", location: "Karimabad Bazaar", costEstimate: "PKR 1,500" }
          ]
        });
      } else if (i === 2) {
        daysItinerary.push({
          dayNumber: 2,
          title: "Baltit Fort, Eagle's Nest Sunset",
          activities: [
            { time: "Morning", description: "Hike up the steep cobblestone path to Baltit Fort, overlooking the majestic Karimabad valley with a guided tour.", location: "Baltit Fort", costEstimate: "PKR 1,000 (Ticket)" },
            { time: "Afternoon", description: "Drive up to Hoper Valley. View the dramatic black Hoper Glacier and enjoy a peaceful lunch near the fields.", location: "Hoper Glacier", costEstimate: "PKR 4,000 (Jeep fare)" },
            { time: "Evening", description: "Ascend to Duikar (Eagle's Nest), the highest viewpoint in Hunza. Capture the breathtaking sunset coloring 7 peak summits including Rakaposhi & Ladyfinger.", location: "Eagle's Nest (Duikar)", costEstimate: "PKR 500" }
          ]
        });
      } else if (i === 3) {
        daysItinerary.push({
          dayNumber: 3,
          title: "Attabad Lake Ride & Passu Cones",
          activities: [
            { time: "Morning", description: "Drive northward through the Pak-China Friendship tunnels to the turquoise-blue Attabad Lake. Go boating and jet-skiing.", location: "Attabad Lake", costEstimate: "PKR 3,500 (Boating)" },
            { time: "Afternoon", description: "Continue to Gulmit village for a cultural lunch, then visit the iconic Hussaini Suspension Bridge for a thrilling walk.", location: "Hussaini Suspension Bridge", costEstimate: "PKR 500" },
            { time: "Evening", description: "Drive up to Passu. Stop for pictures under the cathedral spire-like Passu Cones and enjoy a scrumptious dinner at Yak Grill.", location: "Passu Valley", costEstimate: "PKR 4,000" }
          ]
        });
      } else {
        daysItinerary.push({
          dayNumber: i,
          title: `Exploring Northern Wonders — Day ${i}`,
          activities: [
            { time: "Morning", description: `Embark on a scenic hike or local trek suited to your preference of ${interests.includes('Hiking') ? 'active hiking' : 'relaxing walk'} around Hunza.`, location: "Local Valleys", costEstimate: "PKR 1,000" },
            { time: "Afternoon", description: "Encounter local village weaving centers, meet skilled craftsmen, and learn local brush/fabric techniques.", location: "Gulmit Women Handicrafts", costEstimate: "PKR 1,500" },
            { time: "Evening", description: "Unwind at a bonfire dinner with traditional local music and stargazing in the pollution-free Himalayan skies.", location: "Hotel Bonfire Lounge", costEstimate: "PKR 3,000" }
          ]
        });
      }
    }
  } else if (destLower.includes('istanbul') || destLower.includes('turk')) {
    customTitle = `Immersive Ottoman & Byzantine Journey: Istanbul`;
    customOverview = `Savor the bridge between Continents! An unforgettable tour through Istanbul's epic architecture, busy spice bazaars, and scenic ferry passages. This itinerary captures the perfect blend of historical landmarks, culinary delights, and the iconic Bosphorus charm.`;
    customWeather = "Mediterranean climate. Sunny or breezy, average temperatures around 20°C. Perfect for walking tours.";
    customSafety = "9.1/10 (Safe city, monitor belongings in crowded markets like the Grand Bazaar)";
    customFoodDishes = ["Kebab Platters", "Turkish Delight & Baklava", "Balık Ekmek (Fish Sandwich)", "Simit Bread", "Turkish Coffee"];
    customFoodSpots = [
      { name: "Tarihi Sultanahmet Köftecisi", description: "Serving legendary Turkish meatballs since 1920 right in the heart of old city.", dishSuggestion: "Sultanahmet Meatballs & Ayran" },
      { name: "Hafiz Mustafa 1864", description: "An absolute palace of desserts, serving the absolute finest baklava and tea.", dishSuggestion: "Pistachio Baklava & Turkish Tea" },
      { name: "Pandeli Restaurant", description: "Beautiful historic restaurant inside the Spice Bazaar decorated with blue tiles.", dishSuggestion: "Eggplant Lamb Kebab" }
    ];
    customTips = [
      "Get an Istanbulkart at the airport to save up to 50% on trams, ferries, and subways.",
      "When visiting active mosques (like Hagia Sophia), ensure shoulders and knees are covered (scarves are available).",
      "Avoid unofficial street guides offering private factory tours; sticking to official box-offices is safer."
    ];
    customSafetyRules = [
      "Carry your passport photocopy or digital ID while touring around town.",
      "Double-check taxi meters; always ensure the driver turns on the digital fare meter.",
      "Stay clear of high-pressure rug and gem shops in back lanes."
    ];

    for (let i = 1; i <= days; i++) {
      if (i === 1) {
        daysItinerary.push({
          dayNumber: 1,
          title: "Sultanahmet Historic Core",
          activities: [
            { time: "Morning", description: "Start at the breathtaking Hagia Sophia Mosque, followed by the Blue Mosque across the green lawns.", location: "Sultanahmet Square", costEstimate: "PKR 4,500 (Hagia Sophia admission)" },
            { time: "Afternoon", description: "Explore the ancient underground Basilica Cistern and marvel at the Medusa pillar bases.", location: "Basilica Cistern", costEstimate: "PKR 4,000 (Fast Track Ticket)" },
            { time: "Evening", description: "Stroll down the historic streets of Sultanahmet and enjoy a traditional Ottoman clay pot kebab dinner.", location: "Sultanahmet Dinner", costEstimate: "PKR 3,500" }
          ]
        });
      } else if (i === 2) {
        daysItinerary.push({
          dayNumber: 2,
          title: "Bazaars & Bosphorus Cruise",
          activities: [
            { time: "Morning", description: "Get lost in the maze of the Grand Bazaar, negotiating for spices, lanterns, Turkish towels, and tea.", location: "Grand Bazaar", costEstimate: "PKR 0 (Free Entry)" },
            { time: "Afternoon", description: "Walk over to the Spice Bazaar, grab a roasted fish sandwich (Balık Ekmek) at the Eminönü docks, and board a public Bosphorus Ferry.", location: "Eminönü Docks / Ferry", costEstimate: "PKR 1,500" },
            { time: "Evening", description: "Disembark at Karaköy. Take the historic Tünel funicular to Istiklal Street and dine in Taksim area.", location: "Galata & Istiklal Street", costEstimate: "PKR 3,000" }
          ]
        });
      } else if (i === 3) {
        daysItinerary.push({
          dayNumber: 3,
          title: "Topkapi Palace & Galata Tower",
          activities: [
            { time: "Morning", description: "Visit the grand Topkapi Palace, royal pavilions, and the legendary Harem chambers overlooking the Golden Horn.", location: "Topkapi Palace", costEstimate: "PKR 7,500" },
            { time: "Afternoon", description: "Cross the Galata Bridge and climb the medieval stone Galata Tower for 360-degree panorama of Istanbul.", location: "Galata Tower", costEstimate: "PKR 3,200" },
            { time: "Evening", description: "Explore the hip, indie cafes and boutique shops of Karaköy, stopping for fresh cold-baklava.", location: "Karaköy District", costEstimate: "PKR 2,000" }
          ]
        });
      } else {
        daysItinerary.push({
          dayNumber: i,
          title: `Asian Side & Modern Istanbul — Day ${i}`,
          activities: [
            { time: "Morning", description: "Take a scenic passenger ferry to Kadıköy on the Asian side. Discover the lively fish market and neighborhood galleries.", location: "Kadıköy (Asia)", costEstimate: "PKR 600" },
            { time: "Afternoon", description: "Walk along the waterfront of Moda, enjoying chilled ice cream and watching ferries cross the Marmara Sea.", location: "Moda Coastline", costEstimate: "PKR 1,000" },
            { time: "Evening", description: "Dine on traditional Turkish meze and grilled seafood in Kadıköy's vibrant dining lanes.", location: "Kadıköy Dining District", costEstimate: "PKR 4,000" }
          ]
        });
      }
    }
  } else if (destLower.includes('tokyo') || destLower.includes('japan')) {
    customTitle = `Neon Echoes: Modern & Traditional Tokyo`;
    customOverview = `Plunge into the energy of Tokyo! Experience extreme futuristic technology alongside ancient, tranquil shrine gardens. Customized for your interests in ${interests.join(', ')}, this layout optimizes transportation and food spots to give you a pristine Tokyo venture.`;
    customWeather = "Temperate. Clear skies, brisk mornings. A perfect climate for urban walks and train hops.";
    customSafety = "9.9/10 (One of the safest global capitals on earth)";
    customFoodDishes = ["Ramen & Gyoza", "Sushi & Sashimi", "Tempura Rice Bowls", "Matcha Desserts", "Takoyaki (Octopus Balls)"];
    customFoodSpots = [
      { name: "Ichiran Ramen (Shinjuku)", description: "Voted high for individual dining booths serving customizable pork/chicken broths.", dishSuggestion: "Tonkotsu Ramen with half-boiled egg" },
      { name: "Shibuya Sky Café", description: "Stunning viewing deck looking down at the Shibuya Crossing with gourmet cocktails.", dishSuggestion: "Matcha Latte & Dorayaki Pancake" },
      { name: "Harajuku Kawaii Sweets", description: "Unreal colorful sweets, rainbow cotton candy, and cream-filled crepes.", dishSuggestion: "Strawberry Cream Crepe" }
    ];
    customTips = [
      "Rent a pocket Wi-Fi or eSIM at the airport; cellular navigation is vital to find alleys.",
      "Do not walk and eat at the same time; it is culturally polite to consume snacks right by the stall.",
      "Get a digital Suica card for apple/google wallet to glide through metro turnstiles instantly."
    ];
    customSafetyRules = [
      "Stand on the left side of escalators in Tokyo (unless marked otherwise).",
      "Keep coins in a small pouch; cash is still widely used in boutique ramen ticket machines.",
      "There are very few public trash cans; carry a small bag to store your waste until returning to hotel."
    ];

    for (let i = 1; i <= days; i++) {
      if (i === 1) {
        daysItinerary.push({
          dayNumber: 1,
          title: "Shibuya Neon Rush & Meiji Shrine",
          activities: [
            { time: "Morning", description: "Walk under the massive wooden Torii gate of Meiji Jingu Shrine. Walk through tranquil forest pathways.", location: "Meiji Jingu Shrine", costEstimate: "PKR 0" },
            { time: "Afternoon", description: "Expose yourself to the shopping streets of Harajuku (Takeshita Street) for wacky fashion and crepes.", location: "Takeshita Street", costEstimate: "PKR 1,500" },
            { time: "Evening", description: "Cross the legendary Shibuya Crossing. Head up to Shibuya Sky observation platform for sunset, then dine at a local Conveyor Belt Sushi joint.", location: "Shibuya Crossing", costEstimate: "PKR 4,800" }
          ]
        });
      } else if (i === 2) {
        daysItinerary.push({
          dayNumber: 2,
          title: "Asakusa Culture & Akihabara Otaku Culture",
          activities: [
            { time: "Morning", description: "Visit Tokyo's oldest temple, Senso-ji, in Asakusa. Browse Nakamise Street for historic snacks and souvenirs.", location: "Senso-ji Temple", costEstimate: "PKR 500" },
            { time: "Afternoon", description: "Hop the Ginza Line metro to Akihabara Electric Town. Explore multi-story retro game centers and electronics shops.", location: "Akihabara", costEstimate: "PKR 1,500" },
            { time: "Evening", description: "Head up the Tokyo Skytree for a view over the sprawling city lights, and dine in a classic Izakaya.", location: "Tokyo Skytree", costEstimate: "PKR 6,000" }
          ]
        });
      } else if (i === 3) {
        daysItinerary.push({
          dayNumber: 3,
          title: "TeamLab Digital Art & Toyosu Market",
          activities: [
            { time: "Morning", description: "Visit the world-famous teamLab Planets digital art studio. Walk through water, infinite mirror structures, and projection flowers.", location: "teamLab Planets (Toyosu)", costEstimate: "PKR 7,500 (Book in advance)" },
            { time: "Afternoon", description: "Enjoy a fresh seafood lunch at Toyosu Wholesale Market, followed by a walk around the waterside Odaiba Park.", location: "Toyosu & Odaiba", costEstimate: "PKR 4,000" },
            { time: "Evening", description: "See the giant Unicorn Gundam statue in Odaiba, and enjoy hot ramen by the bay-side terrace.", location: "Odaiba Seaside Mall", costEstimate: "PKR 2,500" }
          ]
        });
      } else {
        daysItinerary.push({
          dayNumber: i,
          title: `Shinjuku Sky & Golden Gai lanes — Day ${i}`,
          activities: [
            { time: "Morning", description: "Stroll in Shinjuku Gyoen National Garden, showing traditional Japanese gardens and green expanses.", location: "Shinjuku Gyoen", costEstimate: "PKR 1,000" },
            { time: "Afternoon", description: "Check out the Tokyo Metropolitan Government Building observatories for a FREE view of Mt. Fuji on clear days.", location: "Shinjuku West Skyscraper district", costEstimate: "PKR 0" },
            { time: "Evening", description: "Navigate the narrow drinking lanes of Omoide Yokocho (Piss Alley) for yakitori, and walk through the neon-lit Kabukicho.", location: "Shinjuku East", costEstimate: "PKR 3,500" }
          ]
        });
      }
    }
  } else {
    // General fallback template that parses input variables dynamically
    customTitle = `Unrivaled Travel Itinerary: ${destination}`;
    customOverview = `A custom-themed ${travelType.toLowerCase()} vacation designed exclusively for a group of ${companions.toLowerCase()}. Based in ${departureCity}, this path leverages PKR ${budgetPKR.toLocaleString()} budget targets to craft a memorable tour of ${destination}.`;
    
    customFoodDishes = [`${destination} Street Specialty`, `Traditional Roasted Bites`, `Chef's Choice Dessert`];
    customFoodSpots = [
      { name: "Downtown Gastronomy Club", description: "Premium eatery offering high-quality traditional dishes in a historic setting.", dishSuggestion: "House Special Platter" },
      { name: "The Local Bistro Cafe", description: "Charming cafe popular among travelers and locals for fresh, tasty pastries.", dishSuggestion: "Daily Pastry Selects" }
    ];

    for (let i = 1; i <= days; i++) {
      if (i === 1) {
        daysItinerary.push({
          dayNumber: 1,
          title: `Arrival & City Center Highlights`,
          activities: [
            { time: "Morning", description: `Warm greeting in ${destination}. Coordinate airport transfer to your hotel and settle your bags.`, location: `${destination} Central`, costEstimate: "PKR 2,000" },
            { time: "Afternoon", description: `Explore the vibrant town square. Get a feel for local architecture and do a quick orientation walk.`, location: "Historic Center", costEstimate: "PKR 1,500" },
            { time: "Evening", description: `Indulge in a welcoming meal at a highly-rated traditional tavern and enjoy local music.`, location: "Riverside Bistro", costEstimate: "PKR 3,000" }
          ]
        });
      } else if (i === 2) {
        daysItinerary.push({
          dayNumber: 2,
          title: `Culture, History & Sightseeing`,
          activities: [
            { time: "Morning", description: `Visit the central museum or royal landmark. Dive deep into the history and origins of the region.`, location: "National Museum", costEstimate: "PKR 2,500" },
            { time: "Afternoon", description: `Join a local walking tour focused on your interests in ${interests.join(' and ')}. Meet local artisans.`, location: "Old Quarters", costEstimate: "PKR 2,000" },
            { time: "Evening", description: `Watch the sunset from a high observation viewpoint, followed by modern dinner and shopping.`, location: "Scenic Deck", costEstimate: "PKR 3,500" }
          ]
        });
      } else {
        daysItinerary.push({
          dayNumber: i,
          title: `Adventure & Hidden Gems`,
          activities: [
            { time: "Morning", description: `Leave early for a day excursion. Explore local parks, hiking pathways, or a coastal beach.`, location: `${destination} Suburban Area`, costEstimate: "PKR 3,000" },
            { time: "Afternoon", description: `Enjoy a delicious lunch featuring regional ingredients at a quaint village cafe.`, location: "Village Green Café", costEstimate: "PKR 2,000" },
            { time: "Evening", description: `Return to the main city, pack up gifts, and enjoy a premium cozy dinner at the waterfront.`, location: "Bay Harbor Grill", costEstimate: "PKR 4,000" }
          ]
        });
      }
    }
  }

  // Calculate budget breakdown based on requested total budget
  const accommodationPct = 35;
  const transportPct = 25;
  const foodPct = 20;
  const activitiesPct = 15;
  const miscPct = 5;

  const budgetBreakdown: BudgetCost[] = [
    { category: "Accommodation", percentage: accommodationPct, amount: Math.round((budgetPKR * accommodationPct) / 100) },
    { category: "Transport & Flights", percentage: transportPct, amount: Math.round((budgetPKR * transportPct) / 100) },
    { category: "Food & Dinings", percentage: foodPct, amount: Math.round((budgetPKR * foodPct) / 100) },
    { category: "Activities & Tickets", percentage: activitiesPct, amount: Math.round((budgetPKR * activitiesPct) / 100) },
    { category: "Miscellaneous / Shopping", percentage: miscPct, amount: Math.round((budgetPKR * miscPct) / 100) }
  ];

  // Generate packing checklist based on travel type and destination
  const commonPacking = ["Passport & Photocopies", "Local Currency & ATM cards", "Universal Travel Adapter", "Comfortable walking shoes", "First-aid essentials & personal prescriptions"];
  const outfitPacking = travelType === "Adventure" 
    ? ["Moisture-wicking active shirts", "Warm fleece jacket", "Thermal innerwear", "Cargo pants / leggings", "Raincoat / Windbreaker"]
    : ["Smart casual shirts & trousers", "Lighter layering options", "Swimwear (if pool/nature)", "Evening dress-up attire"];
  const gearPacking = travelType === "Adventure"
    ? ["Durable backpack / daypack", "Reusable water bottle", "Sunglasses & Hat", "Trekking poles (optional)", "High SPF sunscreen"]
    : ["Portable power bank", "Compact umbrella", "Noise-cancelling headphones", "Light scarf or shawl"];
  const toiletriesPacking = ["Travel-size toothpaste & brush", "Shampoo & conditioner bars", "Sanitizer and wet wipes", "Moisturizer & lip balm", "Insect repellent"];

  const packingChecklist: PackingCategory[] = [
    { categoryName: "Core Essentials", items: commonPacking },
    { categoryName: "Clothing & Outfits", items: outfitPacking },
    { categoryName: "Gear & Devices", items: gearPacking },
    { categoryName: "Personal Care", items: toiletriesPacking }
  ];

  return {
    title: customTitle,
    overview: customOverview,
    duration: days,
    destination,
    departureCity,
    travelType,
    companions,
    totalBudgetPKR: budgetPKR,
    budgetBreakdown,
    itinerary: daysItinerary,
    packingChecklist,
    foodRecommendations: {
      dishes: customFoodDishes,
      spots: customFoodSpots
    },
    travelTips: customTips,
    safetyGuidelines: customSafetyRules,
    weatherForecast: customWeather,
    safetyRating: customSafety
  };
};

export const generateTravelPlan = async (inputs: PlannerInputs): Promise<TravelPlan> => {
  const { departureCity, destination, budgetPKR, days, travelType, companions, interests, apiKey, apiProvider } = inputs;
  
  // If no apiKey is provided, instantly return the rich mock plan
  if (!apiKey) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(generateMockPlan(inputs));
      }, 2500); // 2.5 second delay to simulate AI processing
    });
  }

  // Live call to OpenAI or Groq
  try {
    let url = '';
    let headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    let data: any = {};
    const promptString = `You are a premium travel planning AI assistant. Generate a highly detailed and cohesive travel plan based on these preferences:
    - Departure City: ${departureCity}
    - Destination: ${destination}
    - Budget in PKR: ${budgetPKR}
    - Number of Days: ${days}
    - Travel Type: ${travelType}
    - Companions: ${companions}
    - Interests: ${interests.join(', ')}

    Return your response strictly in JSON format. The JSON must match the following structure:
    {
      "title": "A short catchy title for the trip",
      "overview": "A 3-4 sentence comprehensive overview of the trip experience, set-up, and expectations.",
      "duration": ${days},
      "destination": "${destination}",
      "departureCity": "${departureCity}",
      "travelType": "${travelType}",
      "companions": "${companions}",
      "totalBudgetPKR": ${budgetPKR},
      "budgetBreakdown": [
        { "category": "Accommodation", "percentage": 35, "amount": 0 },
        { "category": "Transport & Flights", "percentage": 25, "amount": 0 },
        { "category": "Food & Dinings", "percentage": 20, "amount": 0 },
        { "category": "Activities & Tickets", "percentage": 15, "amount": 0 },
        { "category": "Miscellaneous", "percentage": 5, "amount": 0 }
      ],
      "itinerary": [
        {
          "dayNumber": 1,
          "title": "Title of Day 1",
          "activities": [
            { "time": "Morning", "description": "Specific activity description...", "location": "Specific location name", "costEstimate": "Estimated cost in PKR (e.g. PKR 1,500)" },
            { "time": "Afternoon", "description": "Specific activity description...", "location": "Specific location name", "costEstimate": "Estimated cost in PKR (e.g. PKR 2,000)" },
            { "time": "Evening", "description": "Specific activity description...", "location": "Specific location name", "costEstimate": "Estimated cost in PKR (e.g. PKR 3,000)" }
          ]
        }
      ],
      "packingChecklist": [
        {
          "categoryName": "Core Essentials",
          "items": ["Item 1", "Item 2"]
        }
      ],
      "foodRecommendations": {
        "dishes": ["Recommended local dish 1", "Recommended local dish 2"],
        "spots": [
          { "name": "Food Spot 1", "description": "Quick review...", "dishSuggestion": "Top dish to try" }
        ]
      },
      "travelTips": ["Tip 1", "Tip 2"],
      "safetyGuidelines": ["Safety guideline 1", "Safety guideline 2"],
      "weatherForecast": "A brief sentence summarizing typical weather expectations for this destination.",
      "safetyRating": "e.g., 9.2/10 (Very Safe)"
    }
    Make sure:
    1. The 'itinerary' array has exactly ${days} elements.
    2. The budgetBreakdown percentages sum up to 100% and dynamic amount fields match the PKR calculation.
    3. The responses are mature, highly realistic, mentioning actual places/dishes from local cultures.
    4. Return ONLY raw JSON, with no markdown code blocks (\`\`\`json ... \`\`\`), no text outside the JSON.`;

    if (apiProvider === 'openai') {
      url = 'https://api.openai.com/v1/chat/completions';
      headers['Authorization'] = `Bearer ${apiKey}`;
      data = {
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: promptString }],
        temperature: 0.7,
        response_format: { type: 'json_object' }
      };
    } else {
      // Groq (OpenAI-compatible)
      url = 'https://api.groq.com/openai/v1/chat/completions';
      headers['Authorization'] = `Bearer ${apiKey}`;
      data = {
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: promptString }],
        temperature: 0.7,
        response_format: { type: 'json_object' }
      };
    }

    const response = await axios.post(url, data, { headers });
    const content = response.data.choices[0].message.content;
    const parsed: TravelPlan = JSON.parse(content);
    
    // Ensure amount fields match budget
    parsed.budgetBreakdown = parsed.budgetBreakdown.map(item => ({
      ...item,
      amount: Math.round((budgetPKR * item.percentage) / 100)
    }));

    return parsed;
  } catch (error) {
    console.error('Error generating live travel plan: ', error);
    throw new Error('Failed to generate live plan. Please check your API Key / connection, or run in Demo mode.');
  }
};
