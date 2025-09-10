import { useState } from "react";

const ProfileMenu = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Profile Circle */}
      <p className="bg-purple-500 text-black w-7 h-7 rounded-full flex items-center justify-center cursor-pointer">
        H
      </p>

      {/* Hover Dropdown */}
      {isHovered && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg p-3 z-50">
          <h3 className="font-semibold text-gray-800">Helly Vyas</h3>
          <p className="text-sm text-gray-600">helly@example.com</p>
          <p className="text-sm font-bold text-gray-500 flex mt-1">India<img src="2.png" width="30px" alt="" /></p>
          {/* <p className="text-sm text-gray-600"><i class="fa-solid fa-flag"></i>India</p> */}
          <hr className="my-2" />
          <button className="w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded px-2 py-1">
            Profile
          </button>
          <button className="w-full text-left text-sm text-gray-700 hover:bg-gray-100 rounded px-2 py-1">
            Settings
          </button>
          <button className="w-full text-left text-sm text-red-600 hover:bg-red-100 rounded px-2 py-1">
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
