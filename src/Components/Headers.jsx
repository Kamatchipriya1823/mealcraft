import React from "react"
import {useTheme} from '../Context/UseTheme'
const Header=()=>{
    const{dark,setDark}=useTheme()
   console.log("context change",dark);
   
/*Another method to change value while clicking button */
//  const changeDark=()=>{
//     setDark()
//    }
   
    return(
        <div className={`flex justify-between p-6  border-b border-amber-400 ${dark ?"bg-black text-white":"bg-white text-black"}`}>
           <div>
            <h1 className="text-lg font-bold"><span className=" text-3xl text-indigo-800">R</span>ecipe Craft</h1>
            <p className="bg-gradient-to-r from-orange-100 to-red-300 text-rose-800">Delicious Recipe for Every Day </p>
           </div>

             <div className="flex gap-5">
               <button>save</button>
               <button className="cursor-pointer px-3 py-1 rounded-md hover:bg-gray-500 self-center"onClick={()=>setDark((previousValue=>!previousValue))}>
                {dark ?"light":"dark"}

               </button>
             </div>
             
        </div>
    )
}
export default Header
