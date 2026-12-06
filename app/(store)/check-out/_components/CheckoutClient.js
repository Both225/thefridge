"use client";

import { useState } from "react";
import { useSelector } from "react-redux";

import Title from "@/app/_components/ui/Title";

import CheckoutForm from "./CheckoutForm";
import LocationContainer from "./_location/LocationContainer";
import OrderSummary from "./OrderSummary";
import ButtonPlaceOrder from "./ButtonPlaceOrder";

function CheckoutClient({ user }) {
  const [address, setAddress] = useState("");

  const user_id = user.id;

  const items = useSelector((state) => state.cart.cart) || [];

  const subPrice = items?.map(
    (item) => item.price * (1 - item.discount_percentage / 100) * item.quantity,
  );

  const totalItemPrice = subPrice.reduce((acc, cur) => {
    return acc + cur;
  }, 0);

  const delivery = 1;

  const totalPrice = totalItemPrice + delivery;

  const summaryPrice = {
    totalItemPrice,
    delivery,
    totalPrice,
  };

  return (
    <>
      <Title text={"Your order"} />
      <CheckoutForm
        id={"checkout-form"}
        totalPrice={totalPrice}
        address={address}
        items={items}
        userId={user_id}
      />
      <Title text={"Delivery location"} />
      <LocationContainer address={address} setAddress={setAddress} />
      <OrderSummary user={user} summaryPrice={summaryPrice} items={items} />
      {items.length > 0 && (
        <ButtonPlaceOrder text={"Place order"} form={"checkout-form"} />
      )}
    </>
  );
}

export default CheckoutClient;
