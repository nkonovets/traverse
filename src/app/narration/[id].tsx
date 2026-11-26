
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


import { find_place } from "@/data/places";
import { narrate_place, stop_narration } from "@/lib/narration_mode";
import { useSaved } from "@/lib/saved_store";
import { colors } from "@/lib/theme";


export default function NarrationScreen() {

    const { id } = useLocalSearchParams<{ id: string }>();
    const place = find_place(id);
    const { set_last_played_id } = useSaved();

    const [status, set_status] = useState<"idle" | "loading" | "playing">("idle");
    const [script, set_script] = useState("");
    const [error, set_error] = useState("");


    useEffect(() => {
        return () => stop_narration();
    }, []);

    async function handle_play_narration() {
        if (!place) return;
        set_error("")
        set_status("loading")

        try {

            const text = await narrate_place(place, () => set_status("idle"));

            set_script(text)
            set_status("playing")
            set_last_played_id(place.id);


        } catch (e) {
            set_error(String(e));
            set_status("idle")
        }
    }

    function handle_stop_narration() {
        stop_narration();
        set_status("idle")

    }

    if (!place) {
        return <Text style={{ color: colors.text }}> Place is not found</Text>;
    } []


    return (
        <SafeAreaView style={{ flex: 1, padding: 16 }}>

            <Pressable onPress={() => router.back()}>
                <Text style={{ color: colors.accent }}>Back</Text>
            </Pressable>

            <Text style={{ color: colors.text, fontSize: 20 }}>{place.name}</Text>


            {status === "idle" &&
                <Pressable onPress={handle_play_narration}>
                    <Text style={{ color: colors.accent, fontSize: 30 }}>Play Audio Guide</Text>
                </Pressable>

            }


            {status === "playing" &&
                <Pressable onPress={handle_stop_narration}>
                    <Text style={{ color: colors.accent, fontSize: 30 }}>Stop Audio Guide</Text>
                </Pressable>
            }

            {status === "loading" && <ActivityIndicator />}

            {error ? <Text style={{ color: "red", fontSize: 18 }}>{error}</Text> : null}


            <ScrollView>
                <Text style={{ color: colors.text }}>{script}</Text>
            </ScrollView>


        </SafeAreaView>



    )

}