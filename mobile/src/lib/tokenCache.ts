import AsyncStorage from "@react-native-async-storage/async-storage";

/** Storage adapter used by Supabase to persist the user's session. */
export const tokenCache = {
  getItem: (key: string) => AsyncStorage.getItem(key),
  setItem: (key: string, value: string) => AsyncStorage.setItem(key, value),
  removeItem: (key: string) => AsyncStorage.removeItem(key),
};
