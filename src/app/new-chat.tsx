import React, {
  useEffect,
  useState,
} from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";

import { collection, getDocs } from "firebase/firestore";
import { db, auth } from "@/firebase";

export default function NewChatScreen() {
  const [searchEmail, setSearchEmail] =
  useState("");

const [foundUser, setFoundUser] =
  useState<any>(null);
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
const searchUser = async () => {
  try {
    const querySnapshot =
      await getDocs(
        collection(db, "users")
      );

    let userFound = null;

    querySnapshot.forEach(
      (document) => {
        const data =
          document.data();

        if (
          data.email
            ?.toLowerCase()
            .trim() ===
          searchEmail
            .toLowerCase()
            .trim()
        ) {
          userFound = data;
        }
      }
    );

    setFoundUser(userFound);
  } catch (error) {
    console.log(
      "Search Error:",
      error
    );
  }
};
useEffect(() => {
  loadTheme();
}, []);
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
>New Chat</Text>
<TextInput
  placeholder="Enter Email"
  placeholderTextColor="#9CA3AF"
  value={searchEmail}
  onChangeText={setSearchEmail}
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
  onPress={searchUser}
>
  <Text style={styles.buttonText}>
    Search
  </Text>
</TouchableOpacity>
{foundUser && (
  <TouchableOpacity
    style={[
      styles.userCard,
      {
        backgroundColor:
          darkMode
            ? "#1F2937"
            : "#FFFFFF",
      },
    ]}
    onPress={() =>
      router.push({
        pathname: "/chat",
        params: {
          uid: foundUser.uid,
          name: foundUser.name,
        },
      })
    }
  >
    <View style={styles.avatar}>
      <Text style={styles.avatarText}>
        {foundUser.name
          ?.charAt(0)
          ?.toUpperCase()}
      </Text>
    </View>

    <View>
      <Text
        style={[
          styles.userName,
          {
            color: darkMode
              ? "#FFFFFF"
              : "#111111",
          },
        ]}
      >
        {foundUser.name}
      </Text>

      <Text
        style={[
          styles.userEmail,
          {
            color: darkMode
              ? "#D1D5DB"
              : "#666666",
          },
        ]}
      >
        {foundUser.email}
      </Text>
    </View>
  </TouchableOpacity>
)}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>
          Back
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
    paddingTop: 60,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2563EB",
    marginBottom: 20,
  },

  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 10,
  },

  emptyText: {
    color: "#666666",
    textAlign: "center",
    fontSize: 16,
  },

  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111111",
  },

  userEmail: {
    color: "#666666",
    marginTop: 3,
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
  input: {
  borderWidth: 1,
  borderColor: "#D1D5DB",
  borderRadius: 12,
  padding: 15,
  marginBottom: 12,
},
});