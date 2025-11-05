import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import menuItems from "../../data/menuItems";
import restaurants from "../../data/restaurants";
import { useOrders } from "../../contexts/OrdersContext";

type ItemDetailProps = Record<string, never>;

export default function ItemDetailScreen(_: ItemDetailProps) {
  const { id, restaurantId } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);
  const { addOrder } = useOrders();
  const router = useRouter();

  const item = menuItems.find((item) => item.id === id);
  const restaurant = restaurantId
    ? restaurants.find((r) => r.id === restaurantId)
    : null;

  if (!item) {
    return (
      <View style={styles.container}>
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>Item not found</Text>
        </View>
      </View>
    );
  }

  const totalPrice = (item.priceKD * quantity).toFixed(3);

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    if (restaurant) {
      const total = item.priceKD * quantity;
      addOrder(restaurant.name, total);
      router.push("/(tabs)/orders");
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {restaurant && (
        <View style={styles.headerCard}>
          <Text style={styles.restaurantName}>{restaurant.name}</Text>
        </View>
      )}

      <View style={styles.itemCard}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.itemPriceLabel}>Price</Text>
          <Text style={styles.itemPrice}>{item.priceKD.toFixed(3)} KD</Text>
        </View>
      </View>

      <View style={styles.quantityCard}>
        <Text style={styles.quantityLabel}>Quantity</Text>
        <View style={styles.quantitySelector}>
          <TouchableOpacity
            style={[
              styles.quantityButton,
              quantity === 1 && styles.quantityButtonDisabled,
            ]}
            activeOpacity={0.7}
            onPress={handleDecrease}
            disabled={quantity === 1}
          >
            <Text style={styles.quantityButtonText}>-</Text>
          </TouchableOpacity>
          <View style={styles.quantityDisplay}>
            <Text style={styles.quantityText}>{quantity}</Text>
          </View>
          <TouchableOpacity
            style={styles.quantityButton}
            activeOpacity={0.7}
            onPress={handleIncrease}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalPriceLabel}>Total</Text>
        <Text style={styles.totalPriceValue}>{totalPrice} KD</Text>
      </View>

      <TouchableOpacity
        style={styles.addToCartButton}
        activeOpacity={0.8}
        onPress={handleAddToCart}
      >
        <Ionicons name="cart" size={20} color="#fff" style={styles.cartIcon} />
        <Text style={styles.addToCartButtonText}>Add to Cart</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
  },
  errorCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    margin: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF7A00",
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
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
  restaurantName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FF7A00",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  itemCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    marginHorizontal: 16,
    marginBottom: 16,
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
  itemName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  itemDescription: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
    marginBottom: 20,
    fontWeight: "400",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  itemPriceLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  itemPrice: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FF7A00",
    letterSpacing: 0.5,
  },
  quantityCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    marginHorizontal: 16,
    marginBottom: 16,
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
  quantityLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 16,
    textAlign: "center",
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  quantityButton: {
    backgroundColor: "#FF7A00",
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF7A00",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    marginHorizontal: 16,
  },
  quantityButtonDisabled: {
    backgroundColor: "#cccccc",
    shadowOpacity: 0.1,
  },
  quantityButtonText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    lineHeight: 28,
  },
  quantityDisplay: {
    minWidth: 60,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#FFF8F0",
    borderRadius: 12,
  },
  quantityText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FF7A00",
  },
  totalCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 24,
    marginHorizontal: 16,
    marginBottom: 24,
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
  totalPriceLabel: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    letterSpacing: 0.5,
  },
  totalPriceValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FF7A00",
    letterSpacing: 0.5,
  },
  addToCartButton: {
    backgroundColor: "#FF7A00",
    paddingVertical: 18,
    paddingHorizontal: 32,
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FF7A00",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cartIcon: {
    marginRight: 8,
  },
  addToCartButtonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 0.5,
  },
});
