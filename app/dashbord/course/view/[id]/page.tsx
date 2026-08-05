"use client";

import { useEffect, useState } from "react";

export default function ViewCourse({ params }) {
  const { id } = params;
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourse(saved[id]);
  }, [id]);

  if (!course) return "Loading...";

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">View Course</h1>

      <pre className="bg-gray-100 p-6 rounded-lg mt-4 text-sm">
        {JSON.stringify(course, null, 2)}
      </pre>
    </div>
  );
}
