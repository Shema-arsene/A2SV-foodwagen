export interface FoodItem {
  id: string
  name: string
  avatar?: string
  image?: string
  rating: number | string
  Price: string
  restaurantName: string
  logo?: string
  status: string
  open?: boolean
  createdAt: string
  food_image?: string
  food_rating?: string | number
  restaurant_logo?: string
  restaurant_status?: string
}

export interface FoodFormData {
  food_name: string
  food_rating: number
  food_image: string
  restaurant_name: string
  restaurant_logo: string
  restaurant_status: "Open Now" | "Closed"
}

export interface FoodFormErrors {
  food_name?: string
  food_rating?: string
  food_image?: string
  restaurant_name?: string
  restaurant_logo?: string
  restaurant_status?: string
}
