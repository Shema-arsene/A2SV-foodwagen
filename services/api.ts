import axios from "axios"
import type { FoodItem, FoodFormData } from "@/types/food.ts"

const API_BASE_URL = "https://6852821e0594059b23cdd834.mockapi.io"

export const foodApi = {
  getFoods: async (search?: string): Promise<FoodItem[]> => {
    const url = search
      ? `${API_BASE_URL}/Food?name=${search}`
      : `${API_BASE_URL}/Food`
    const response = await axios.get(url)
    return response.data
  },

  createFood: async (food: FoodFormData): Promise<FoodItem> => {
    const response = await axios.post(`${API_BASE_URL}/Food`, {
      name: food.food_name,
      rating: food.food_rating,
      image: food.food_image,
      restaurantName: food.restaurant_name,
      logo: food.restaurant_logo,
      status: food.restaurant_status,
      open: food.restaurant_status === "Open Now",
      Price: "0.00",
    })
    return response.data
  },

  updateFood: async (id: string, food: FoodFormData): Promise<FoodItem> => {
    const response = await axios.put(`${API_BASE_URL}/Food/${id}`, {
      name: food.food_name,
      rating: food.food_rating,
      image: food.food_image,
      restaurantName: food.restaurant_name,
      logo: food.restaurant_logo,
      status: food.restaurant_status,
      open: food.restaurant_status === "Open Now",
    })
    return response.data
  },

  deleteFood: async (id: string): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/Food/${id}`)
  },
}
