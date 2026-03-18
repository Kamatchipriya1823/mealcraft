import React, { useEffect, useState } from "react";
import { useTheme } from "../Context/UseTheme";
import Card from "./Card";
import axios from "axios";

 const Main=()=>{
    const{dark}=useTheme()
    const[meals,setMeals]=useState([])
    const[loading,setLoading]=useState(false)
    const[search,setSearch]=useState('')
    useEffect(()=>{
        fetchMeals()

    },[])
     const fetchMeals=async()=>{
        setLoading(true)
        try{
            const response=await axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken_breast")
            console.log(response.data.meals)
            setMeals(response.data.meals)
        } catch(error) {
            console.log(error);
        }finally{
            setLoading(false)
        }  
     }
     const searchMeal=async(e)=>{
        setLoading(true)
        e.preventDefault()
      try {
        const res= await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
        if(res.data.meals){
            setMeals(res.data.meals);
        }else{
          setMeals([]);
        }  
      } catch (error) {
        console.log(error)
        
      }finally{
        setLoading(false)
      }
     }
    return(
        <div className={`text-center ${dark?"bg-black text-white":"bg-white text-black"}`}>
            <div className="py-6">
                 <h1 className="text-2xl font-semibold">The <span className="text-orange-500">Recipe</span> Craft</h1>
                  <p className="mt-3  inline-block bg-gradient-to-r from-orange-200 to-red-400 text-rose-900 px-3 py-1 rounded-md">Search your favourite meal</p> 
                   
            </div>
            <div className="relative max-w-md mx-auto">
                <form onSubmit={searchMeal}>
                <input  value={search} onChange={(e)=>setSearch(e.target.value)}placeholder='Search here !!' type="text" className="border border-amber-600 w-full outline-none px-3 py-2 pr-23 rounded-full"/>
                <button type="submit" className="bg-amber-500 rounded-xl px-2 py-1 cursor-pointer absolute right-2  top-1">search</button>
                </form>
            </div>
            <div className="mt-10 mx-auto">
                {
                    loading && (
                    <p className="text-center">Loading...</p>

                    )
                }
                {!loading && meals.length === 0 && (
                    <div>
                    <p className="text-center text-xl text-red-800">No meal found</p>
                    <p className="text-red-400 mt-2">Trying searching something else</p>
                    </div>
                )
                }
                <div className="grid md:grid-cols-3 gap-4 p-10">
                   {
                    !loading &&(
                    meals.map((meal)=>(
                         <Card key={meal.id} meal={meal} dark={dark}/>
                    ))
                )
                   }
                </div>
              
              
            </div>
        </div>
    )
 }
 export default Main