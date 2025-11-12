import { useState, useEffect } from "react"
import { FoodItem } from "@/types/food"
import { foodApi } from "@/services/api"
import FoodCard from "./FoodCard"
import { Loader2 } from "lucide-react"

const FoodGrid = ({}) => {
  const [foods, setFoods] = useState<FoodItem[]>([])
  const [filteredFoods, setFilteredFoods] = useState<FoodItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    loadFoods()
  }, [])

  useEffect(() => {
    const filtered = foods.filter(
      (food) =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.restaurantName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredFoods(filtered)
  }, [searchTerm, foods])

  const loadFoods = async () => {
    setIsLoading(true)
    try {
      const data = await foodApi.getFoods()
      setFoods(data)
    } catch (error) {
      console.error("Error loading foods:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteFood = async (id: string) => {
    if (!confirm("Are you sure you want to delete this food item?")) return

    setIsLoading(true)
    try {
      await foodApi.deleteFood(id)
      await loadFoods() // Reload foods after deletion
    } catch (error) {
      console.error("Error deleting food:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const openEditModal = (food: FoodItem) => {
    setEditingFood(food)
    setIsModalOpen(true)
  }

  return (
    <section className="container mx-auto my-10">
      <h1 className="text-3xl text-center my-5 font-bold text-gray-800">
        Featured Meals
      </h1>
      {isLoading ? (
        <div className="flex justify-center items-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
        </div>
      ) : filteredFoods.length === 0 ? (
        <div className="text-center py-12">
          <div className="empty-state-message text-gray-500 text-lg">
            {searchTerm
              ? "No food items found matching your search."
              : "No food items available."}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onEdit={openEditModal}
              onDelete={handleDeleteFood}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default FoodGrid
