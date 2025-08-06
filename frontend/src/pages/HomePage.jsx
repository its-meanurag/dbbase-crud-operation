import React from 'react'

function HomePage() {
  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section (Page 1) */}
      <div className="min-h-screen bg-gradient-to-r from-purple-600 to-pink-500 text-white">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-8 py-4 bg-white text-black shadow">
          <div className="text-2xl font-bold text-purple-700">VenueKart</div>
          <ul className="flex gap-6 font-medium">
            <li><a href="#" className="hover:text-purple-600">Home</a></li>
            <li><a href="/venues" className="hover:text-purple-600">Venues</a></li>
            <li><a href="/aboutus" className="hover:text-purple-600">About</a></li>
            <li><a href="/contact" className="hover:text-purple-600">Contact</a></li>
          </ul>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md font-medium">
            📅 Book Now
          </button>
        </nav>

        {/* Hero Content */}
        <div className="text-center mt-20 px-6">
          <h1 className="text-5xl font-bold leading-tight">
            Find Your Perfect <br />
            <span className="text-yellow-300">Event Venue</span>
          </h1>
          <p className="mt-4 text-lg max-w-xl mx-auto text-white/90">
            Discover and book unique spaces for any event, from weddings to corporate gatherings.
          </p>
           {/* Search Bar */}
          <div className="mt-10 flex justify-center">
            <div className="flex bg-white bg-opacity-20 backdrop-blur-md rounded-xl px-4 py-2 w-[90%] max-w-xl">
              <span className="text-white text-xl mr-3 mt-1">📍</span>
              <input
                type="text"
                placeholder="Search by city or venue name..."
                className="flex-1 bg-white text-gray-900 placeholder-gray-500 focus:outline-none px-4 py-2 rounded"
              />
              <button className="ml-4 bg-white text-purple-600 font-semibold px-4 py-1.5 rounded-md hover:bg-gray-100">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section */}
      <section className="text-center py-20 bg-gradient-to-b from-purple-500 to-purple-600 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Ready to Find Your Perfect Venue?
        </h1>
        <p className="text-lg max-w-xl mx-auto mb-8">
          Let us help you find the ideal space for your next celebration.
          Start your search and create unforgettable memories.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-purple-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition">
        Find a Venue
          </button>
          <button className="bg-white text-purple-700 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition">
            Contact Us
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 px-8 py-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">VenueKart</h2>
            <p>
              Find and book the perfect venue for your next event. Creating
              memorable experiences with exceptional spaces and service.
            </p>
            <div className="flex space-x-4 mt-4">
              <i className="fab fa-facebook text-white"></i>
              <i className="fab fa-twitter text-white"></i>
              <i className="fab fa-instagram text-white"></i>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">Venues</a></li>
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
    </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-3">Contact Info</h3>
            <p>📍 123 Event Street, City, State 12345</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📧 info@venuekart.com</p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-3">Newsletter</h3>
            <p className="mb-2">Subscribe to get updates on new venues and special offers.</p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 rounded-md text-black"
            />
            <button className="mt-2 w-full bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md font-semibold">
              Subscribe
            </button>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 mt-10">
          © 2024 VenueKart. All rights reserved. | Privacy Policy | Terms of Service
        </div>
    </footer>
    </div>
  )
}

export default HomePage
