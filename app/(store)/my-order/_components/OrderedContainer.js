"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";

import { getOrders } from "@/app/_services/orders/ordersService";

import Loading from "@/app/loading";

import OrderCalendar from "./OrderCalendar";
import OrderedList from "./OrderedList";

function OrderedContainer() {
  const [selectedDate, setSelectedDate] = useState(() =>
    format(new Date(), "yyyy-MM-dd"),
  );
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);

      try {
        const { orders } = await getOrders(selectedDate);
        setOrders(orders);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [selectedDate]);

  if (loading) return <Loading />;

  return (
    <main className="space-y-4">
      {selectedDate && (
        <OrderCalendar value={selectedDate} onDateChange={setSelectedDate} />
      )}

      {orders.length === 0 ? (
        <p className="flex mt-20 text-[2rem] justify-center h-full">
          You don&apos;t have orders in this date
        </p>
      ) : (
        <OrderedList orders={orders} />
      )}
    </main>
  );
}

export default OrderedContainer;
