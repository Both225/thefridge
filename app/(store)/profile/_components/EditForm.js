import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import {
  updateAvatar,
  updateProfile,
} from "@/app/_services/profile/profileService";
import { useState } from "react";

function EditForm({ profile, userId, onClose }) {
  const [uploadError, setUploadError] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState(null);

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

  async function handleFileChange(e) {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    setFileName(selectedFile.name);
    setUploadError(null);
    setUploading(true);

    try {
      await updateAvatar(selectedFile, userId);
      router.refresh();
    } catch (err) {
      console.error(err);
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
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
          <span className="block truncate">{fileName || "Choose a file"}</span>

          <input
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
        </label>
        {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
        {uploadError && (
          <p className="text-sm text-red-500">Upload failed: {uploadError}</p>
        )}
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white py-2 rounded-lg mt-2 cursor-pointer"
      >
        Confirm edit
      </button>
    </form>
  );
}

export default EditForm;
