import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import restaurants from "../../data/restaurants";
import { useRouter } from "expo-router";

type HomeScreenProps = Record<string, never>;

export default function HomeScreen(_: HomeScreenProps) {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Fast Delivery to Your Doorstep</Text>
        <Text style={styles.headerSubtitle}>
          Discover amazing restaurants near you
        </Text>
      </View>
      <ScrollView
        style={styles.restaurants}
        showsVerticalScrollIndicator={false}
      >
        {restaurants.map((restaurant) => (
          <TouchableOpacity
            key={restaurant.id}
            style={styles.restaurantCard}
            onPress={() => router.push(`/restaurant/${restaurant.id}`)}
            activeOpacity={0.8}
          >
            <View style={styles.restaurantHeader}>
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>{restaurant.name}</Text>
                <Text style={styles.restaurantCuisine}>
                  {restaurant.cuisine}
                </Text>
              </View>
              <View style={styles.ratingBadge}>
                <Ionicons name="star" color="#FFD700" size={16} />
                <Text style={styles.ratingText}>
                  {restaurant.rating.toFixed(1)}
                </Text>
              </View>
            </View>
            <View style={styles.deliveryInfo}>
              <Ionicons name="time-outline" color="#FF7A00" size={16} />
              <Text style={styles.deliveryTime}>{restaurant.deliveryTime}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#FFF8F0",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#666",
    letterSpacing: 0.2,
  },
  restaurants: {
    flex: 1,
    paddingHorizontal: 16,
  },
  restaurantCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  restaurantHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  restaurantInfo: {
    flex: 1,
    marginRight: 12,
  },
  restaurantName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  restaurantCuisine: {
    fontSize: 14,
    fontWeight: "500",
    color: "#666",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ratingText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FF7A00",
    marginLeft: 4,
  },
  deliveryInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  deliveryTime: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FF7A00",
  },
});
