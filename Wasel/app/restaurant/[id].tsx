import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import menuItems from "../../data/menuItems";
import restaurants from "../../data/restaurants";

type RestaurantDetailProps = Record<string, never>;

export default function RestaurantDetailScreen(_: RestaurantDetailProps) {
  const { id } = useLocalSearchParams();
  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Restaurant not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerCard}>
        <Text style={styles.title}>{restaurant.name}</Text>
        <View style={styles.metaContainer}>
          <View style={styles.metaBadge}>
            <Text style={styles.rating}>{restaurant.rating.toFixed(1)} ⭐</Text>
          </View>
          <View style={styles.metaBadge}>
            <Text style={styles.time}>{restaurant.deliveryTime}</Text>
          </View>
        </View>
        <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuItemsTitle}>Menu Items</Text>

        {menuItems.map((item) => (
          <TouchableOpacity
            style={styles.menuItem}
            key={item.id}
            onPress={() => {
              router.push({
                pathname: `/item/${item.id}`,
                params: { restaurantId: restaurant.id },
              });
            }}
            activeOpacity={0.8}
          >
            <View style={styles.menuItemInfo}>
              <Text style={styles.menuItemName}>{item.name}</Text>
              <Text style={styles.menuItemDescription}>{item.description}</Text>
            </View>
            <View style={styles.menuItemButton}>
              <Text style={styles.menuItemButtonText}>
                {item.priceKD.toFixed(3)} KD
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  metaContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  metaBadge: {
    backgroundColor: "#FFF8F0",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 6,
  },
  rating: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FF7A00",
  },
  time: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FF7A00",
  },
  cuisine: {
    fontSize: 16,
    fontWeight: "500",
    color: "#666",
    textAlign: "center",
  },
  menuSection: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  menuItemsTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 20,
    marginBottom: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItemInfo: {
    flex: 1,
    marginRight: 16,
  },
  menuItemName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  menuItemDescription: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
    lineHeight: 20,
  },
  menuItemButton: {
    backgroundColor: "#FF7A00",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    shadowColor: "#FF7A00",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  menuItemButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.3,
  },
});
