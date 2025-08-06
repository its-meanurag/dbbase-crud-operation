import React from 'react'

function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center px-4">
      <div className="max-w-5xl w-full bg-white rounded-xl shadow-lg overflow-hidden grid md:grid-cols-2">
        
        {/* Left - Let's Chat Section */}
        <div className="bg-cyan-500 text-white p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Let's Chat</h2>
          <p>
            Whether you have a question, want to start a project or simply want
            to connect.
          </p>
          <p className="mt-2">
            Feel free to send me a message in the contact form.
          </p>
        </div>

        {/* Right - Form */}
        <div className="p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Name *
              </label>
              <input
                type="text"
                className="mt-1 p-2 w-full border rounded-md"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Email *
              </label>
<input
                type="email"
                className="mt-1 p-2 w-full border rounded-md"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Company
              </label>
              <input
                type="text"
                className="mt-1 p-2 w-full border rounded-md"
                placeholder="Your Company"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Phone
              </label>
              <input
                type="tel"
                className="mt-1 p-2 w-full border rounded-md"
                placeholder="‪+91 1234567890‬"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Message
              </label>
              <textarea
                className="mt-1 p-2 w-full border rounded-md"
                rows="3"
                placeholder="Your Message"
              ></textarea>
 </div>
            <button
              type="submit"
              className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-2 rounded-md transition"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactPage
