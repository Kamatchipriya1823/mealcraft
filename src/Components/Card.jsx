import React from "react";

const Card = ({ meal }) => {
  return (
    <div className="border border-amber-800 rounded-lg overflow-hidden shadow-md transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      
      <div className="overflow-hidden">
        <img src={meal.strMealThumb} className="w-full h-50 object-cover transition duration-300 hover:scale-110" alt=""/>
      </div>

      <div className="p-3 text-center">
        <h1 className="font-semibold">{meal.strMeal}</h1>
      </div>

    </div>
  );
};

export default Card;