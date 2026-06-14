import React, { useState, useEffect, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
View,
Text,
StyleSheet,
TextInput,
TouchableOpacity,
FlatList,
Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

import { auth, db } from "@/firebase";

import {
collection,
addDoc,
serverTimestamp,
onSnapshot,
query,
orderBy,
updateDoc,
doc,
arrayUnion,
getDoc
} from "firebase/firestore";

export default function ChatScreen() {
const { uid, name } = useLocalSearchParams();

const [message, setMessage] = useState("");
const [messages, setMessages] = useState<any[]>([]);
const [userStatus, setUserStatus] =
  useState("Offline");
const [darkMode, setDarkMode] =
  useState(false);  

const flatListRef = useRef<FlatList>(null);

useEffect(() => {
  loadTheme();
const unsubscribeStatus =
  onSnapshot(
    doc(
      db,
      "users",
      String(uid)
    ),
    (userDoc) => {
      if (userDoc.exists()) {
        const data =
          userDoc.data();

        if (data.online) {
          setUserStatus(
            "Online"
          );
        } else {
          setUserStatus(
            "Offline"
          );

          
        }
      }
    }
  );
  const q = query(
collection(db, "messages"),
orderBy("timestamp", "asc")
);

const unsubscribe = onSnapshot(q, (snapshot) => {
  const loadedMessages: any[] = [];

  snapshot.forEach((messageDoc) => {
    const data = messageDoc.data();

    const currentUserId =
      auth.currentUser?.uid;

    const isMyChat =
      (data.senderId === currentUserId &&
        data.receiverId === uid) ||
      (data.senderId === uid &&
        data.receiverId === currentUserId);

    

const deletedFor =
  data.deletedFor || [];

if (
  deletedFor.includes(
    currentUserId
  )
) {
  return;
}

if (isMyChat) {
  loadedMessages.push({
    id: messageDoc.id,
    ...data,
  });
}
  });

  setMessages(loadedMessages);
});

return () => {
  unsubscribe();
  unsubscribeStatus();
};

}, [uid]);
const loadTheme = async () => {
  const savedTheme =
    await AsyncStorage.getItem(
      "darkMode"
    );

  if (savedTheme === "true") {
    setDarkMode(true);
  }
};

const sendMessage = async () => {
if (!message.trim()) return;

try {
  await addDoc(
    collection(db, "messages"),
    {
      senderId:
        auth.currentUser?.uid,
      receiverId: uid,
      text: message,
      timestamp:
        serverTimestamp(),
      createdAt:
        new Date().toISOString(),
    }
    
  );

  setMessage("");
} catch (error) {
  console.log(
    "Send Error:",
    error
  );
}

};

const deleteMessage = async (
  messageId: string
) => {
  Alert.alert(
    "Delete Message",
    "Delete this message only for you?",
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
            const currentUid =
              auth.currentUser?.uid;

            await updateDoc(
              doc(
                db,
                "messages",
                messageId
              ),
              {
                deletedFor:
                  arrayUnion(
                    currentUid
                  ),
              }
            );
          
} catch (error) {
console.log(
"Delete Error:",
error
);
}
},
},
]
);
};
const formatDate = (timestamp: any) => {
  if (!timestamp?.toDate) return "";

  const date = timestamp.toDate();
  const today = new Date();

  const isToday =
    date.toDateString() ===
    today.toDateString();

  if (isToday) {
    return "Today";
  }

  return date.toLocaleDateString();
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
> <View style={styles.header}>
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
    {String(
      name || "Conversation"
    )}
  </Text>

 <Text
  style={{
    color:
  userStatus === "Online"
    ? "#16A34A"
    : darkMode
    ? "#D1D5DB"
    : "#444444",
    fontSize: 13,
    marginTop: 4,
  }}
>
  {userStatus}
</Text>
</View>

```
  <FlatList
    ref={flatListRef}
    data={messages}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{
      padding: 15,
      flexGrow: 1,
    }}
    onContentSizeChange={() =>
      flatListRef.current?.scrollToEnd(
        {
          animated: true,
        }
      )
    }
    renderItem={({ item, index }) => {
      const isMe =
        item.senderId ===
        auth.currentUser?.uid;
        const previousMessage =
  messages[index - 1];

const showDate =
  !previousMessage ||
  formatDate(
    previousMessage.timestamp
  ) !==
    formatDate(item.timestamp);

      return (
  <>
    {showDate && (
      <View
        style={{
          alignSelf: "center",
          backgroundColor:
            darkMode
              ? "#374151"
              : "#E5E7EB",
          paddingHorizontal: 12,
          paddingVertical: 5,
          borderRadius: 12,
          marginVertical: 10,
        }}
      >
        <Text
          style={{
            color: darkMode
              ? "#FFFFFF"
              : "#111111",
            fontSize: 12,
            fontWeight: "600",
          }}
        >
          {formatDate(
            item.timestamp
          )}
        </Text>
      </View>
    )}

    <TouchableOpacity
          onLongPress={() =>
            deleteMessage(item.id)
          }
          activeOpacity={0.8}
          style={[
  isMe
    ? styles.sentMessage
    : styles.receivedMessage,
  !isMe && {
    backgroundColor: darkMode
      ? "#1F2937"
      : "#E5E7EB",
  },
]}
        >
          <Text
  style={
    isMe
      ? styles.sentText
      : [
          styles.receivedText,
          {
            color: darkMode
              ? "#FFFFFF"
              : "#111111",
          },
        ]
  }
>
            {item.text}
          </Text>

          <Text
  style={[
    styles.timeText,
    {
      color: isMe
        ? "rgba(255,255,255,0.75)"
        : darkMode
        ? "#D1D5DB"
        : "#666666",
    },
  ]}
>
            {item.timestamp?.toDate
              ? item.timestamp
                  .toDate()
                  .toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute:
                        "2-digit",
                    }
                  )
              : ""}
          </Text>
        </TouchableOpacity>
  </>
);
    }}
    ListEmptyComponent={
      <View
        style={
          styles.emptyContainer
        }
      >
        <Text
          style={styles.emptyTitle}
        >
          No messages yet
        </Text>
      </View>
    }
  />

  <View
  style={[
    styles.inputArea,
    {
      backgroundColor:
        darkMode
          ? "#111827"
          : "#FFFFFF",
      borderTopColor:
        darkMode
          ? "#374151"
          : "#E5E7EB",
    },
  ]}
>
    <TextInput
      placeholder="Type a message..."
      placeholderTextColor={
  darkMode
    ? "#9CA3AF"
    : "#6B7280"
}
      value={message}
      onChangeText={setMessage}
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
      style={styles.sendButton}
      onPress={sendMessage}
    >
      <Text
        style={styles.sendText}
      >
        Send
      </Text>
    </TouchableOpacity>
  </View>
</View>

);
}

const styles =
StyleSheet.create({
container: {
flex: 1,
backgroundColor:
"#FFFFFF",
},

header: {
  paddingTop: 60,
  paddingBottom: 20,
  paddingHorizontal: 20,
  borderBottomWidth: 1,
  borderBottomColor:
    "#E5E7EB",
},

name: {
  fontSize: 22,
  fontWeight: "700",
  color: "#111111",
},

emptyContainer: {
  flex: 1,
  justifyContent:
    "center",
  alignItems: "center",
},

emptyTitle: {
  fontSize: 20,
  fontWeight: "700",
},

inputArea: {
  flexDirection: "row",
  padding: 15,
  paddingBottom: 45,
  borderTopWidth: 1,
  borderTopColor:
    "#E5E7EB",
},

input: {
  flex: 1,
  borderWidth: 1,
  borderColor:
    "#D1D5DB",
  borderRadius: 12,
  paddingHorizontal: 15,
  marginRight: 10,
},

sendButton: {
  backgroundColor:
    "#2563EB",
  paddingHorizontal: 20,
  justifyContent:
    "center",
  borderRadius: 12,
},

sendText: {
  color: "#FFFFFF",
  fontWeight: "600",
},

sentMessage: {
  alignSelf: "flex-end",
  backgroundColor:
    "#60A5FA",
  padding: 12,
  borderRadius: 12,
  marginBottom: 10,
  maxWidth: "80%",
},

receivedMessage: {
  alignSelf: "flex-start",
  backgroundColor: "#E5E7EB",
  padding: 12,
  borderRadius: 12,
  marginBottom: 10,
  maxWidth: "80%",
},

sentText: {
  color: "#FFFFFF",
},

receivedText: {
  color: "#FFFFFF",
},

timeText: {
  fontSize: 11,
  color: "#444444",
  marginTop: 4,
  textAlign: "right",
},


});
