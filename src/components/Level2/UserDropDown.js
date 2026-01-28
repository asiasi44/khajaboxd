import React from "react";
import Avatar from "boring-avatars";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/useAuthStore";

const UserDropDown = () => {
  const router = useRouter();
  const { username, userId, logout } = useAuthStore();
  const [displayLogout, setDisplayLogout] = useState(false);

  const logOutButton = {
    display: displayLogout ? "" : "none",
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out succesfully");
    router.push("/login");
  };

  return (
    <div
      className="flex justify-center items-center hover:cursor-pointer"
      onClick={() => setDisplayLogout(!displayLogout)}
    >
      <div className="">
        <div className="relative flex gap-2 justify-center items-center">
          <Avatar name={userId} variant="beam" size={30} />
          <div className="bg-[#FF7F50]">
            <div className="hover:text-white">{username}</div>
            <div className="hover:text-white">
              <div className="w-full h-[1px] "></div>
              <div
                className="absolute justify-center p-2 bg-[#FF7F50] border-black border-1"
                onClick={handleLogout}
                style={logOutButton}
              >
                Logout
              </div>
            </div>
          </div>
        </div>
      </div>
      <RiArrowDropDownLine className="hover:text-white" />
    </div>
  );
};

export default UserDropDown
