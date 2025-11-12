"use client"

import { useState, useEffect } from "react"
import { FoodItem, FoodFormData } from "@/types/food"
import { foodApi } from "@/services/api"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import FoodModal from "@/components/FoodModal"
import Hero from "@/components/Hero"
import FoodGrid from "@/components/FoodGrid"

export default function Home() {
  const [foods, setFoods] = useState<FoodItem[]>([])
  const [filteredFoods, setFilteredFoods] = useState<FoodItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingFood, setEditingFood] = useState<FoodItem | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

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

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const data = await foodApi.getFoods(searchTerm)
      setFoods(data)
    } catch (error) {
      console.error("Error searching foods:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateFood = async (formData: FoodFormData) => {
    setIsSubmitting(true)
    try {
      await foodApi.createFood(formData)
      await loadFoods()
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateFood = async (formData: FoodFormData) => {
    if (!editingFood) return

    setIsSubmitting(true)
    try {
      await foodApi.updateFood(editingFood.id, formData)
      await loadFoods()
    } finally {
      setIsSubmitting(false)
    }
  }

  const openAddModal = () => {
    setEditingFood(null)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingFood(null)
  }

  const handleModalSubmit = async (formData: FoodFormData) => {
    if (editingFood) {
      await handleUpdateFood(formData)
    } else {
      await handleCreateFood(formData)
    }
  }
  return (
    <main className="min-h-screen bg-white">
      <Header openAddModal={openAddModal} />

      <Hero
        handleSearch={handleSearch}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      {/* Food Grid */}
      <FoodGrid />

      {/* Footer */}
      <Footer />
      {/* Modal */}
      <FoodModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleModalSubmit}
        editingFood={editingFood}
        isLoading={isSubmitting}
      />
    </main>
  )
}
