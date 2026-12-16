import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { updateProfile } from "@/app/_services/profile/profileService";

function EditForm({ profile, userId, onClose }) {
  const router = useRouter();

  const { name, phone_number, address } = profile;

  const {
    register,
    handleSubmit,
    formState: { error },
  } = useForm({ defaultValues: { name, phone_number, address } });

  async function onSubmit(data) {
    const { name, phone_number, address } = data;

    await updateProfile({
      userId,
      newProfile: { name, phone_number, address },
    });

    onClose();
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          placeholder="Your name"
          {...register("name")}
          className="border border-stroke-weak px-4 py-2 rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="phone_number">Phone number</label>
        <input
          id="phone_number"
          type="text"
          placeholder="Your phone number"
          {...register("phone_number")}
          className="border border-stroke-weak px-4 py-2 rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          rows={3}
          placeholder="Your address"
          {...register("address")}
          className="border border-stroke-weak px-4 py-2 rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-2">
        <p>Profile picture</p>
        <label className="cursor-pointer rounded-lg border border-gray-300 p-2 w-60 text-center">
          <span>Choose a file</span>

          <input type="file" className="hidden" accept="image/*" />
        </label>
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded-lg mt-2"
      >
        Confirm edit
      </button>
    </form>
  );
}

export default EditForm;
