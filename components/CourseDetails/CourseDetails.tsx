// File: src/pages/CourseDetails.jsx
// Purpose: Display full course details including title, description, image, and curriculum.

import React from "react";
import { useParams } from "react-router-dom";


export default function CourseDetails() {
  const { id } = useParams();

  // Example static data (replace with API or database data later)
  const courses = [
    {
      id: "mern",
      title: "MERN Stack Development",
      image: "/images/courses/mern.jpg",
      shortDesc: "Learn full-stack web development using MongoDB, Express, React, and Node.js.",
      fullDesc:
        "This MERN course covers frontend, backend, database, authentication, deployment, and advanced concepts.",
      curriculum: [
        "React Basics & Advanced Concepts",
        "Node.js & Express.js API Development",
        "MongoDB CRUD & Aggregation",
        "Authentication (JWT, OAuth)",
        "Deployment on Vercel & Railway",
      ],
    },
  ];

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return <h2 className="text-center mt-10 text-red-500">Course not found</h2>;
  }

  return (
    <div className="max-w-5xl mx-auto p-5">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-64 object-cover rounded-xl shadow"
      />

      <h1 className="text-3xl font-bold mt-6">{course.title}</h1>
      <p className="mt-2 text-gray-600">{course.shortDesc}</p>
      <p className="mt-4 text-gray-700 leading-relaxed">{course.fullDesc}</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">Course Curriculum</h2>
      <ul className="list-disc pl-6 space-y-2">
        {course.curriculum.map((item, index) => (
          <li key={index} className="text-gray-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}