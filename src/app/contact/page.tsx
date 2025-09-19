import React from "react";

const Contact: React.FC = () => (
  <main className="max-w-4xl mx-auto px-6 py-20">
    <h1 className="text-4xl font-bold text-cyan-400 mb-6">Contact Us</h1>
    <p className="text-lg text-gray-300 mb-10">
      Let’s build something amazing together. Drop us a message below.
    </p>

    <form className="space-y-6">
      <input
        type="text"
        placeholder="Your Name"
        className="w-full border border-gray-700 bg-gray-900 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full border border-gray-700 bg-gray-900 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />
      <textarea
        rows={5}
        placeholder="Your Message"
        className="w-full border border-gray-700 bg-gray-900 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      ></textarea>
      <button
        type="submit"
        className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
      >
        Send Message
      </button>
    </form>
  </main>
);

export default Contact;
