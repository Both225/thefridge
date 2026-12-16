"use client";
"use no memo";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import { getProfile } from "@/app/_services/profile/profileService";
import { Switch } from "antd";
import { useForm } from "react-hook-form";
import { createOrder } from "@/app/_services/orders/ordersAction";
import { createOrderItem } from "@/app/_services/orderItem/orderItemAction";
import { useDispatch } from "react-redux";
import { clearCart } from "@/app/_redux/features/cartSlice";

function CheckoutForm({ id, address, totalPrice, items, userId }) {
  const router = useRouter();

  const dispatch = useDispatch();

  const [isSwitch, setIsSwitch] = useState(false);

  const { register, handleSubmit, reset, getValues } = useForm();

  async function onExistingProfile() {
    setIsSwitch(!isSwitch);
  }

  async function onSubmit(data) {
    const { name, phone_number, delivery_instruction } = data;

    const { orderId } = await createOrder({
      user_id: userId,
      name,
      phone_number,
      delivery_instruction,
      address,
      total_price: totalPrice,
    });

    await createOrderItem({ orderId, items });
    dispatch(clearCart());

    router.push("/complete");
  }

  useEffect(() => {
    async function fetchProfile() {
      const { profile } = await getProfile(userId);

      const { name, phone_number } = profile;

      reset({
        name: name,
        phone_number: phone_number,
      });
    }

    if (isSwitch) {
      fetchProfile();
    } else {
      reset({
        ...getValues(),
        name: "",
        phone_number: "",
      });
    }
  }, [isSwitch, reset, getValues]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-surface p-6 rounded-lg shadow-raised"
      id={id}
    >
      <input
        type="text"
        placeholder="Name"
        {...register("name")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <input
        type="text"
        placeholder="Phone number"
        {...register("phone_number")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <input
        type="text"
        placeholder="Delivery instruction (optional)"
        {...register("delivery_instruction")}
        className="px-3 py-2 border-2 border-stroke-weak rounded-lg text-strong"
      />
      <div className="flex gap-4 items-center">
        <p className="text-[1.4rem]">Use existing data</p>
        <Switch size="small" onChange={onExistingProfile} />
      </div>
    </form>
  );
}

export default CheckoutForm;
