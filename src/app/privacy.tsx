import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";

export default function PrivacyScreen() {
  const [darkMode, setDarkMode] =
  useState(false);

const loadTheme = async () => {
  const savedTheme =
    await AsyncStorage.getItem(
      "darkMode"
    );

  setDarkMode(
    savedTheme === "true"
  );
};

useEffect(() => {
  loadTheme();

  const interval = setInterval(() => {
    loadTheme();
  }, 500);

  return () =>
    clearInterval(interval);
}, []);
  return (
    <ScrollView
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
        Privacy Policy
      </Text>

      <Text
  style={[
    styles.text,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#333333",
    },
  ]}
>
        ShChat respects your privacy.
        Your chats and account
        information are stored
        securely.
      </Text>

      <Text
  style={[
    styles.text,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#333333",
    },
  ]}
>
        We do not sell or share
        your personal information
        with third parties.
      </Text>

      <Text
  style={[
    styles.text,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#333333",
    },
  ]}
>
        Users are responsible for
        the content they send
        through the application.
      </Text>

      <Text
  style={[
    styles.text,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#333333",
    },
  ]}
>
        By using ShChat, you agree
        to this privacy policy.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 20,
    color: "#2563EB",
  },

  text: {
    fontSize: 16,
    color: "#333333",
    lineHeight: 26,
    marginBottom: 15,
  },
});