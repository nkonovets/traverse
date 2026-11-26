import { createContext, useContext, useState, type ReactNode } from "react";
import { preload_spot } from "@/data/places";

type SavedStore = {

    saved_ids: string[];
    is_saved: (id: string) => boolean;
    toggle_saved: (id: string) => void;
    last_played_id: string | null;
    set_last_played_id: (id: string) => void;

};

const SavedContext = createContext<SavedStore | null>(null);

export function SavedProvider({ children }: { children: ReactNode }) {


    const [saved_ids, set_saved_ids] = useState<string[]>(preload_spot);
    const [last_played_id, set_last_played_id] = useState<string | null>(null);
    function is_saved(id: string) {

        return saved_ids.includes(id);
    }
    function toggle_saved(id: string) {
        set_saved_ids((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id],);
    }

    return (

        <SavedContext.Provider
            value={{
                saved_ids,
                is_saved,
                toggle_saved,
                last_played_id,
                set_last_played_id,
            }}
        >
            {children}
        </SavedContext.Provider>


    );
}

export function useSaved() {

    const store = useContext(SavedContext);
    if (!store) throw new Error("useSaved must be used inside SavedProvider");
    return store;
}
