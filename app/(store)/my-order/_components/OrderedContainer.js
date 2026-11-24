"use client";

import { useState, useEffect, Suspense } from "react";
import dayjs from "dayjs";

import { getOrders } from "@/app/_services/orders/ordersService";

import OrderCalendar from "./OrderCalendar";
import Loading from "@/app/loading";
import OrderedList from "./OrderedList";

function OrderedContainer({ initialOrders }) {
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD"),
  );

  const [orders, setOrders] = useState(initialOrders);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);

      try {
        const { orders } = await getOrders(selectedDate);
        setOrders(orders || []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [selectedDate]);

  if (loading) return <Loading />;

  return (
    <main className="space-y-4">
      <OrderCalendar onDateChange={setSelectedDate} />

      <Suspense fallback={<Loading />}>
        <OrderedList orders={orders} />
      </Suspense>
    </main>
  );
}

export default OrderedContainer;
