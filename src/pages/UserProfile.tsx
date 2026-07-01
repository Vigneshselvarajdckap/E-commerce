import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit, FiSave } from "react-icons/fi";
import toast from "react-hot-toast";
import { useState } from "react";

const UserProfile = () => {
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("userProfile");

    return savedProfile
      ? JSON.parse(savedProfile)
      : {
          name: "Vignesh S",
          email: "vignesh@example.com",
          phone: "+91 98765 43210",
          address: "Chennai, Tamil Nadu",
          avatar: "",
        };
  });

  const [editMode, setEditMode] = useState(false);

  const handleSave = () => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
    toast.success("Profile updated successfully");
    setEditMode(false);
  };

  const handleAvatarChange = (e: any) => {
    const file = e.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile({ ...profile, avatar: imageUrl });
    }
  };

  return (
    <div className="bg-black min-h-screen text-white px-6 py-12">
      <div className="max-w-4xl mx-auto bg-[#171717] border border-gray-800 rounded-3xl p-8">
        
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">My Profile</h1>
            <p className="text-gray-400 mt-2">Manage your account details</p>
          </div>

          <button
            onClick={() => setEditMode(!editMode)}
            className="bg-white text-black px-5 py-3 rounded-xl flex items-center gap-2 font-semibold"
          >
            <FiEdit />
            {editMode ? "Cancel" : "Edit"}
          </button>
        </div>

        <div className="flex flex-col items-center mb-10">
          <div className="w-32 h-32 rounded-full bg-white text-black flex items-center justify-center text-5xl font-bold overflow-hidden border-4 border-gray-700">
            {profile.avatar ? (
              <img
                src={profile.avatar}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              profile.name.charAt(0).toUpperCase()
            )}
          </div>

          {editMode && (
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="mt-4 text-sm text-gray-400"
            />
          )}
        </div>

        <div className="space-y-5">
          {[
            { icon: <FiUser />, key: "name", label: "Full Name" },
            { icon: <FiMail />, key: "email", label: "Email" },
            { icon: <FiPhone />, key: "phone", label: "Phone" },
            { icon: <FiMapPin />, key: "address", label: "Address" },
          ].map((field: any) => (
            <div key={field.key}>
              <label className="text-gray-400 text-sm">{field.label}</label>

              <div className="relative mt-2">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  {field.icon}
                </span>

                <input
                  disabled={!editMode}
                  value={profile[field.key]}
                  onChange={(e) =>
                    setProfile({ ...profile, [field.key]: e.target.value })
                  }
                  className="w-full bg-black border border-gray-700 pl-12 p-4 rounded-xl disabled:text-gray-400 outline-none focus:border-white transition"
                />
              </div>
            </div>
          ))}
        </div>

        {editMode && (
          <button
            onClick={handleSave}
            className="w-full mt-8 bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition"
          >
            <FiSave />
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default UserProfile;