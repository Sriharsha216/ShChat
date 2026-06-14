import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  useEffect,
  useState,
} from "react";
import { getDoc } from "firebase/firestore";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";

import BottomNav from "@/components/BottomNav";
import { auth, db } from "@/firebase";

import {
  collection,
  onSnapshot,
  getDocs,
  deleteDoc,
  doc,
  query,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";

export default function ChatsScreen() {
  const [name, setName] = useState("");
  const [chatList, setChatList] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [hiddenChats, setHiddenChats] =
  useState<string[]>([]);
  const [darkMode, setDarkMode] =
  useState(false);

  useEffect(() => {
    loadProfile();
    loadTheme();

    const unsubscribe = onSnapshot(
      collection(db, "messages"),
      async (snapshot) => {
        const currentUid = auth.currentUser?.uid;

        const conversations: any = {};

        snapshot.forEach((doc) => {
          const data = doc.data();
          const deletedFor =
  data.deletedFor || [];

if (
  deletedFor.includes(
    currentUid
  )
) {
  return;
}

          const isMine =
            data.senderId === currentUid ||
            data.receiverId === currentUid;

          if (!isMine) return;

          const otherUserId =
            data.senderId === currentUid
              ? data.receiverId
              : data.senderId;

          const oldMessage =
            conversations[otherUserId];

          if (
            !oldMessage ||
            (data.timestamp &&
              oldMessage.timestamp &&
              data.timestamp.seconds >
                oldMessage.timestamp.seconds)
          ) {
            conversations[otherUserId] = data;
          }
        });

        const usersSnapshot = await collection(
          db,
          "users"
        );

        const usersData: any[] = [];

        const usersDocs =
          await import("firebase/firestore").then(
            ({ getDocs }) =>
              getDocs(usersSnapshot)
          );

        usersDocs.forEach((doc) => {
          usersData.push(doc.data());
        });

        const finalChats = Object.keys(
          conversations
        ).map((uid) => {
          const user = usersData.find(
            (u) => u.uid === uid
          );

          return {
            uid,
            name: user?.name || "Unknown User",
            email: user?.email || "",
            lastMessage:
              conversations[uid]?.text || "",
            timestamp:
              conversations[uid]?.timestamp,
          };
        });

        finalChats.sort((a, b) => {
          const aTime =
            a.timestamp?.seconds || 0;
          const bTime =
            b.timestamp?.seconds || 0;

          return bTime - aTime;
        });

        const visibleChats =
  finalChats.filter(
    (chat) =>
      !hiddenChats.includes(
        chat.uid
      )
  );

setChatList(visibleChats);
      }
    );

    return () => unsubscribe();
  }, []);
  

const loadProfile = async () => {
  const currentUser =
  auth.currentUser;

if (currentUser) {
  const userDoc =
    await getDoc(
      doc(
        db,
        "users",
        currentUser.uid
      )
    );

  if (userDoc.exists()) {
    setName(
      userDoc.data().name || ""
    );
  }
}
  const savedHiddenChats =
  await AsyncStorage.getItem(
    "hiddenChats"
  );

if (savedHiddenChats) {
  setHiddenChats(
    JSON.parse(savedHiddenChats)
  );
}

};
const loadTheme = async () => {
  const savedTheme =
    await AsyncStorage.getItem(
      "darkMode"
    );

  setDarkMode(
    savedTheme === "true"
  );
};

const deleteChat = async (
  otherUserId: string
) => {
  Alert.alert(
    "Delete Chat",
    "Delete entire conversation?",
    [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const currentUid =
  auth.currentUser?.uid;

const messagesQuery = query(
  collection(db, "messages")
);

const snapshot =
  await getDocs(messagesQuery);

for (const messageDoc of snapshot.docs) {
  const data = messageDoc.data();

  const isThisChat =
    (data.senderId === currentUid &&
      data.receiverId === otherUserId) ||
    (data.senderId === otherUserId &&
      data.receiverId === currentUid);

  if (isThisChat) {
    await updateDoc(
      doc(
        db,
        "messages",
        messageDoc.id
      ),
      {
        deletedFor:
          arrayUnion(currentUid),
      }
    );
  }
}
          try {
            const currentUid =
              auth.currentUser?.uid;

            const updatedChats = [
  ...hiddenChats,
  otherUserId,
];

setHiddenChats(updatedChats);
setChatList((prev) =>
  prev.filter(
    (chat) => chat.uid !== otherUserId
  )
);

await AsyncStorage.setItem(
  "hiddenChats",
  JSON.stringify(updatedChats)
);
          } catch (error) {
            console.log(
              "Delete Chat Error:",
              error
            );
          }
        },
      },
    ]
  );
};
  const firstLetter =
    name.length > 0
      ? name.charAt(0).toUpperCase()
      : "?";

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
      <View style={styles.header}>
        <Text style={styles.logo}>
          ShChat
        </Text>

        <TouchableOpacity
  style={styles.profileIcon}
  onPress={() =>
    router.push("/profile")
  }
>
  <Text style={styles.profileText}>
    {firstLetter}
  </Text>
</TouchableOpacity>
      </View>

      <TextInput
      placeholder="Search conversations..."
      placeholderTextColor="#9CA3AF"
      style={[
  styles.searchBar,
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
      value={search}
      onChangeText={setSearch}
      />

      <FlatList
        data={chatList.filter((chat) =>
        chat.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    )}
        keyExtractor={(item) => item.uid}
        renderItem={({ item }) => (
          <TouchableOpacity
  style={[
  styles.chatCard,
  {
    borderBottomColor:
      darkMode
        ? "#374151"
        : "#F3F4F6",
  },
]}
  onLongPress={() =>
    deleteChat(item.uid)
  }
            onPress={() =>
              router.push({
                pathname: "/chat",
                params: {
                  uid: item.uid,
                  name: item.name,
                },
              })
            }
          >
            <View style={styles.avatar}>
              <Text
                style={styles.avatarText}
              >
                {item.name
                  ?.charAt(0)
                  ?.toUpperCase()}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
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
  {item.name}
</Text>

              <Text
  style={[
    styles.lastMessage,
    {
      color: darkMode
        ? "#D1D5DB"
        : "#666666",
    },
  ]}
                numberOfLines={1}
              >
                {item.lastMessage}
              </Text>
            </View>

            <Text
  style={[
    styles.time,
    {
      color: darkMode
        ? "#9CA3AF"
        : "#888888",
    },
  ]}
>
              {item.timestamp?.toDate
                ? item.timestamp
                    .toDate()
                    .toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                : ""}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          router.push("/new-chat")
        }
      >
        <Text style={styles.fabText}>
          +
        </Text>
      </TouchableOpacity>

      <BottomNav active="chats" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 60,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  logo: {
    fontSize: 32,
    fontWeight: "800",
    color: "#2563EB",
  },

  profileIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  profileText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  searchBar: {
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    padding: 16,
    backgroundColor: "#F9FAFB",
    marginBottom: 10,
  },

  chatCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  userName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111111",
  },

  lastMessage: {
    color: "#666666",
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    color: "#888888",
  },

  fab: {
    position: "absolute",
    bottom: 100,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  fabText: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "bold",
  },
});
