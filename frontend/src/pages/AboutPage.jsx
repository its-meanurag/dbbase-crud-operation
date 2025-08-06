import React from 'react'

function AboutPage() {
  return (
    <div className="font-sans text-gray-700">
      {/* Top Gradient Section */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center py-12">
        <h1 className="text-4xl font-bold mb-2">About VenueKart</h1>
        <p className="text-lg">
          Your one-stop destination to find, explore, and book the perfect venues for every occasion.
        </p>
      </div>

      {/* Group Discussion Image */}
      <div className="flex justify-center my-10">
        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978"
          alt="Team Discussion"
          className="w-3/4 rounded-lg shadow-lg"
        />
      </div>

      {/* Our Story */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
        <p className="mb-4">
          VenueKart started with a vision to simplify event planning by connecting people with premium venues
          across the country. We help you make events stress-free and truly memorable.
        </p>
        <p>
          From intimate gatherings to grand celebrations, we bring you a wide variety of venues tailored for
          every need and budget.
        </p>
      </div>
{/* Our Mission */}
      <div className="bg-gray-100 py-8 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto">
          To revolutionize the venue booking experience by making it seamless, efficient, and enjoyable.
          <br />
          We aim to be the trusted partner for all your special moments.
        </p>
      </div>

      {/* Meet the Team */}
      <div className="py-10 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-6">Meet Our Team</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10">
          <div>
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              alt="Aarav"
              className="rounded-full w-28 h-28 object-cover mx-auto"
            />
            <p className="mt-2 font-semibold">Sanchali</p>
            <p className="text-sm text-gray-500">Co-founder & Strategist</p>
          </div>
          <div>
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="Diya"
              className="rounded-full w-28 h-28 object-cover mx-auto"
            />
            <p className="mt-2 font-semibold">Deepti</p>
            <p className="text-sm text-gray-500">Co-founder & Strategist</p>
          </div>
<div>
            <img
              src="https://randomuser.me/api/portraits/men/62.jpg"
              alt="Karan"
              className="rounded-full w-28 h-28 object-cover mx-auto"
            />
            <p className="mt-2 font-semibold">Anurag</p>
            <p className="text-sm text-gray-500">Co-founder & Strategist</p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default AboutPage
