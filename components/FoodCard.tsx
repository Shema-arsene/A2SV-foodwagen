"use client"

import { FoodItem } from "@/types/food"
import { Star, Tag } from "lucide-react"

interface FoodCardProps {
  food: FoodItem
  onEdit: (food: FoodItem) => void
  onDelete: (id: string) => void
}

export default function FoodCard({ food, onEdit, onDelete }: FoodCardProps) {
  const rating =
    typeof food.rating === "string" ? parseFloat(food.rating) : food.rating
  const isOpen = food.status === "Open Now" || food.open

  return (
    <div className="food-card" data-test-id="food-card">
      <div className="relative">
        <img
          src={food.image || food.avatar || "/food-placeholder.jpg"}
          alt={food.name}
          className="food-image w-full h-48 object-cover rounded-lg mb-4"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = "/food-placeholder.jpg"
          }}
        />
        <div className="food-price absolute top-3 right-3 px-2 py-1 rounded-lg flex items-center gap-1 text-lg font-bold bg-orange-500 text-white">
          <Tag />
          <p>${food.Price}</p>
        </div>
      </div>

      <div className="food-content px-2">
        <div className="food-restaurant flex items-center justify-between mb-4">
          <div className="flex items-center">
            <img
              src={
                food.logo ||
                food.restaurant_logo ||
                "/restaurant-placeholder.jpg"
              }
              alt={food.restaurantName}
              className="restaurant-logo w-16 h-16 rounded-lg mr-2"
              onError={(e) => {
                ;(e.target as HTMLImageElement).src =
                  "/restaurant-placeholder.jpg"
              }}
            />
            <div className="food-rating flex flex-col items-start">
              <h3 className="food-name font-semibold text-gray-800">
                {food.name}
              </h3>
              <div className="flex items-center text-yellow-500">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span>{rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`food-status block w-fit px-2 py-1 rounded-full text-xs font-semibold ${
            isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {isOpen ? "Open Now" : "Closed"}
        </div>

        <div className="hidden food-actions flex space-x-2">
          <button
            onClick={() => onEdit(food)}
            className="food-btn-edit flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
            data-test-id="food-edit-btn"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(food.id)}
            className="food-btn-delete flex-1 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors"
            data-test-id="food-delete-btn"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
