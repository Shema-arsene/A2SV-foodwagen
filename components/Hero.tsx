import Image from "next/image"
import HeroImg from "../public/Hero image.png"
import { Handbag, Motorbike, Search } from "lucide-react"

const Hero = ({
  handleSearch,
  searchTerm,
  setSearchTerm,
}: {
  handleSearch: (e: React.FormEvent) => void
  searchTerm: string
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>
}) => {
  return (
    <section className="bg-[#ffb30e] px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Content */}
      <div className="text-center md:text-left max-w-xl text-white">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Are you <span className="">starving?</span>
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Within a few clicks, find meals that are accessible near you.
        </p>

        {/* Search bar */}
        <section className="bg-white border-2 border-[#FFB30E] rounded-2xl p-6 max-w-3xl mx-auto mt-8">
          {/* Delivery / Pickup Toggle */}
          <div className="flex items-center gap-4 mb-4">
            <button
              type="button"
              className="flex items-center gap-2 bg-[#FFF3E0] text-[#F17228] font-semibold px-3 py-2 rounded-lg cursor-pointer"
            >
              <Motorbike />
              Delivery
            </button>
            <button
              type="button"
              className="flex items-center gap-2 text-gray-700 font-medium px-3 py-2 rounded-lg hover:bg-[#FFF3E0] hover:text-[#F17228] transition cursor-pointer"
            >
              <Handbag />
              Pickup
            </button>
          </div>

          {/* Divider Line */}
          <div className="border-t border-gray-200 mb-4"></div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <div className="flex items-center bg-gray-50 rounded-lg flex-1 px-4 py-3 shadow-inner">
              <Search className="text-[#F17228] w-5 h-5 mr-2" />
              <input
                type="text"
                placeholder="What do you like to eat today?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-gray-50 focus:outline-none text-gray-700 placeholder-gray-400"
                data-test-id="food-search"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 food-gradient-bg font-semibold px-6 py-3 rounded-lg transition-all duration-300 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              Find Meal
            </button>
          </form>
        </section>
      </div>

      {/* Right Image */}
      <div className="flex justify-center md:justify-end w-full md:w-1/2">
        <Image
          src={HeroImg}
          alt="Delicious Meal"
          className="w-80 md:w-[450px] drop-shadow-[0_20px_40px_rgba(255,179,14,0.4)] rounded-full"
        />
      </div>
    </section>
  )
}

export default Hero
