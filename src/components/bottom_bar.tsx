import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useSaved } from "@/lib/saved_store";
import { colors } from "@/lib/theme";

export function Bar() {

    const insets = useSafeAreaInsets();
    const { saved_ids, last_played_id } = useSaved();

    function open_guide() {

        const guide_id = last_played_id ?? saved_ids[0];

        if (!guide_id) {

            Alert.alert("There are no spots in your Saved Sopts list, save one first.");
            return;

        }

        router.push({ pathname: "/narration/[id]", params: { id: guide_id } })

    }

    function make_route() {

        Alert.alert("Nothing")

    }

    return (

        <View style={[styles.bar, { paddingBottom: insets.bottom + 5 }]}>

            <Pressable style={styles.button} onPress={() => router.push("/saved_spots")}>
                <Text style={styles.label}>SavedSpots</Text>
            </Pressable>

            <Pressable style={[styles.button, styles.main_button]} onPress={make_route}>
                <Text style={styles.main_label}>Make ROute</Text>
            </Pressable>

            <Pressable style={styles.button} onPress={open_guide}>
                <Text style={styles.label}>Guide</Text>
            </Pressable>


        </View>

    );





}



const styles = StyleSheet.create({

    bar: {
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingTop: 10,
        backgroundColor: colors.card,
    },

    button: {
        paddingVertical: 10,
        paddingHorizontal: 14
    },

    main_button: {
        backgroundColor: colors.accent,
        borderRadius: 20
    },

    label: {
        color: colors.text_muted,
        fontWeight: "600"
    },

    main_label: {
        color: colors.text,
        fontWeight: "700"
    },


})

