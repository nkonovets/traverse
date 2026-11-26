import * as Speech from "expo-speech";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const MODEL = "gemini-3.8-flash";
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

export type Place = {
    id: string;
    name: string;
    city: string;
    lat: number;
    long: number;
};


export type NarrationOptions = {

    tone: "tour_guide" | "formal_official" | "local_funny_man";
    complexity: "simple" | "detailed";
    theme: "history" | "authorship" | "overall";
};

export const DEFAULT_OPTIONS: NarrationOptions = {
    tone: "tour_guide",
    complexity: "simple",
    theme: "overall",
};


const cache = new Map<string, string>();

export async function generate_narration_text(place: Place, options: NarrationOptions): Promise<string> {

    const cache_key = `${place.id}-${options.tone}-${options.complexity}-${options.theme}`;
    const place_cache = cache.get(cache_key);
    if (place_cache) return place_cache;

    else if (!API_KEY) throw new Error("Check if the API key is properly linked to your app");

    const theme_text = options.theme === "overall" ? "history, authorship, and impact" : options.theme;
    const tone_text = options.tone.replaceAll("_", " ");


    const narration_prompt = `You are a local tour guide. Write a 60–90 second spoken narration about "${place.name}"${place.city ? ` in ${place.city}` : ''} (coordinates ${place.lat}, ${place.long}). Tone: ${tone_text}. Level of detail: ${options.complexity}. Focus on: ${theme_text}. Use plain spoken English with no headings, lists, or emojis. Leave out any fact you are not sure about.`;

    const response = await fetch(URL, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: narration_prompt }] }] }),

    });

    if (!response.ok) throw new Error(`Gemini ${response.status}: ${await response.text()}`);

    const received_data = await response.json();

    const narration_text: string = received_data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("").trim() ?? "";

    if (!narration_text) throw new Error("nothing returned by the generator");



    cache.set(cache_key, narration_text);
    return narration_text;

}

export function start_speaking(text: string, onDone?: () => void) {

    Speech.stop();

    Speech.speak(text, {
        language: "en-US",
        rate: 0.95,
        onDone,
        onStopped: onDone,
        onError: onDone
    });

}

export function stop_narration() {

    Speech.stop();

}

export async function narrate_place(place: Place, options: NarrationOptions, onDone?: () => void): Promise<string> {

    const text = await generate_narration_text(place, options);
    start_speaking(text, onDone);


    return text;

}

