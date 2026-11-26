
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { router } from "expo-router";


import { places } from "@/data/places";
import { useSaved } from "@/lib/saved_store";
import { colors } from "@/lib/theme";
import { Bar } from "@/components/bottom_bar";


const wburg = {

    latitude: 36.737,
    longitude: -84.162,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,

}

export default function MainScreen() {

    const { is_saved, toggle_saved } = useSaved();
    const [map_region, set_map_region] = useState(wburg);
    const [loading, set_loading] = useState(true)


    useEffect(() => {

        async function find_user() {

            try {
                const { status } = await Location.requestForegroundPermissionsAsync();

                if (status === "granted") {

                    const map_position = await Location.getCurrentPositionAsync({});

                    set_map_region({
                        latitude: map_position.coords.latitude,
                        longitude: map_position.coords.longitude,
                        latitudeDelta: 0.02,
                        longitudeDelta: 0.02,
                    });
                }
            } finally {
                set_loading(false);
            }

        }

        find_user();

    }, []);


    function open_place(id: string) {
        router.push({ pathname: "/narration/[id]", params: { id } })
    }


    return (

        <SafeAreaView style={styles.container} edges={["top"]}>

            <Text style={styles.title}>WIlliamsbutg</Text>

            {loading ? (
                <View style={[styles.map, styles.center]}>
                    <Text style={styles.muted}>Finding your location...</Text>
                </View>
            ) : (
                <MapView style={styles.map} initialRegion={map_region} showsUserLocation>
                    {places.map((place) => (
                        <Marker
                            key={place.id}
                            coordinate={{ latitude: place.lat, longitude: place.long }}
                            title={place.name}
                            onCalloutPress={() => open_place(place.id)}
                        />
                    ))}
                </MapView>
            )}

            <ScrollView style={styles.list}>
                {places.map((place) => (

                    <Pressable key={place.id} style={styles.row} onPress={() => open_place(place.id)}>

                        <Text style={styles.row_name}>{place.name}</Text>

                        <Pressable hitSlop={10} onPress={() => toggle_saved(place.id)}>
                            <Text style={[styles.heart, is_saved(place.id) && styles.heart_saved]}>
                                {is_saved(place.id) ? "♥" : "♡"}
                            </Text>
                        </Pressable>

                    </Pressable>
                ))}
            </ScrollView>

            <Bar />

        </SafeAreaView>


    );



}




const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: colors.background
    },

    title: {
        color: colors.text,
        fontSize: 22,
        fontWeight: "700",
        padding: 16,
    },

    map: {
        height: "40%",
    },
    center: {
        justifyContent: "center",
        alignItems: "center",
    },
    muted: {
        color: colors.text_muted,
    },
    list: {
        flex: 1,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.card_border,
    },
    row_name: {
        flex: 1,
        color: colors.text,
        fontSize: 16,

    },
    heart: {
        color: colors.text_muted,
        fontSize: 22,
    },
    heart_saved: {
        color: colors.accent,
    },

})



