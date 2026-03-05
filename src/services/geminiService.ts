import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface TripPlan {
  destination: string;
  budget: string;
  days: number;
  preferences: string[];
}

export interface ItineraryDay {
  day: number;
  activities: {
    time: string;
    activity: string;
    location: string;
    cost: string;
  }[];
  foodSuggestions: string[];
}

export interface ItineraryResponse {
  itinerary: ItineraryDay[];
  totalEstimatedCost: string;
  nearbyAttractions: string[];
  travelRouteSuggestions: string;
}

export async function generateItinerary(plan: TripPlan): Promise<ItineraryResponse> {
  const prompt = `Generate a budget-friendly travel itinerary for students traveling to ${plan.destination} for ${plan.days} days with a budget of ${plan.budget}. 
  Preferences: ${plan.preferences.join(", ")}.
  Include places to visit, food suggestions, and estimated cost.
  Return the response in a structured JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          itinerary: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.NUMBER },
                activities: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      time: { type: Type.STRING },
                      activity: { type: Type.STRING },
                      location: { type: Type.STRING },
                      cost: { type: Type.STRING },
                    },
                  },
                },
                foodSuggestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
            },
          },
          totalEstimatedCost: { type: Type.STRING },
          nearbyAttractions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          travelRouteSuggestions: { type: Type.STRING },
        },
        required: ["itinerary", "totalEstimatedCost", "nearbyAttractions", "travelRouteSuggestions"],
      },
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  return JSON.parse(text);
}
