import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { OrdersProvider } from "../contexts/OrdersContext";

const RootLayout = () => {
  return (
    <OrdersProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </OrdersProvider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({});
