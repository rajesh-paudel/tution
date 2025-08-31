"use client";
import Link from "next/link";

export default function Home() {
  const tutors = [
    { id: 1, name: "Rajesh Paudel", subject: "Math", price: 20 },
    { id: 2, name: "Sijan Bhusal", subject: "Physics", price: 25 },
    { id: 3, name: "Ruston don", subject: "English", price: 15 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white py-24 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Find Your Perfect Tutor
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
            Learn from the best tutors online or at home, anytime.
          </p>
          <Link
            href="/classes"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-full shadow-lg hover:scale-105 transform transition duration-300"
          >
            Browse Classes
          </Link>
        </div>
        {/* Background shapes */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute bg-white/10 rounded-full w-80 h-80 -top-20 -left-20 blur-3xl"></div>
          <div className="absolute bg-white/10 rounded-full w-96 h-96 -bottom-32 -right-32 blur-3xl"></div>
        </div>
      </section>

      {/* Popular Tutors Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Popular Classes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tutors.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-2xl p-6 transform hover:scale-105 transition duration-300"
            >
              <h3 className="text-2xl font-bold mb-3">{tutor.name}</h3>
              <p className="text-lg mb-2">Subject: {tutor.subject}</p>
              <p className="text-lg mb-4">Price: ${tutor.price}/hr</p>
              <Link
                href={`/classes/${tutor.id}`}
                className="inline-block bg-white text-blue-600 font-semibold px-4 py-2 rounded-full shadow hover:bg-gray-100 transition"
              >
                View Class
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <h2 className="text-4xl font-bold text-center mb-12 text-white drop-shadow-lg">
          How It Works
        </h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 text-white text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-semibold text-2xl mb-2">Search Tutors</h3>
            <p>Find tutors by subject, price, or ratings.</p>
          </div>
          <div className="p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 text-white text-center">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="font-semibold text-2xl mb-2">Book a Session</h3>
            <p>Choose a convenient time and book instantly.</p>
          </div>
          <div className="p-8 bg-white/20 backdrop-blur-md rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 text-white text-center">
            <div className="text-6xl mb-4">💡</div>
            <h3 className="font-semibold text-2xl mb-2">Start Learning</h3>
            <p>Learn online or at home with your tutor.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
