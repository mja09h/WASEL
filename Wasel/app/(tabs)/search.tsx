import React, { useState, useMemo } from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import restaurants from "../../data/restaurants";
import menuItems from "../../data/menuItems";

type SearchScreenProps = Record<string, never>;

export default function SearchScreen(_: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return { restaurants: [], menuItems: [] };
    }

    const query = searchQuery.toLowerCase().trim();
    
    const filteredRestaurants = restaurants.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.toLowerCase().includes(query)
    );

    const filteredMenuItems = menuItems.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );

    return { restaurants: filteredRestaurants, menuItems: filteredMenuItems };
  }, [searchQuery]);

  const hasResults = filteredResults.restaurants.length > 0 || filteredResults.menuItems.length > 0;
  const showEmptyState = searchQuery.trim() === "";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Search</Text>
        <Text style={styles.subtitle}>
          Find restaurants, cuisines, and dishes quickly
        </Text>
      </View>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={24} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for restaurants or dishes..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery("")}
            style={styles.clearButton}
          >
            <Ionicons name="close-circle" size={24} color="#999" />
          </TouchableOpacity>
        )}
      </View>
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {showEmptyState ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color="#FF7A00" />
            <Text style={styles.emptyTitle}>Start searching</Text>
            <Text style={styles.emptySubtitle}>
              Type in the search bar above to find restaurants and dishes
            </Text>
          </View>
        ) : !hasResults ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color="#FF7A00" />
            <Text style={styles.emptyTitle}>No results found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching for something else
            </Text>
          </View>
        ) : (
          <View>
            {filteredResults.restaurants.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Restaurants</Text>
                {filteredResults.restaurants.map((restaurant) => (
                  <TouchableOpacity
                    key={restaurant.id}
                    style={styles.resultCard}
                    onPress={() => router.push(`/restaurant/${restaurant.id}`)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.resultIcon}>
                      <Ionicons name="restaurant" size={24} color="#FF7A00" />
                    </View>
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultTitle}>{restaurant.name}</Text>
                      <Text style={styles.resultSubtitle}>{restaurant.cuisine}</Text>
                    </View>
                    <View style={styles.ratingBadge}>
                      <Ionicons name="star" color="#FFD700" size={14} />
                      <Text style={styles.ratingText}>
                        {restaurant.rating.toFixed(1)}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {filteredResults.menuItems.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Menu Items</Text>
                {filteredResults.menuItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.resultCard}
                    activeOpacity={0.8}
                  >
                    <View style={styles.resultIcon}>
                      <Ionicons name="fast-food" size={24} color="#FF7A00" />
                    </View>
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultTitle}>{item.name}</Text>
                      <Text style={styles.resultSubtitle} numberOfLines={1}>
                        {item.description}
                      </Text>
                    </View>
                    <Text style={styles.priceText}>{item.priceKD.toFixed(3)} KD</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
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
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#666",
    lineHeight: 22,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: "400",
    color: "#1a1a1a",
    paddingVertical: 16,
  },
  clearButton: {
    marginLeft: 8,
    padding: 4,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    minHeight: 400,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 24,
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  emptySubtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: "#666",
    textAlign: "center",
    lineHeight: 22,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  resultCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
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
  resultIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFF8F0",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  resultInfo: {
    flex: 1,
    marginRight: 12,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  resultSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FF7A00",
    marginLeft: 4,
  },
  priceText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FF7A00",
  },
});


