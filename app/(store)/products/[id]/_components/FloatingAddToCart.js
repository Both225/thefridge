"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/app/_redux/features/cartSlice";
import toast from "react-hot-toast";

export default function FloatingAddToCart({ product }) {
  const buttonRef = useRef(null);
  const [showFloating, setShowFloating] = useState(false);

  const isInStock = product.stock_quantity > 0;

  const dispatch = useDispatch();

  function onAddToCart(product) {
    dispatch(addToCart(product));

    toast.success("Added to cart successfully!");
  }

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const observer = new IntersectionObserver(([entry]) => {
      const rect = entry.boundingClientRect;

      // Show only after the original button passes above the viewport.
      setShowFloating(!entry.isIntersecting && rect.bottom < 0);
    });

    observer.observe(button);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {isInStock && (
        <>
          <div
            ref={buttonRef}
            className="sm:mx-auto sm:w-[50rem] lg:w-[80rem] sm:flex sm:justify-center"
          >
            <button
              onClick={() => onAddToCart(product)}
              className="w-full sm:w-[80%] sm:mx-auto bg-primary py-2 rounded-lg cursor-pointer text-white"
            >
              Add to Cart
            </button>
          </div>

          {showFloating && (
            <button
              onClick={() => onAddToCart(product)}
              aria-label="Add to cart"
              className="fixed bottom-6 right-6 z-50 flex h-18 w-18 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105"
            >
              <ShoppingCart size={24} />
            </button>
          )}
        </>
      )}
    </>
  );
}
