"use client";

import { useSelector } from "react-redux";

function SumProductPrice({ id }) {
  const products = useSelector((state) => state.cart.cart);

  const item = products.find((product) => product.id === id);

  const subtotal =
    item.price * (1 - item.discount_percentage / 100) * item.quantity;

  return <p className="font-medium text-primary">${subtotal.toFixed(2)}</p>;
}

export default SumProductPrice;
