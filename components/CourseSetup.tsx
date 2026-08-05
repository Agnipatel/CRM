"use client";

import React from "react";
import Sidebar from "@/components/sidebar/Sidebar"; // 🔥 Update path if needed
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// SAMPLE DATA
const barData = [
  { name: "Jan", students: 40 },
  { name: "Feb", students: 55 },
  { name: "Mar", students: 65 },
  { name: "Apr", students: 70 },
  { name: "May", students: 90 },
  { name: "Jun", students: 110 },
];

const pieData = [
  { name: "Online", value: 45 },
  { name: "Offline", value: 35 },
  { name: "Hybrid", value: 20 },
];

const DashboardPage = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ----- Sidebar ----- */}
      <Sidebar />

      {/* ----- Main Content ----- */}
      <div className="flex-1 p-6 space-y-6">
        <h1 className="text-2xl font-bold text-green-400">Anipixart </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ---- Bar Chart ---- */}
          <Card className="shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Monthly Admission Report
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="students" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* ---- Pie Chart ---- */}
          <Card className="shadow-xl rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Course Mode Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie dataKey="value" data={pieData} outerRadius={100} label>
                    {pieData.map((entry, index) => (
                      <Cell key={index} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* ---- Summary Cards ---- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white shadow rounded-2xl p-4 text-center">
            <h2 className="text-xl font-bold text-green-600">120+</h2>
            <p className="text-gray-600">Active Students</p>
          </Card>

          <Card className="bg-white shadow rounded-2xl p-4 text-center">
            <h2 className="text-xl font-bold text-blue-600">35+</h2>
            <p className="text-gray-600">Courses Running</p>
          </Card>

          <Card className="bg-white shadow rounded-2xl p-4 text-center">
            <h2 className="text-xl font-bold text-purple-600">18+</h2>
            <p className="text-gray-600">Staff Members</p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
