import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

type SettingsScreenProps = Record<string, never>;

export default function SettingsScreen(_: SettingsScreenProps) {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  const handleLanguagePress = () => {
    Alert.alert("Language", "Select your preferred language", [
      { text: "English", onPress: () => setLanguage("English") },
      { text: "العربية", onPress: () => setLanguage("العربية") },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleAboutPress = () => {
    Alert.alert(
      "About Wasel",
      "Version 1.0.0\n\nFast delivery right to your doorstep.\n\n© 2025 Wasel App"
    );
  };

  const handlePrivacyPress = () => {
    Alert.alert(
      "Privacy Policy",
      "We respect your privacy. Your personal information is secure and will never be shared with third parties."
    );
  };

  const handleTermsPress = () => {
    Alert.alert(
      "Terms of Service",
      "By using Wasel, you agree to our terms of service and community guidelines."
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#FF7A00"
              />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>Enable Notifications</Text>
                <Text style={styles.settingDescription}>
                  Receive order updates and promotions
                </Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#E0E0E0", true: "#FF7A00" }}
              thumbColor="#FFFFFF"
            />
          </View>

          {notificationsEnabled && (
            <>
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons name="mail-outline" size={24} color="#FF7A00" />
                  <View style={styles.settingTextContainer}>
                    <Text style={styles.settingLabel}>Email Notifications</Text>
                    <Text style={styles.settingDescription}>
                      Get updates via email
                    </Text>
                  </View>
                </View>
                <Switch
                  value={emailNotifications}
                  onValueChange={setEmailNotifications}
                  trackColor={{ false: "#E0E0E0", true: "#FF7A00" }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <Ionicons
                    name="phone-portrait-outline"
                    size={24}
                    color="#FF7A00"
                  />
                  <View style={styles.settingTextContainer}>
                    <Text style={styles.settingLabel}>Push Notifications</Text>
                    <Text style={styles.settingDescription}>
                      Receive push notifications on your device
                    </Text>
                  </View>
                </View>
                <Switch
                  value={pushNotifications}
                  onValueChange={setPushNotifications}
                  trackColor={{ false: "#E0E0E0", true: "#FF7A00" }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleLanguagePress}
            activeOpacity={0.7}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="language-outline" size={24} color="#FF7A00" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>Language</Text>
                <Text style={styles.settingDescription}>{language}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#FF7A00"
              />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>
                  Two-Factor Authentication
                </Text>
                <Text style={styles.settingDescription}>
                  Add an extra layer of security
                </Text>
              </View>
            </View>
            <Switch
              value={false}
              onValueChange={() =>
                Alert.alert(
                  "Coming Soon",
                  "This feature will be available soon!"
                )
              }
              trackColor={{ false: "#E0E0E0", true: "#FF7A00" }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handlePrivacyPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="lock-closed-outline" size={24} color="#FF7A00" />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>Privacy Policy</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleTermsPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingInfo}>
              <Ionicons
                name="document-text-outline"
                size={24}
                color="#FF7A00"
              />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>Terms of Service</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleAboutPress}
            activeOpacity={0.7}
          >
            <View style={styles.settingInfo}>
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#FF7A00"
              />
              <View style={styles.settingTextContainer}>
                <Text style={styles.settingLabel}>About</Text>
                <Text style={styles.settingDescription}>Version 1.0.0</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() =>
              Alert.alert(
                "Delete Account",
                "Are you sure you want to delete your account? This action cannot be undone.",
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Delete",
                    style: "destructive",
                    onPress: () =>
                      Alert.alert(
                        "Account Deletion",
                        "This feature is not available yet."
                      ),
                  },
                ]
              )
            }
            activeOpacity={0.7}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="trash-outline" size={24} color="#F44336" />
              <View style={styles.settingTextContainer}>
                <Text style={[styles.settingLabel, { color: "#F44336" }]}>
                  Delete Account
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#FFF8F0",
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    letterSpacing: -0.5,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
    marginLeft: 4,
    letterSpacing: -0.3,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
  },
});
