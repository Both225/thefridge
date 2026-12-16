import { X } from "lucide-react";

import EditForm from "./EditForm";

function EditModal({ onClose, profile, id }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="relative w-full max-w-[45rem] rounded-2xl bg-white p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-8 cursor-pointer text-gray-500 hover:text-gray-900"
        >
          <X size={22} />
        </button>
        <h2 className="text-[2rem] text-center font-semibold text-strong mb-2">
          Edit profile
        </h2>
        <EditForm profile={profile} userId={id} onClose={onClose} />
      </div>
    </div>
  );
}

export default EditModal;
