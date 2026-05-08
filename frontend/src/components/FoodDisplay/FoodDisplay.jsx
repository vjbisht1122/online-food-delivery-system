import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";
import { useEffect, useRef } from "react";

const FoodDisplay = ({ category }) => {
  const { food_list, search } = useContext(StoreContext);
  const foodRef = useRef(null);
  useEffect(() => {

    if (search) {

      foodRef.current?.scrollIntoView({ behavior: "smooth" });

    }

  }, [search]);

  return (
    <div ref={foodRef} className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <div className="food-display-list">
        {food_list

          .filter((item) => {

            return (

              (category === "All" || category === item.category) &&

              item.name.toLowerCase().includes(search.toLowerCase())

            );

          })

          .map((item, index) => {

            return (

              <FoodItem

                key={index}

                id={item._id}

                name={item.name}

                description={item.description}

                price={item.price}

                image={item.image}

              />

            );

          })}
      </div>
    </div>
  );
};

export default FoodDisplay;
