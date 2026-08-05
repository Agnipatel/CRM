"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Eye, Trash2 } from "lucide-react";
import Link from "next/link";

export default function SessionListPage() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("sessions")) || [];
    setSessions(saved);
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Session List</h1>

        <Link href="/dashbord/section/added">
          <Button className="bg-blue-600 text-white rounded-lg">
            + Add New Session
          </Button>
        </Link>
      </div>

      <Card className="p-5 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <Input placeholder="Search title, code..." className="w-[250px]" />
          <Button variant="outline">Reset</Button>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-xl font-semibold mb-4">All Sessions</h2>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-100 text-sm text-left">
              <tr>
                <th className="p-3 border">#</th>
                <th className="p-3 border">Title</th>
                <th className="p-3 border">Code</th>
                <th className="p-3 border">Date</th>
                <th className="p-3 border">Duration</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {sessions.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-4 text-center text-gray-500">
                    No sessions found
                  </td>
                </tr>
              )}

              {sessions.map((s, index) => (
                <tr key={index} className="text-sm hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border font-semibold">{s.title}</td>
                  <td className="p-3 border">{s.code}</td>
                  <td className="p-3 border">{s.date}</td>
                  <td className="p-3 border">{s.duration}</td>
                  <td className="p-3 border">{s.status}</td>

                  <td className="p-3 border">
                    <div className="flex gap-3 justify-center">
                      <Eye className="text-blue-600 cursor-pointer" />
                      <Pencil className="text-green-600 cursor-pointer" />
                      <Trash2 className="text-red-600 cursor-pointer" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 text-sm">Page 1 of 1</p>
        </div>
      </Card>
    </div>
  );
}
