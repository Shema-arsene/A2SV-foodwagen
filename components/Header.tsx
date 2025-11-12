"use client"

import AddFoodBtn from "./AddFoodBtn"
import Icon from "../public/icon.png"
import Image from "next/image"

export default function Header({ openAddModal }: { openAddModal: () => void }) {
  return (
    <header className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center justify-center gap-2">
          <Image src={Icon} alt="FoodWagen Icon" height={40} width={40} />
          <h1 className="text-3xl font-bold">
            <span className="primary-orange">Food</span>
            <span className="primary-yellow">Wagen</span>
          </h1>
        </div>
        <AddFoodBtn openAddModal={openAddModal} />
      </div>
    </header>
  )
}
