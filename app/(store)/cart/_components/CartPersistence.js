"use client";

import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../_redux/features/cartSlice";

function CartPersistence() {
  const cart = useSelector((state) => state.cart.cart);
  const dispatch = useDispatch();

  const isHydratedRef = useRef(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      try {
        dispatch(setCart(JSON.parse(savedCart)));
      } catch {
        localStorage.removeItem("cart");
      }
    }

    // Defer enabling persistence until after the initial mount commit finishes.
    queueMicrotask(() => {
      isHydratedRef.current = true;
    });
  }, [dispatch]);

  // Save cart only after loading is complete
  useEffect(() => {
    if (!isHydratedRef.current) return;

    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return null;
}

export default CartPersistence;
