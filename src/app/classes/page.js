"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
export default function ClassesPage() {
  // const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  // useEffect(() => {
  //   async function fetchClasses() {
  //     try {
  //       const res = await fetch("/api/classes");
  //       const data = await res.json();
  //       setClasses(data);
  //     } catch (err) {
  //       console.error("Failed to fetch classes", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   fetchClasses();
  // }, []);
  const classes = [
    {
      _id: "1",
      title: "Mathematics Basics",
      subject: "Mathematics",
      tutor: "Ram Shrestha",
      price: 500,
      description:
        "Covers algebra, geometry, and basic arithmetic for school students.",
    },
    {
      _id: "2",
      title: "Physics for Grade 12",
      subject: "Physics",
      tutor: "Sita Koirala",
      price: 700,
      description:
        "Conceptual and numerical problem solving in mechanics and thermodynamics.",
    },
    {
      _id: "3",
      title: "English Literature",
      subject: "English",
      tutor: "Bishal Gurung",
      price: 400,
      description:
        "Focus on poetry, prose, and drama with critical analysis techniques.",
    },
    {
      _id: "4",
      title: "Computer Programming Fundamentals",
      subject: "Computer Science",
      tutor: "Anita Sharma",
      price: 800,
      description:
        "Introduction to programming with C and Python for beginners.",
    },
    {
      _id: "5",
      title: "Accounting Principles",
      subject: "Accountancy",
      tutor: "Krishna Paudel",
      price: 600,
      description:
        "Covers double-entry system, ledgers, and preparation of financial statements.",
    },
  ];

  // if (loading)
  //   return (
  //     <p className="text-center mt-10 text-gray-600 text-lg font-medium">
  //       Loading classes...
  //     </p>
  //   );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Available Classes</h1>
        <Link
          href="/classes/add"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md transition"
        >
          ➕ Add Class
        </Link>
      </div>

      {classes.length === 0 ? (
        <p className="text-center text-gray-500">No classes available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <div
              key={cls._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                {cls.title}
              </h2>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Subject:</span> {cls.subject}
              </p>
              <p className="text-gray-600 mb-1">
                <span className="font-medium">Tutor:</span> {cls.tutor}
              </p>
              <p className="text-gray-600 mb-4">
                <span className="font-medium">Price:</span> Rs {cls.price}/hr
              </p>
              <p className="text-gray-500 text-sm">{cls.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
