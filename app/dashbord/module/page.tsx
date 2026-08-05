"use client";
import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Eye, Trash2 } from "lucide-react";
import Link from "next/link";

export default function ModuleListPage() {
  const [modules, setModules] = useState([]);

  // Load module data from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("modules")) || [];
    setModules(saved);
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Module List</h1>

        <Link href="/dashbord/module/added">
          <Button className="bg-blue-600 text-white rounded-lg">
            + Add New Module
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="p-5 mb-6">
        <div className="flex flex-wrap gap-4 items-center">
          <Input placeholder="Search name, code..." className="w-[250px]" />
          <Button variant="outline">Reset</Button>
        </div>
      </Card>

      {/* Table Section */}
      <Card className="p-5">
        <h2 className="text-xl font-semibold mb-4">All Modules</h2>

        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead className="bg-gray-100">
              <tr className="text-left text-sm">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Module Name</th>
                <th className="p-3 border">Code</th>
                <th className="p-3 border">Duration</th>
                <th className="p-3 border">Software</th>
                <th className="p-3 border">Faculty</th>
                <th className="p-3 border text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {modules.map((m, index) => (
                <tr key={index} className="text-sm hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border font-semibold">{m.moduleName}</td>
                  <td className="p-3 border">{m.moduleCode}</td>
                  <td className="p-3 border">{m.moduleDuration}</td>
                  <td className="p-3 border">{m.softwareUsed}</td>
                  <td className="p-3 border">{m.facultyAssigned}</td>

                  <td className="p-3 border flex gap-3 justify-center">
                    <Eye className="text-blue-600 cursor-pointer" />
                    <Pencil className="text-green-600 cursor-pointer" />
                    <Trash2 className="text-red-600 cursor-pointer" />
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
