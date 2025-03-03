"use client";

import Meals from "@/Components/Meals";




export default function page() {
  return (
    <div className="p-12">
        <h1 className="text-blue-800 text-3xl my-3">Choose Your Meal</h1>
        <p>Chose Meals of you choise by searching.......</p>
        <Meals></Meals>
    </div>
  )
}
