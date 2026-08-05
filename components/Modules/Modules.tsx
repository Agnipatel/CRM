// File: src/pages/Modules.jsx
// Purpose: Display course modules/topics in a clean section layout.

import React from "react";

export default function Modules() {
  const modules = [
    {
      title: "Module 1: Introduction to Web Development",
      topics: [
        "How the web works",
        "Frontend vs Backend",
        "Client-Server Architecture",
        "Environment setup",
      ],
    },
    {
      title: "Module 2: HTML & CSS",
      topics: [
        "HTML Elements & Structure",
        "Forms & Validation",
        "Flexbox & Grid",
        "Responsive Design",
      ],
    },
    {
      title: "Module 3: JavaScript Fundamentals",
      topics: [
        "Variables & Data Types",
        "Functions & Scope",
        "DOM Manipulation",
        "ES6+ Features",
      ],
    },
    {
      title: "Module 4: React.js",
      topics: [
        "Components & Props",
        "State Management",
        "Hooks (useState, useEffect)",
        "Routing with react-router-dom",
      ],
    },
    {
      title: "Module 5: Backend with Node.js & Express",
      topics: [
        "REST APIs",
        "Middleware",
        "Routing",
        "Error Handling",
      ],
    },
    {
      title: "Module 6: MongoDB Database",
      topics: [
        "CRUD Operations",
        "Schemas & Models",
        "Indexes",
        "Aggregation Pipeline",
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6 text-center">Course Modules</h1>

      <div className="space-y-6">
        {modules.map((module, index) => (
          <div
            key={index}
            className="border p-5 rounded-xl shadow-sm bg-white hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold mb-3">{module.title}</h2>
            <ul className="list-disc pl-6 space-y-1">
              {module.topics.map((topic, idx) => (
                <li key={idx} className="text-gray-700">{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}