import { SavedProvider } from "@/lib/saved_store";
import { Stack } from "expo-router";
import { colors } from "@/lib/theme"

export default function RootLayout() {
  return (
    <SavedProvider>
      <Stack screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background }
      }} />

    </SavedProvider>
  )
}
