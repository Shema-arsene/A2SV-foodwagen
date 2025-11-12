import { Facebook, Heart, Instagram, Mail, Twitter } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-[#212121] text-white pt-12 pb-5 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="text-xl font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-100">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-100">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Help &amp; Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Partner with us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ride with us
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-gray-100">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Refund &amp; Cancellation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="text-gray-400">
            <h4 className="font-semibold mb-4 uppercase">Follow Us</h4>
            <div className="flex items-center gap-1 my-3">
              <Instagram />
              <Facebook />
              <Twitter />
            </div>
            <p className="font-medium my-5">
              Receive exclusive offers in your mailbox
            </p>

            <form className="flex items-center gap-3">
              {/* <Mail /> */}
              <input
                type="text"
                placeholder="Enter your email"
                className="flex-1 bg-gray-700 focus:outline-none text-gray-700 px-4 py-3 rounded-lg placeholder-gray-400"
                data-test-id="food-search"
              />

              <button className="food-btn-primary rounded-lg px-5 py-3 flex items-center font-medium cursor-pointer">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-2 border-gray-400/50 my-4"></div>

        <div className="text-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            All rights reserved &copy;{" "}
            <span className="font-medium">Your Company, 2021</span>
          </p>
          <div className="flex items-center gap-2">
            <p>Made with by</p>
            <Heart className="primary-yellow" />
            <span className="font-medium">ThemeWagon</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
