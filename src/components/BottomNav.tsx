import { router } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  active: "chats" | "calls" | "updates" | "settings";
};

export default function BottomNav({ active }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.replace("/chats")}
      >
        <Ionicons
          name="chatbubble-outline"
          size={24}
          color={active === "chats" ? "#2563EB" : "#777777"}
        />
        <Text
          style={[
            styles.item,
            active === "chats" && styles.active,
          ]}
        >
          Chats
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.replace("/calls")}
      >
        <Ionicons
          name="call-outline"
          size={24}
          color={active === "calls" ? "#2563EB" : "#777777"}
        />
        <Text
          style={[
            styles.item,
            active === "calls" && styles.active,
          ]}
        >
          Calls
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.replace("/updates")}
      >
        <Ionicons
          name="notifications-outline"
          size={24}
          color={active === "updates" ? "#2563EB" : "#777777"}
        />
        <Text
          style={[
            styles.item,
            active === "updates" && styles.active,
          ]}
        >
          Updates
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.replace("/settings")}
      >
        <Ionicons
          name="settings-outline"
          size={24}
          color={active === "settings" ? "#2563EB" : "#777777"}
        />
        <Text
          style={[
            styles.item,
            active === "settings" && styles.active,
          ]}
        >
          Settings
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  height: 85,
  paddingBottom: 30,

  position: "relative",
  top: -10,

  borderTopWidth: 1,
  borderTopColor: "#E5E7EB",

  flexDirection: "row",
  justifyContent: "space-around",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
},

  tab: {
    alignItems: "center",
    justifyContent: "center",
  },

  active: {
    color: "#2563EB",
    fontWeight: "700",
  },

  item: {
    color: "#777777",
    fontSize: 12,
    marginTop: 4,
  },
});