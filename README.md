### **FoodWagen**

A modern, responsive food management web application built with Next.js, TypeScript, and Tailwind CSS for the A2SV technical interview - done by Niyonkuru Shema Arsene | niyonkurushemaa@gmail.com.

This application allows users to discover, search, and manage food items from various restaurants with a beautiful, user-friendly interface.

## Features

Food Discovery - Browse and search through a curated collection of food items
CRUD Operations - Add, edit, and delete food items with full validation
Real-time Search - Instant search across food names and restaurants
Responsive Design - Flawless experience on mobile, tablet, and desktop
Modern UI/UX - Beautiful animations, hover effects, and loading states
Form Validation - Comprehensive client-side validation with user-friendly error messages
API Integration - Full integration with mock REST API for data operations
Accessibility - WCAG compliant with proper ARIA labels and semantic HTML

## Technology Stack

Next.js 16 - React framework with App Router
TypeScript - Type safety and better developer experience
Tailwind CSS - Utility-first CSS framework with custom components
Axios - HTTP client for API requests
Lucide React - Beautiful icons

## Design & UI Features

Custom Tailwind Classes - Prefixed with food- as per requirements
Slide-up Animations - 300ms entry animations on component load
Hover Effects - Smooth transitions without affecting layout
Gradient Buttons - Custom gradient styling with hover states
Modal System - Centered modals with 100% mobile width
Loading States - Visual indicators during API operations
Empty States - Helpful messages when no data is available

## Project structure

foodwagen/
│
├── app/
│ ├── globals.css
│ ├── layout.tsx
│ └── page.tsx
│
├── components/
│ ├── AddFoodBtn.tsx
│ ├── FoodCard.tsx
| |── FoodGrid.tsx
│ ├── FoodModal.tsx
| |── Footer.tsx
│ ├── Header.tsx
│ └── Hero.tsx
│
├── services/
│ ├── api.ts
│
├── types/
│ └── food.ts
│
├── public/
├── next.config.js
├── README.md
└── package.json

## Installation & Setup

Prerequisites
Node.js (v18 or higher)

npm or yarn

Quick Start
Clone the repository

git clone https://github.com/Shema-arsene/A2SV-foodwagen
cd foodwagen

Install dependencies

npm install

Run development server

npm run dev

## API Integration

The application integrates with the mock API endpoint:

Base URL: https://6852821e0594059b23cdd834.mockapi.io/Food

# Available Endpoints

GET /Food - Fetch all food items
GET /Food?name=[searchParam] - Search food items
POST /Food - Create new food item
PUT /Food/[id] - Update existing food item
DELETE /Food/[id] - Delete food item

# Example Food Object

{
"id": "21",
"name": "Roasted Vegetable Pappardelle",
"image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371",
"rating": 3.9,
"Price": "17.80",
"restaurantName": "Savory & Sage",
"logo": "https://images.unsplash.com/photo-1528605105345-5344ea20e269",
"status": "Open Now",
"open": true,
"createdAt": "2025-11-10T05:18:06.386Z"
}

## Custom Styling

Tailwind Classes Created
.food-btn-primary - Primary gradient button
.food-btn-secondary - Secondary button
.food-card - Food item card container
.food-input - Form input styling
.food-modal - Modal overlay and content
.food-gradient-text - Gradient text utility

## Responsive Breakpoints

Mobile: < 768px (Full-width modals)
Tablet: 768px - 1024px (2-column grid)
Desktop: > 1024px (3-4 column grid)

## Form Validation

# Validation Rules

Required Fields: All form fields are mandatory
Rating Range: 1-5 with decimal values allowed
URL Validation: Image URLs must be valid
Status Validation: Only "Open Now" or "Closed" accepted
Error Message IDs
food-name-error - Food name validation
food-rating-error - Rating range validation
food-image-error - Image URL validation
restaurant-name-error - Restaurant name validation
restaurant-logo-error - Logo URL validation
restaurant-status-error - Status validation

## Deployment

## Bonus Features Implemented

Advanced State Management - React hooks with proper state lifting
Fully Responsive Design - Mobile-first approach
Optimized Performance - Efficient API calls and lazy loading ready
TypeScript Excellence - Full type safety throughout
Modern UI Patterns - Loading skeletons, error boundaries, and more

**Built with ❤️ for the A2SV Technical Interview**
