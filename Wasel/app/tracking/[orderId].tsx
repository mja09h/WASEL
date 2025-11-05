import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useOrders } from "../../contexts/OrdersContext";
import { PastOrder } from "../../data/pastOrders";

type TrackingScreenProps = Record<string, never>;

const getStatusColor = (status: PastOrder["status"]) => {
  switch (status) {
    case "delivered":
      return "#4CAF50";
    case "cancelled":
      return "#F44336";
    case "refunded":
      return "#FF9800";
    case "preparing":
      return "#2196F3";
    default:
      return "#666";
  }
};

const getStatusIcon = (status: PastOrder["status"]) => {
  switch (status) {
    case "delivered":
      return "checkmark-circle";
    case "cancelled":
      return "close-circle";
    case "refunded":
      return "refresh-circle";
    case "preparing":
      return "time";
    default:
      return "receipt";
  }
};

const getStatusSteps = (status: PastOrder["status"]) => {
  const allSteps = [
    { key: "preparing", label: "Preparing", icon: "restaurant" },
    { key: "prepared", label: "Ready", icon: "checkmark-circle" },
    { key: "delivered", label: "Delivered", icon: "location" },
  ];

  if (status === "cancelled" || status === "refunded") {
    return allSteps.map((step) => ({
      ...step,
      completed: false,
      active: false,
    }));
  }

  if (status === "delivered") {
    return allSteps.map((step) => ({
      ...step,
      completed: true,
      active: false,
    }));
  }

  if (status === "preparing") {
    return allSteps.map((step, index) => ({
      ...step,
      completed: index === 0,
      active: index === 0,
    }));
  }

  return allSteps;
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function TrackingScreen(_: TrackingScreenProps) {
  const { orderId } = useLocalSearchParams();
  const { orders } = useOrders();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <View style={styles.container}>
        <View style={styles.errorCard}>
          <Ionicons name="alert-circle" size={48} color="#F44336" />
          <Text style={styles.errorText}>Order not found</Text>
        </View>
      </View>
    );
  }

  const statusColor = getStatusColor(order.status);
  const statusIcon = getStatusIcon(order.status);
  const steps = getStatusSteps(order.status);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Order Tracking</Text>
        <Text style={styles.subtitle}>Order #{order.id.toUpperCase()}</Text>
      </View>

      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.restaurantName}>{order.restaurant}</Text>
            <Text style={styles.orderDate}>{formatDate(order.date)}</Text>
          </View>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: `${statusColor}15` },
            ]}
          >
            <Ionicons name={statusIcon} size={20} color={statusColor} />
            <Text style={[styles.statusText, { color: statusColor }]}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Text>
          </View>
        </View>

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalAmount}>{order.totalKD.toFixed(3)} KD</Text>
        </View>
      </View>

      {order.status !== "cancelled" && order.status !== "refunded" && (
        <View style={styles.trackingCard}>
          <Text style={styles.trackingTitle}>Order Status</Text>
          <View style={styles.stepsContainer}>
            {steps.map((step, index) => (
              <View key={step.key} style={styles.stepContainer}>
                <View style={styles.stepLine}>
                  {index > 0 && (
                    <View
                      style={[
                        styles.stepLineConnector,
                        step.completed && styles.stepLineConnectorActive,
                      ]}
                    />
                  )}
                </View>
                <View
                  style={[
                    styles.stepIcon,
                    step.completed && styles.stepIconCompleted,
                    step.active && styles.stepIconActive,
                  ]}
                >
                  <Ionicons
                    name={step.completed ? step.icon : step.icon + "-outline"}
                    size={24}
                    color={step.completed || step.active ? statusColor : "#ccc"}
                  />
                </View>
                <Text
                  style={[
                    styles.stepLabel,
                    (step.completed || step.active) && styles.stepLabelActive,
                  ]}
                >
                  {step.label}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {(order.status === "cancelled" || order.status === "refunded") && (
        <View style={styles.messageCard}>
          <Ionicons
            name={statusIcon}
            size={48}
            color={statusColor}
            style={styles.messageIcon}
          />
          <Text style={[styles.messageText, { color: statusColor }]}>
            {order.status === "cancelled"
              ? "This order has been cancelled"
              : "This order has been refunded"}
          </Text>
        </View>
      )}
    </ScrollView>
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
  errorCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#F44336",
    marginTop: 16,
  },
  orderCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  restaurantName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  orderDate: {
    fontSize: 14,
    fontWeight: "400",
    color: "#666",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
    textTransform: "capitalize",
  },
  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FF7A00",
  },
  trackingCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  trackingTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 24,
    letterSpacing: -0.3,
  },
  stepsContainer: {
    gap: 24,
  },
  stepContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepLine: {
    width: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  stepLineConnector: {
    width: 2,
    height: 30,
    backgroundColor: "#E0E0E0",
    position: "absolute",
    top: -30,
  },
  stepLineConnectorActive: {
    backgroundColor: "#4CAF50",
  },
  stepIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  stepIconCompleted: {
    backgroundColor: "#E8F5E9",
  },
  stepIconActive: {
    backgroundColor: "#E3F2FD",
  },
  stepLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#999",
    flex: 1,
  },
  stepLabelActive: {
    color: "#1a1a1a",
    fontWeight: "600",
  },
  messageCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 16,
    padding: 32,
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
  messageIcon: {
    marginBottom: 16,
  },
  messageText: {
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});
