import React, { createContext, useContext, useState, ReactNode } from "react";
import { PastOrder } from "../data/pastOrders";
import pastOrdersData from "../data/pastOrders";

type OrdersContextType = {
  orders: PastOrder[];
  addOrder: (restaurant: string, totalKD: number) => void;
};

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<PastOrder[]>(pastOrdersData);

  const addOrder = (restaurant: string, totalKD: number) => {
    const newOrder: PastOrder = {
      id: `o${Date.now()}`,
      restaurant,
      totalKD,
      status: "preparing",
      date: new Date().toISOString(),
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrdersProvider");
  }
  return context;
};
