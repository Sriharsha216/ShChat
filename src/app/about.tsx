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
export default function AboutScreen() {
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
    styles.title,
    {
      color: darkMode
        ? "#60A5FA"
        : "#2563EB",
    },
  ]}
>
        About ShChat
      </Text>

      <View
  style={[
    styles.card,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
>
        <Text
  style={[
    styles.label,
    {
      color: darkMode
        ? "#9CA3AF"
        : "#64748B",
    },
  ]}
>
          App Name
        </Text>

        <Text
  style={[
    styles.value,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
          ShChat
        </Text>
      </View>

      <View
  style={[
    styles.card,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
>
        <Text
  style={[
    styles.label,
    {
      color: darkMode
        ? "#9CA3AF"
        : "#64748B",
    },
  ]}
>
          Version
        </Text>

        <Text
  style={[
    styles.value,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
          1.0.1
        </Text>
      </View>

      <View
  style={[
    styles.card,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
>
        <Text
  style={[
    styles.label,
    {
      color: darkMode
        ? "#9CA3AF"
        : "#64748B",
    },
  ]}
>
          Developer
        </Text>

        <Text
  style={[
    styles.value,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
          Sri Harsha Nunna
        </Text>
      </View>

      <View
  style={[
    styles.card,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
>
        <Text
  style={[
    styles.label,
    {
      color: darkMode
        ? "#9CA3AF"
        : "#64748B",
    },
  ]}
>
          Built With
        </Text>

        <Text
  style={[
    styles.value,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
          React Native + Firebase
        </Text>
      </View>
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
    marginBottom: 25,
  },

  card: {
    backgroundColor: "#F8FAFC",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
  },

  label: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 5,
  },

  value: {
    fontSize: 16,
    color: "#111111",
    fontWeight: "600",
  },
});