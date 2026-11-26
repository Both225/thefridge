import { getProfile } from "@/app/_services/profile/profileAction";

async function ProfileContainer({ id }) {
  const { profile } = await getProfile(id);

  const { full_name: fullName, phone_number: phoneNumber, address } = profile;

  return (
    <div className="p-8 bg-surface rounded-lg shadow-raised space-y-4">
      <div>
        <p className="text-[1.8rem] font-medium">Name</p>
        <p>{fullName}</p>
      </div>
      <div>
        <p className="text-[1.8rem] font-medium">Phone number</p>
        <p>{phoneNumber}</p>
      </div>
      <div>
        <p className="text-[1.8rem] font-medium">Address</p>
        <p className="text-[1.4rem] ">{address}</p>
      </div>
      <div className="space-y-4">
        <p className="text-[1.8rem] font-medium">Change profile picture</p>
        <label className="cursor-pointer rounded-lg border border-gray-300 p-2">
          <span>Choose a file</span>

          <input type="file" className="hidden" accept="image/*" />
        </label>
      </div>
    </div>
  );
}

export default ProfileContainer;
