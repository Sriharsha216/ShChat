import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  useEffect,
  useState,
} from "react";
import * as ImagePicker from "expo-image-picker";

import {
View,
Text,
TextInput,
TouchableOpacity,
StyleSheet,
Alert,
Image,
} from "react-native";

export default function EditProfileScreen() {
const [name, setName] = useState("");
const [photo, setPhoto] = useState("");
const [darkMode, setDarkMode] =
  useState(false);
useEffect(() => {
loadProfile();
loadTheme();
}, []);

const loadProfile = async () => {
const savedName =
await AsyncStorage.getItem("userName");

const savedPhoto =
  await AsyncStorage.getItem("profilePhoto");

if (savedName) {
  setName(savedName);
}

if (savedPhoto) {
  setPhoto(savedPhoto);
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

const pickImage = async () => {
const result =
await ImagePicker.launchImageLibraryAsync({
mediaTypes:
ImagePicker.MediaTypeOptions.Images,
allowsEditing: true,
aspect: [1, 1],
quality: 1,
});

if (!result.canceled) {
  setPhoto(result.assets[0].uri);
}

};

const saveProfile = async () => {
if (!name.trim()) {
Alert.alert(
"Error",
"Please enter a name"
);
return;
}
await AsyncStorage.setItem(
  "userName",
  name
);

await AsyncStorage.setItem(
  "profilePhoto",
  photo
);

Alert.alert(
  "Success",
  "Profile updated"
);

router.back();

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
    styles.title,
    {
      color: darkMode
        ? "#FFFFFF"
        : "#111111",
    },
  ]}
>
Edit Profile </Text>

```
  <TouchableOpacity
    style={styles.photoButton}
    onPress={pickImage}
  >
    {photo ? (
      <Image
        source={{ uri: photo }}
        style={styles.photo}
      />
    ) : (
      <View style={styles.photoPlaceholder}>
        <Text style={styles.photoText}>
          Select Photo
        </Text>
      </View>
    )}
  </TouchableOpacity>

  <TextInput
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
    placeholder="Enter your name"
    value={name}
    onChangeText={setName}
  />

  <TouchableOpacity
    style={styles.button}
    onPress={saveProfile}
  >
    <Text style={styles.buttonText}>
      Save Changes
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

title: {
fontSize: 30,
fontWeight: "800",
color: "#2563EB",
marginBottom: 25,
textAlign: "center",
},

photoButton: {
alignItems: "center",
marginBottom: 25,
},

photo: {
width: 130,
height: 130,
borderRadius: 65,
},

photoPlaceholder: {
width: 130,
height: 130,
borderRadius: 65,
backgroundColor: "#E5E7EB",
justifyContent: "center",
alignItems: "center",
},

photoText: {
color: "#2563EB",
fontWeight: "700",
},

input: {
borderWidth: 1,
borderColor: "#D1D5DB",
borderRadius: 12,
padding: 15,
fontSize: 16,
marginBottom: 20,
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
