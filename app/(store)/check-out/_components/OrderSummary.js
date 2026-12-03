"use client";

import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { createOrder } from "@/app/_services/orders/ordersService";
import { createOrderItem } from "@/app/_services/orderItem/orderItemService";

import SummaryContainer from "./SummaryContainer";
import ButtonPlaceOrder from "./ButtonPlaceOrder";

function OrderSummary({ user, formId }) {
  const router = useRouter();

  const items = useSelector((state) => state.cart.cart) || [];

  const form = useSelector((state) => state.form);

  const { name, phone_number, address, city, district } = form;

  const price = items.map(
    (item) => item.price * (1 - item.discount_percentage / 100) * item.quantity,
  );

  const subPrice = price.reduce((acc, cur) => {
    return acc + cur;
  }, 0);

  const delivery = 1;

  const total_price = subPrice + delivery;

  const { id: user_id } = user;

  const summaryPrice = {
    subPrice,
    delivery,
    total_price,
  };

  async function handleSubmit() {
    const data = await createOrder({
      user_id,
      total_price: total_price.toFixed(2),
      status: "pending",
      name,
      phone_number,
      address,
      city,
      district,
    });

    const orderItems = items.map((item) => {
      const subtotal =
        item.price * (1 - item.discount_percentage / 100) * item.quantity;

      return {
        product_id: item.id,
        quantity: item.quantity,
        order_id: data.id,
        subtotal,
      };
    });

    createOrderItem(orderItems);
    router.push("/complete");
  }

  return (
    <div className="space-y-4">
      <SummaryContainer items={items} price={summaryPrice} />
      {/* <ButtonPlaceOrder
        text={"Place order"}
        onClick={handleSubmit}
        form={formId}
      /> */}
    </div>
  );
}

export default OrderSummary;
