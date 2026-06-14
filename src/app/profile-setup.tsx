import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import {
  useState,
  useEffect,
} from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { auth, db } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";


export default function ProfileSetupScreen() {
  const [name, setName] = useState("");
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
  const saveProfile = async () => {
    if (!name.trim()) {
      Alert.alert(
        "Name Required",
        "Please enter your name."
      );
      return;
    }

    try {
      const user = auth.currentUser;

      if (!user) {
        Alert.alert(
          "Error",
          "User not found."
        );
        return;
      }

      await AsyncStorage.setItem(
        "userName",
        name
      );

      await setDoc(
        doc(
          db,
          "users",
          user.uid
        ),
        {
          uid: user.uid,
          email: user.email,
          name: name,
          online: true,
          createdAt:
            new Date().toISOString(),
        }
      );

      Alert.alert(
        "Success",
        "Profile saved successfully."
      );

      router.replace("/chats");
    } catch (error: any) {
      Alert.alert(
        "Error",
        error?.message ||
          "Unknown error"
      );
    }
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
    styles.logo,
    {
      color: darkMode
        ? "#60A5FA"
        : "#2563EB",
    },
  ]}
>
        ShChat
      </Text>

      <Text
  style={[
    styles.title,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
        Create Profile
      </Text>

      <TextInput
        placeholder="Your Name"
        style={[
  styles.input,
  {
    backgroundColor:
      darkMode
        ? "#1F2937"
        : "#FFFFFF",
    color:
      darkMode
        ? "#FFFFFF"
        : "#111111",
  },
]}
placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={saveProfile}
      >
        <Text style={styles.buttonText}>
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 25,
    justifyContent: "center",
  },

  logo: {
    fontSize: 42,
    fontWeight: "800",
    color: "#2563EB",
    textAlign: "center",
    marginBottom: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
});