import { router } from "expo-router";
import {
  useState,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { auth, db } from "@/firebase";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  updateDoc,
  doc,
} from "firebase/firestore";


export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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

  const loginUser = async () => {
    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = auth.currentUser;

if (user) {
  await updateDoc(
    doc(db, "users", user.uid),
    {
      online: true,
    }
  );
}

      router.replace("/chats");
    } catch (error: any) {
      Alert.alert("Login Failed", error.message);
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
>ShChat</Text>

      <Text
  style={[
    styles.title,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>Welcome</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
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
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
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
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={loginUser}
      >
        <Text style={styles.buttonText}>
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/register")}
      >
        <Text style={styles.secondaryText}>
          Create Account
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    padding: 25,
  },

  logo: {
    fontSize: 42,
    fontWeight: "800",
    color: "#2563EB",
    textAlign: "center",
    marginBottom: 30,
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
    fontSize: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },

  secondaryButton: {
    marginTop: 15,
  },

  secondaryText: {
    textAlign: "center",
    color: "#2563EB",
    fontSize: 16,
    fontWeight: "600",
  },
});