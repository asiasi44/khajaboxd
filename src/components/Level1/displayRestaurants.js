"use client";

import Restaurant from "../Level2/Restaurant";
import { useState } from "react";
import { useRestaurants } from "../../store/restaurantStore";

const DisplayRestaurants = () => {
  const [typeOfSort, setTypeOfSort] = useState("Popular");
  const { data: restaurants, error, isLoading } = useRestaurants();

  if (isLoading) return <p>Restaurants are loading ...</p>;

  if (error) return <p>Error fetching restaurants</p>;

  return (
    <>
      <div className="text-2xl text-[#FF7F50] flex justify-between">
        <div>{typeOfSort} Restaurants</div>
        <select onChange={(event) => setTypeOfSort(event.target.value)}>
          <option value={"Popular"}>Sort by Popularity</option>
          <option value={"Highest Rated"}>Sort Highest Rated First</option>
          <option value={"Lowest Rated"}>Sort Lowest Rated First</option>
        </select>
      </div>
      <section className="flex justify-center">
        <div className="flex flex-wrap w-full">
          {[...restaurants]
            .sort((a, b) => {
              if (typeOfSort === "Highest Rated") {
                return b.avgRating - a.avgRating;
              } else if (typeOfSort === "Lowest Rated") {
                return a.avgRating - b.avgRating;
              }
              return b.numberOfVisitors - a.numberOfVisitors;
            })
            .map((restaurant, i) => (
              <Restaurant
                restaurant={restaurant}
                index={i}
                key={restaurant._id}
              />
            ))}
        </div>
      </section>
    </>
  );
};

export default DisplayRestaurants;
