"use client"

import { useState, useEffect } from "react"
import { FoodItem, FoodFormData, FoodFormErrors } from "@/types/food"
import { X, Loader2 } from "lucide-react"

interface FoodModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: FoodFormData) => Promise<void>
  editingFood?: FoodItem | null
  isLoading: boolean
}

export default function FoodModal({
  isOpen,
  onClose,
  onSubmit,
  editingFood,
  isLoading,
}: FoodModalProps) {
  const [formData, setFormData] = useState<FoodFormData>({
    food_name: "",
    food_rating: 0,
    food_image: "",
    restaurant_name: "",
    restaurant_logo: "",
    restaurant_status: "Open Now",
  })

  const [errors, setErrors] = useState<FoodFormErrors>({})

  useEffect(() => {
    if (editingFood) {
      setFormData({
        food_name: editingFood.name,
        food_rating:
          typeof editingFood.rating === "string"
            ? parseFloat(editingFood.rating)
            : editingFood.rating,
        food_image: editingFood.image || editingFood.avatar || "",
        restaurant_name: editingFood.restaurantName,
        restaurant_logo: editingFood.logo || editingFood.restaurant_logo || "",
        restaurant_status:
          editingFood.status === "Open Now" || editingFood.open
            ? "Open Now"
            : "Closed",
      })
    } else {
      setFormData({
        food_name: "",
        food_rating: 0,
        food_image: "",
        restaurant_name: "",
        restaurant_logo: "",
        restaurant_status: "Open Now",
      })
    }
    setErrors({})
  }, [editingFood, isOpen])

  const validateForm = (): boolean => {
    const newErrors: FoodFormErrors = {}

    if (!formData.food_name.trim()) {
      newErrors.food_name = "Food Name is required"
    }

    if (formData.food_rating < 1 || formData.food_rating > 5) {
      newErrors.food_rating = "Food Rating must be between 1 and 5"
    }

    if (!formData.food_image.trim()) {
      newErrors.food_image = "Food Image URL is required"
    }

    if (!formData.restaurant_name.trim()) {
      newErrors.restaurant_name = "Restaurant Name is required"
    }

    if (!formData.restaurant_logo.trim()) {
      newErrors.restaurant_logo = "Restaurant Logo URL is required"
    }

    if (!["Open Now", "Closed"].includes(formData.restaurant_status)) {
      newErrors.restaurant_status =
        'Restaurant Status must be "Open Now" or "Closed"'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      await onSubmit(formData)
      onClose()
    } catch (error) {
      console.error("Error submitting form:", error)
    }
  }

  if (!isOpen) return null

  return (
    <div className="food-modal">
      <div className="food-modal-content">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {editingFood ? "Edit Food" : "Add Food"}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              data-test-id="food-modal-close"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="food_name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Food Name
              </label>
              <input
                type="text"
                id="food_name"
                name="food_name"
                value={formData.food_name}
                onChange={(e) =>
                  setFormData({ ...formData, food_name: e.target.value })
                }
                placeholder="Enter food name"
                className="food-input"
                data-test-id="food-name-input"
              />
              {errors.food_name && (
                <p id="food-name-error" className="text-red-500 text-sm mt-1">
                  {errors.food_name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="food_rating"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Food Rating (1-5)
              </label>
              <input
                type="number"
                id="food_rating"
                name="food_rating"
                // min="1"
                // max="5"
                step="0.1"
                value={formData.food_rating}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    food_rating: parseFloat(e.target.value),
                  })
                }
                placeholder="Enter food rating"
                className="food-input"
                data-test-id="food-rating-input"
              />
              {errors.food_rating && (
                <p id="food-rating-error" className="text-red-500 text-sm mt-1">
                  {errors.food_rating}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="food_image"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Food Image URL
              </label>
              <input
                type="url"
                id="food_image"
                name="food_image"
                value={formData.food_image}
                onChange={(e) =>
                  setFormData({ ...formData, food_image: e.target.value })
                }
                placeholder="Enter food image URL"
                className="food-input"
                data-test-id="food-image-input"
              />
              {errors.food_image && (
                <p id="food-image-error" className="text-red-500 text-sm mt-1">
                  {errors.food_image}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="restaurant_name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Restaurant Name
              </label>
              <input
                type="text"
                id="restaurant_name"
                name="restaurant_name"
                value={formData.restaurant_name}
                onChange={(e) =>
                  setFormData({ ...formData, restaurant_name: e.target.value })
                }
                placeholder="Enter restaurant name"
                className="food-input"
                data-test-id="restaurant-name-input"
              />
              {errors.restaurant_name && (
                <p
                  id="restaurant-name-error"
                  className="text-red-500 text-sm mt-1"
                >
                  {errors.restaurant_name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="restaurant_logo"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Restaurant Logo URL
              </label>
              <input
                type="url"
                id="restaurant_logo"
                name="restaurant_logo"
                value={formData.restaurant_logo}
                onChange={(e) =>
                  setFormData({ ...formData, restaurant_logo: e.target.value })
                }
                placeholder="Enter restaurant logo URL"
                className="food-input"
                data-test-id="restaurant-logo-input"
              />
              {errors.restaurant_logo && (
                <p
                  id="restaurant-logo-error"
                  className="text-red-500 text-sm mt-1"
                >
                  {errors.restaurant_logo}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="restaurant_status"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Restaurant Status
              </label>
              <select
                id="restaurant_status"
                name="restaurant_status"
                value={formData.restaurant_status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    restaurant_status: e.target.value as "Open Now" | "Closed",
                  })
                }
                className="food-input"
                data-test-id="restaurant-status-select"
              >
                <option value="Open Now">Open Now</option>
                <option value="Closed">Closed</option>
              </select>
              {errors.restaurant_status && (
                <p
                  id="restaurant-status-error"
                  className="text-red-500 text-sm mt-1"
                >
                  {errors.restaurant_status}
                </p>
              )}
            </div>

            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="food-btn-secondary flex-1"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="food-btn-primary flex-1 flex items-center justify-center"
                disabled={isLoading}
                data-test-id="food-submit-btn"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    {editingFood ? "Updating..." : "Adding..."}
                  </>
                ) : editingFood ? (
                  "Update Food"
                ) : (
                  "Add Food"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
