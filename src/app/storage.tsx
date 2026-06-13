import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";

export default function StorageScreen() {
  const [darkMode, setDarkMode] =
  useState(false);

useEffect(() => {
  loadTheme();

  const interval = setInterval(() => {
    loadTheme();
  }, 500);

  return () =>
    clearInterval(interval);
}, []);

const loadTheme = async () => {
  const savedTheme =
    await AsyncStorage.getItem(
      "darkMode"
    );

  setDarkMode(
    savedTheme === "true"
  );
};
  return (
    <View
  style={[
    styles.container,
    {
      backgroundColor:
        darkMode
          ? "#111827"
          : "#FFFFFF",
    },
  ]}
>
      <Text
  style={[
    styles.title,
    {
      color: darkMode
        ? "#60A5FA"
        : "#2563EB",
    },
  ]}
>
        Storage
      </Text>

      <Text
  style={[
    styles.text,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#666666",
    },
  ]}
>
        Storage management coming soon.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    paddingTop: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 20,
  },

  text: {
    fontSize: 16,
    color: "#666666",
  },
});