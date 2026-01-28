import Link from "next/link";
import { useState } from "react";

const Restaurant = ({ restaurant, index }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  return (
    <div className="relative w-1/5 p-4 flex flex-col justify-center items-center">
      <Link
        href={`/restaurant/${restaurant?._id}`}
        style={{ backgroundImage: `url(${restaurant.posterUrl})` }}
        className="bg-cover bg-center h-[14.063rem] w-[9.375rem] rounded-md hover:border-[#FF7F50] hover:border-2"
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
      ></Link>
      {hoveredIndex === index && (
        <div className="absolute top-[-10px] text-sm font-extrathin text-gray-700 bg-white p-[1px] rounded shadow">
          {restaurant.name}
        </div>
      )}
    </div>
  );
};

export default Restaurant;
