import { find_place } from "@/data/places";
import { useSaved } from "@/lib/saved_store";
import { colors } from "@/lib/theme";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SavedSpotsScreen() {
    const { saved_ids, toggle_saved } = useSaved();
    const [openid, set_openid] = useState<string | null>(null);
    const [mapid, set_mapid] = useState<string | null>(null);

    function open_toggle(id: string) {
        set_openid(openid === id ? null : id);
        set_mapid(null);
    }

    function map_toggle(id: string) {
        set_mapid(mapid === id ? null : id);
    }

    return (
        <SafeAreaView style={{ flex: 1, padding: 16 }}>

            <Pressable onPress={() => router.back()}>
                <Text style={{ color: colors.accent }}>Back</Text>
            </Pressable>

            <Text style={{ color: colors.text, fontSize: 24 }}>Saved Spots</Text>

            {saved_ids.length === 0 &&
                <Text style={{ color: colors.text_muted }}>No saved spots yet. Tap ♡ on the main screen.</Text>}

            <ScrollView>
                {saved_ids.map((id) => {
                    const place = find_place(id);
                    if (!place) return null;
                    const is_open = openid === id;

                    return (
                        <View key={id} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.card_border }}>

                            <Pressable onPress={() => open_toggle(id)}>
                                <Text style={{ color: colors.text, fontSize: 18 }}>
                                    {is_open ? "▾ " : "▸ "}{place.name}
                                </Text>
                            </Pressable>

                            {is_open &&
                                <View style={{ gap: 10, marginTop: 10, paddingLeft: 16 }}>

                                    <Pressable onPress={() => router.push({ pathname: "/narration/[id]", params: { id } })}>
                                        <Text style={{ color: colors.accent }}>Narrate</Text>
                                    </Pressable>

                                    <Pressable onPress={() => map_toggle(id)}>
                                        <Text style={{ color: colors.accent }}>{mapid === id ? "Hide map" : "Show on map"}</Text>
                                    </Pressable>

                                    <Pressable onPress={() => toggle_saved(id)}>
                                        <Text style={{ color: "red" }}>Delete</Text>
                                    </Pressable>

                                    {mapid === id &&
                                        <MapView
                                            style={{ height: 200 }}
                                            initialRegion={{
                                                latitude: place.lat,
                                                longitude: place.long,
                                                latitudeDelta: 0.01,
                                                longitudeDelta: 0.01,
                                            }}
                                        >
                                            <Marker coordinate={{ latitude: place.lat, longitude: place.long }} title={place.name} />
                                        </MapView>}
                                </View>}
                        </View>
                    );
                })}
            </ScrollView>

        </SafeAreaView>
    );
}