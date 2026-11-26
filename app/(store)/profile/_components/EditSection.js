import IconButton from "@/app/_components/ui/IconButton";

function EditSection() {
  return (
    <div className="flex gap-4">
      <IconButton iconName="pencil" size="sm" />
      <p>Edit</p>
    </div>
  );
}

export default EditSection;
