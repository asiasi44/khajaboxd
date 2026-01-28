"use client";

import UserDropDown from "../Level2/UserDropDown";
import Link from "next/link";
import { useEffect } from "react";
import useAuthStore from "@/store/useAuthStore";

const NavBar = () => {
  const { loggedIn, initAuth, checkToken } = useAuthStore();

  useEffect(() => {
    initAuth();
    console.log("loggedIn", loggedIn)
    checkToken();
  }, []);

  return (
    <section className="flex px-64 justify-between h-[4.5rem] items-center bg-[#FF7F50]">
      <Link className="text-3xl" href={"/"}>
        khajaboxd
      </Link>
      <div className="flex gap-12">
        {loggedIn ? (
          <>
            <Link
              className="hover:text-[#FCEFEF] text-black p-2"
              href={"/lists"}
            >
              Lists
            </Link>
            <UserDropDown />
          </>
        ) : (
          ""
        )}
      </div>
    </section>
  );
};

export default NavBar;
