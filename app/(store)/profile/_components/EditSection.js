"use client";
import { useState } from "react";

import IconButton from "@/app/_components/ui/IconButton";

import EditModal from "./EditModal";

function EditSection({ profile, id }) {
  const [isEdit, setIsEdit] = useState(false);

  return (
    <div className="flex gap-4">
      <div className="flex gap-4" onClick={() => setIsEdit(!isEdit)}>
        <IconButton iconName="pencil" size="sm" />
        <p>Edit</p>
      </div>
      {isEdit && (
        <EditModal onClose={() => setIsEdit(false)} profile={profile} id={id} />
      )}
    </div>
  );
}

export default EditSection;
