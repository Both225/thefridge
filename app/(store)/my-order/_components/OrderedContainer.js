"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

import { getOrders } from "@/app/_services/orders/ordersService";

import OrderCalendar from "./OrderCalendar";
import Loading from "@/app/loading";
import OrderedList from "./OrderedList";

function OrderedContainer() {
  const [selectedDate, setSelectedDate] = useState(() =>
    format(new Date(), "yyyy-MM-dd"),
  );
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedDate) return;

    let cancelled = false;

    async function fetchOrders() {
      setLoading(true);

      try {
        const { orders } = await getOrders(selectedDate);
        if (!cancelled) setOrders(orders || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        if (!cancelled) setOrders([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  return (
    <main className="space-y-4">
      {selectedDate && (
        <OrderCalendar value={selectedDate} onDateChange={setSelectedDate} />
      )}

      {loading ? <Loading /> : <OrderedList orders={orders} />}
    </main>
  );
}

export default OrderedContainer;
