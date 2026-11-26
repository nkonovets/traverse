import type { Place } from "@/lib/narration_mode";

export const places: Place[] = [

    {
        id: "courthouse",
        name: "Whitley County Courthouse",
        city: "Williamsburg, KY",
        lat: 36.7437,
        long: -84.1598,
    },

    {
        id: "ucumberlands",
        name: "University of the cumberlands",
        city: "Williamsburg, KY",
        lat: 36.7364,
        long: -84.1659,
    },

    {
        id: "downtow",
        name: "Historic Williamsburg",
        city: "Williamsburg, KY",
        lat: 36.7254,
        long: -84.1648,
    },


];

export const preload_spot: string[] = ["courthouse"];

export function find_place(id: string): Place | undefined {
    return places.find((place) => place.id === id);
}



