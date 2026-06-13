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
} from "react-native";
import { Alert } from "react-native";
import { auth } from "@/firebase";
import { router } from "expo-router";
import {
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function ChangePasswordScreen() {
  const [currentPassword,
  setCurrentPassword] =
  useState("");
    const [newPassword, setNewPassword] =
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

  if (savedTheme === "true") {
    setDarkMode(true);
  }
};
  const handleUpdatePassword =
  async () => {
    if (
      !newPassword ||
      !confirmPassword
    ) {
      Alert.alert(
        "Error",
        "Fill all fields"
      );
      return;
    }

    if (
      newPassword !==
      confirmPassword
    ) {
      Alert.alert(
        "Error",
        "Passwords do not match"
      );
      return;
    }

    try {
      const user =
        auth.currentUser;

      if (!user) return;
      const credential =
  EmailAuthProvider.credential(
    user.email || "",
    currentPassword
  );

await reauthenticateWithCredential(
  user,
  credential
);

      await updatePassword(
        user,
        newPassword
      );

      Alert.alert(
        "Success",
        "Password updated successfully"
      );
      await auth.signOut();

router.replace("/login");
    } catch (error: any) {
      Alert.alert(
        "Error",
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
    styles.title,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
        Change Password
      </Text>

     <TextInput
  placeholder="Current Password"
  placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
  secureTextEntry
  value={currentPassword}
  onChangeText={
    setCurrentPassword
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
/>
      <TextInput
        placeholder="New Password"
        placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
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
      />

      <TextInput
        placeholder="Confirm Password"
        placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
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
      />

     <TouchableOpacity
  style={styles.button}
  onPress={
    handleUpdatePassword
  }
>
        <Text style={styles.buttonText}>
          Update Password
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "700",
  },
});