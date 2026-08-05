"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

export default function AddCoursePage() {
  const [loading, setLoading] = useState(false);

  const [course, setCourse] = useState({
    name: "",
    code: "",
   
    duration_months: "",
    duration_weeks: "",
    mode: "Offline",
    status: "Draft",
    short_desc: "",
    long_desc: "",
    outcomes: "",
    prerequisites: "",
    max_seats: "",
    enroll_open: "",
    enroll_close: "",
    total_fee: "",
    reg_fee: "",
    doj_amount: "",
   
  });

  const handleChange = (name, value) => {
    setCourse({ ...course, [name]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(course),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Course saved successfully!");
      } else {
        toast.error(data.message || "Failed to save.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Server error!");
    }

    setLoading(false);
  };

  return (
    <div className="p-8">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-2">
        Dashboard &nbsp;/&nbsp; Courses &nbsp;/&nbsp; <span className="text-blue-600">Add New Course</span>
      </p>

      <h1 className="text-2xl font-semibold mb-6">Add New Course</h1>

      {/* GRID SECTION 1 */}
      <div className="grid grid-cols-2 gap-5 border p-6 rounded-xl bg-white shadow-sm">

        {/* Course Name */}
        <Input
          placeholder="Enter course name (e.g., Full Stack Development)"
          value={course.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />

        {/* Course Code */}
        <Input
          placeholder="Enter course code (e.g., CS101)"
          value={course.code}
          onChange={(e) => handleChange("code", e.target.value)}
        />

       

       

        {/* Duration Months */}
        <Input
          placeholder="Enter months (e.g., 6)"
          value={course.duration_months}
          onChange={(e) => handleChange("duration_months", e.target.value)}
        />

        {/* Duration Weeks */}
        <Input
          placeholder="Enter weeks (optional)"
          value={course.duration_weeks}
          onChange={(e) => handleChange("duration_weeks", e.target.value)}
        />

        {/* Mode */}
        <Select onValueChange={(v) => handleChange("mode", v)} defaultValue="Offline">
          <SelectTrigger><SelectValue placeholder="Mode" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Offline">Offline</SelectItem>
            <SelectItem value="Online">Online</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>

        {/* Status */}
        <Select onValueChange={(v) => handleChange("status", v)} defaultValue="Draft">
          <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* TEXTAREAS */}
      <div className="grid grid-cols-2 gap-5 mt-6">

        <Textarea
          placeholder="Write a short summary of the course..."
          value={course.short_desc}
          onChange={(e) => handleChange("short_desc", e.target.value)}
        />

        <Textarea
          placeholder="Write complete details about the course..."
          value={course.long_desc}
          onChange={(e) => handleChange("long_desc", e.target.value)}
        />

        <Textarea
          placeholder="What students will learn in this course..."
          value={course.outcomes}
          onChange={(e) => handleChange("outcomes", e.target.value)}
        />

        <Textarea
          placeholder="Basic requirements before joining..."
          value={course.prerequisites}
          onChange={(e) => handleChange("prerequisites", e.target.value)}
        />
      </div>

     

     
      {/* SAVE BUTTON */}
      <Button
        className="mt-8 bg-blue-600 hover:bg-blue-700"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save Course"}
      </Button>
    </div>
  );
}
