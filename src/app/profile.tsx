import { router } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
} from "react-native";
import { auth, db } from "@/firebase";
import { updatePassword } from "firebase/auth";
import {
  deleteUser,
  signOut,
} from "firebase/auth";
import { updateDoc, doc } from "firebase/firestore";

export default function ProfileScreen() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] =
  useState(false);

  useEffect(() => {
  loadProfile();
  loadTheme();
}, []);

  const loadProfile = async () => {
    const savedName = await AsyncStorage.getItem("userName");

    if (savedName) {
      setName(savedName);
    }
  };
  const loadTheme = async () => {
  const savedTheme =
    await AsyncStorage.getItem(
      "darkMode"
    );

  if (savedTheme === "true") {
    setDarkMode(true);
  }
};

  const handleDeleteAccount = async () => {
  Alert.alert(
    "Delete Account",
    "Are you sure you want to delete your account?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const user =
              auth.currentUser;

            if (user) {
              await deleteUser(user);

              await AsyncStorage.removeItem(
                "userName"
              );

              router.replace("/login");
            }
          } catch (error) {
            console.log(
              "Delete Account Error:",
              error
            );
          }
        },
      },
    ]
  );
};
const changePassword = async () => {
  try {
    const user = auth.currentUser;

    if (!user) {
      return;
    }

    await updatePassword(
      user,
      "12345678"
    );

    Alert.alert(
      "Success",
      "Password changed successfully."
    );
  } catch (error: any) {
    Alert.alert(
      "Error",
      error.message
    );
  }
}; 
const handleLogout = async () => {
  try {
    
    const user = auth.currentUser;

if (user) {
  console.log(
    new Date().toISOString()
  );

  await updateDoc(
    doc(db, "users", user.uid),
    {
      online: false,
      lastSeen:
        new Date().toISOString(),
    }
  );
}
    await signOut(auth);

    await AsyncStorage.removeItem(
      "userName"
    );

    router.replace("/login");
  } catch (error) {
    console.log(
      "Logout Error:",
      error
    );
  }
};
  const firstLetter =
    name.length > 0 ? name.charAt(0).toUpperCase() : "?";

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
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{firstLetter}</Text>
      </View>

      <Text
  style={[
    styles.name,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
        {name || "No Name Set"}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Profile Status</Text>
        <Text style={styles.value}>
          Profile information saved locally
        </Text>
      </View>
      <View style={styles.card}>
  <Text style={styles.label}>
    Dark Mode
  </Text>

  <Switch
  value={darkMode}
  onValueChange={async (value) => {
    setDarkMode(value);

    await AsyncStorage.setItem(
      "darkMode",
      String(value)
    );
  }}
/>
</View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/edit-profile")}
      >
        <Text style={styles.buttonText}>
          Edit Profile
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
  style={styles.button}
  onPress={() =>
    router.push(
      "/change-password"
    )
  }
>
  <Text style={styles.buttonText}>
    Change Password
  </Text>
</TouchableOpacity>

      <TouchableOpacity
  style={styles.deleteButton}
  onPress={handleDeleteAccount}
>
  <Text style={styles.buttonText}>
    Delete Account
  </Text>
</TouchableOpacity>

<TouchableOpacity
  style={styles.logoutButton}
  onPress={handleLogout}
>
  <Text style={styles.buttonText}>
    Logout
  </Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    paddingTop: 70,
    paddingHorizontal: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 48,
    fontWeight: "700",
  },

  name: {
    fontSize: 30,
    fontWeight: "800",
    marginTop: 20,
    color: "#111111",
    marginBottom: 30,
  },

  card: {
    width: "100%",
    backgroundColor: "#F8FAFC",
    padding: 18,
    borderRadius: 14,
    marginBottom: 15,
  },

  label: {
    fontSize: 13,
    color: "#64748B",
    marginBottom: 5,
  },

  value: {
    fontSize: 16,
    color: "#111111",
  },

  button: {
    marginTop: 25,
    backgroundColor: "#2563EB",
    width: "100%",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  deleteButton: {
  marginTop: 12,
  backgroundColor: "#EF4444",
  width: "100%",
  padding: 16,
  borderRadius: 14,
  alignItems: "center",
},
  logoutButton: {
  marginTop: 12,
  backgroundColor: "#64748B",
  width: "100%",
  padding: 16,
  borderRadius: 14,
  alignItems: "center",
},
});