import React from "react";

const Card=({meal})=>{
    return(
        <div className="border-1 border-amber-800 rounded">
           <div>
            <img src={meal.strMealThumb} className="w-100 h-50 " alt=""/>
           </div>
            <div>
                <h1>{meal.strMeal}</h1>
            </div>
        </div>
        
    )
}
export default Card
