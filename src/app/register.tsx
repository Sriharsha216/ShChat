import { router } from "expo-router";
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

import { auth } from "@/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");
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

  const createAccount = async () => {
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        "Error",
        "Please fill all fields"
      );
      return;
    }

    if (
      password !== confirmPassword
    ) {
      Alert.alert(
        "Error",
        "Passwords do not match"
      );
      return;
    }

    try {
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await AsyncStorage.setItem(
  "userName",
  name
);

      router.replace(
        "/profile-setup"
      );
    } catch (error: any) {
      Alert.alert(
        "Account Creation Failed",
        error.message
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
        Create Account
      </Text>

      <TextInput
        placeholder="Name"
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
        value={name}
        onChangeText={setName}
      />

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

      <TextInput
        placeholder="Confirm Password"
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
        value={confirmPassword}
        onChangeText={
          setConfirmPassword
        }
        secureTextEntry
      />

      <TouchableOpacity
        style={styles.button}
        onPress={createAccount}
      >
        <Text style={styles.buttonText}>
          Create Account
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={
          styles.secondaryButton
        }
        onPress={() =>
          router.back()
        }
      >
        <Text
          style={
            styles.secondaryText
          }
        >
          Already have an account?
          Login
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