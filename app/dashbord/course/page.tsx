"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

export default function CourseListPage() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(saved);
  }, []);

  const deleteCourse = (index) => {
    const updated = courses.filter((_, i) => i !== index);
    localStorage.setItem("courses", JSON.stringify(updated));
    setCourses(updated);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Course List</h1>

        <Link href="/dashbord/course/added">
          <Button className="bg-blue-600 text-white">+ Add Course</Button>
        </Link>
      </div>

      <Card className="p-6">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">#</th>
              <th className="p-3 border">Course Name</th>
              <th className="p-3 border">Code</th>
              <th className="p-3 border">Category</th>
              <th className="p-3 border">Level</th>
              <th className="p-3 border">Mode</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Terms</th>
              <th className="p-3 border">Modules</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {courses.map((c, i) => (
              <tr key={i} className="hover:bg-gray-50 text-sm">
                <td className="border p-3">{i + 1}</td>
                <td className="border p-3 font-semibold">{c.name}</td>
                <td className="border p-3">{c.code}</td>
                <td className="border p-3">{c.category}</td>
                <td className="border p-3">{c.level}</td>
                <td className="border p-3">{c.mode}</td>
                <td className="border p-3">{c.status}</td>

                {/* TERM COUNT */}
                <td className="border p-3 text-center">
                  {c?.terms?.length || 0}
                </td>

                {/* MODULE COUNT (All modules from all terms) */}
                <td className="border p-3 text-center">
                  {c?.terms?.reduce(
                    (total, term) => total + (term.modules?.length || 0),
                    0
                  ) || 0}
                </td>

                {/* ACTION ICONS */}
                <td className="border p-3">
                  <div className="flex gap-4 justify-center">

                    {/* VIEW */}
                    <Link href={`/dashbord/course/view/${i}`}>
                      <Eye className="text-blue-600 cursor-pointer" />
                    </Link>

                    {/* EDIT */}
                    <Link href={`/dashbord/course/edit/${i}`}>
                      <Pencil className="text-green-600 cursor-pointer" />
                    </Link>

                    {/* DELETE */}
                    <Trash2
                      className="text-red-600 cursor-pointer"
                      onClick={() => deleteCourse(i)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
