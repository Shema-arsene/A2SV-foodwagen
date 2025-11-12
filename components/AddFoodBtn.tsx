const AddFoodBtn = ({ openAddModal }: { openAddModal?: () => void }) => {
  return (
    <button
      onClick={openAddModal}
      className="food-btn-primary flex items-center px-10 py-2 font-medium cursor-pointer"
      data-test-id="food-add-btn"
    >
      Add Meal
    </button>
  )
}

export default AddFoodBtn
