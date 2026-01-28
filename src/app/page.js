"use client";
import Link from "next/link";
import useAuthStore from "../store/useAuthStore";

import DisplayRestaurants from "../components/Level1/displayRestaurants";

export default function Home() {
  const { username } = useAuthStore();

  return (
    <div className="px-64 py-16 flex flex-col gap-4">
      <section className="text-[#7FD8BE] text-xl flex gap-8">
        <div>Welcome, {username}</div>
        <Link href={"/yourList"} className="underline text-black">
          Your Lists
        </Link>
      </section>
      <div className="bg-gray-500 w-full h-[1px]"></div>
      <DisplayRestaurants />
    </div>
  );
}
