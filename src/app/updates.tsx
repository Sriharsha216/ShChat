import {
  View,
  Text,
  StyleSheet,
} from "react-native";
import React from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";
import BottomNav from "@/components/BottomNav";

export default function UpdatesScreen() {
  const [darkMode, setDarkMode] =
  useState(false);

useEffect(() => {
  loadTheme();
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
    styles.header,
    {
      color: darkMode
        ? "#60A5FA"
        : "#2563EB",
    },
  ]}
>Updates</Text>

      <View style={styles.content}>
        <Text
  style={[
    styles.title,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>No updates available</Text>
        <Text
  style={[
    styles.subtitle,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#666666",
    },
  ]}
>
          Status updates and announcements will appear here.
        </Text>
      </View>

      <BottomNav active="updates" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2563EB",
    marginTop: 60,
    marginLeft: 20,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#666666",
    fontSize: 16,
  },
});