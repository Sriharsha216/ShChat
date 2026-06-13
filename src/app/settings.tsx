import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
View,
Text,
StyleSheet,
TouchableOpacity,
} from "react-native";

import BottomNav from "@/components/BottomNav";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";

export default function SettingsScreen() {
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
return ( <View
  style={[
    styles.container,
    {
      backgroundColor:
        darkMode
          ? "#111827"
          : "#FFFFFF",
    },
  ]}
> <Text
  style={[
    styles.header,
    {
      color: darkMode
        ? "#60A5FA"
        : "#2563EB",
    },
  ]}
>
Settings </Text>

```
  <View style={styles.content}>
   <TouchableOpacity
  style={[
    styles.item,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
  onPress={() =>
    router.push("/profile")
  }
>
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="person-outline"
      size={22}
      color={
        darkMode
          ? "#FFFFFF"
          : "#111111"
      }
    />

    <Text
      style={[
        styles.itemText,
        {
          color: darkMode
            ? "#FFFFFF"
            : "#111111",
          marginLeft: 12,
        },
      ]}
    >
      Profile
    </Text>
  </View>
</TouchableOpacity>

    <TouchableOpacity
  style={[
    styles.item,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
  onPress={() =>
    router.push("/privacy")
  }
>
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="lock-closed-outline"
      size={22}
      color={
        darkMode
          ? "#FFFFFF"
          : "#111111"
      }
    />

    <Text
      style={[
        styles.itemText,
        {
          color: darkMode
            ? "#FFFFFF"
            : "#111111",
          marginLeft: 12,
        },
      ]}
    >
      Privacy
    </Text>
  </View>
</TouchableOpacity>

    <TouchableOpacity
  style={[
    styles.item,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
  onPress={() =>
    router.push(
      "/notifications"
    )
  }
>
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="notifications-outline"
      size={22}
      color={
        darkMode
          ? "#FFFFFF"
          : "#111111"
      }
    />

    <Text
      style={[
        styles.itemText,
        {
          color: darkMode
            ? "#FFFFFF"
            : "#111111",
          marginLeft: 12,
        },
      ]}
    >
      Notifications
    </Text>
  </View>
</TouchableOpacity>

    <TouchableOpacity
  style={[
    styles.item,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
  onPress={() =>
    router.push("/storage")
  }
>
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="folder-outline"
      size={22}
      color={
        darkMode
          ? "#FFFFFF"
          : "#111111"
      }
    />

    <Text
      style={[
        styles.itemText,
        {
          color: darkMode
            ? "#FFFFFF"
            : "#111111",
          marginLeft: 12,
        },
      ]}
    >
      Storage
    </Text>
  </View>
</TouchableOpacity>

   <TouchableOpacity
  style={[
    styles.item,
    {
      backgroundColor:
        darkMode
          ? "#1F2937"
          : "#F8FAFC",
    },
  ]}
  onPress={() =>
    router.push("/about")
  }
>
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    <Ionicons
      name="information-circle-outline"
      size={22}
      color={
        darkMode
          ? "#FFFFFF"
          : "#111111"
      }
    />

    <Text
      style={[
        styles.itemText,
        {
          color: darkMode
            ? "#FFFFFF"
            : "#111111",
          marginLeft: 12,
        },
      ]}
    >
      About ShChat
    </Text>
  </View>
</TouchableOpacity>
  </View>

  <BottomNav active="settings" />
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
padding: 20,
marginTop: 20,
},

item: {
backgroundColor: "#F8FAFC",
padding: 18,
borderRadius: 14,
marginBottom: 12,
},

itemText: {
fontSize: 18,
fontWeight: "600",
color: "#111111",
},
});
