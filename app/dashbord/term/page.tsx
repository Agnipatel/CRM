"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Eye, Trash2 } from "lucide-react";

export default function TermListPage() {
  const [terms, setTerms] = useState([]);

  // Load data from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("terms") || "[]");
    setTerms(saved);
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-semibold">Term List</h1>

        <Link href="/dashbord/term/added">
          <Button className="bg-blue-600">+ Add Term</Button>
        </Link>
      </div>

      {/* Search Bar */}
      <Card className="p-5 mb-6">
        <div className="flex gap-4">
          <Input placeholder="Search by name or code..." className="w-[250px]" />
          <Button variant="outline">Reset</Button>
        </div>
      </Card>

      {/* Table */}
      <Card className="p-5 shadow">
        <h2 className="text-xl font-semibold mb-4">All Terms</h2>

        <table className="w-full border">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3 border">#</th>
              <th className="p-3 border">Term Name</th>
              <th className="p-3 border">Code</th>
              <th className="p-3 border">Duration</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {terms.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-3 text-center text-gray-500">
                  No terms available.
                </td>
              </tr>
            ) : (
              terms.map((t, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border font-medium">{t.name}</td>
                  <td className="p-3 border">{t.code}</td>
                  <td className="p-3 border">{t.duration}</td>
                  <td className="p-3 border">{t.status}</td>

                  <td className="p-3 border">
                    <div className="flex gap-4 justify-center">
                      <Eye className="text-blue-600 cursor-pointer" />
                      <Pencil className="text-green-600 cursor-pointer" />
                      <Trash2 className="text-red-600 cursor-pointer" />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <p className="mt-4 text-sm">Page 1 of 1</p>
      </Card>
    </div>
  );
}
