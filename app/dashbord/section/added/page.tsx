"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SessionSetupForm() {
  const [courses, setCourses] = useState([]);

  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedCourseCode, setSelectedCourseCode] = useState("");  // ⭐ NEW
  const [selectedTerm, setSelectedTerm] = useState("");
  const [selectedModule, setSelectedModule] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    code: "",
    date: "",
    duration: "",
    objectives: "",
    assignments: "",
    materials: "",
    notes: "",
    status: "Pending",
  });

  // 👉 Load Courses from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(saved);
  }, []);

  // ---------------- AUTO CODE GENERATOR ----------------
  const generateCode = (courseCode, term, module, date) => {
    if (!courseCode || !term || !module || !date) return "";

    const c = courseCode.substring(0, 4).toUpperCase(); // ⭐ use COURSE CODE
    const t = term.substring(0, 2).toUpperCase();
    const m = module.substring(0, 2).toUpperCase();
    const d = date.replaceAll("-", "");

    return `${c}-${t}-${m}-${d}`;
  };

  useEffect(() => {
    const autoCode = generateCode(
      selectedCourseCode,  // ⭐ pass course code
      selectedTerm,
      selectedModule,
      form.date
    );

    setForm((prev) => ({ ...prev, code: autoCode }));
  }, [selectedCourseCode, selectedTerm, selectedModule, form.date]);

  // ---------------- HANDLE FORM CHANGE ----------------
  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ---------------- SAVE SESSION ----------------
  const handleSubmit = (e) => {
    e.preventDefault();

    const sessionData = {
      ...form,
      courseName: selectedCourse,
      courseCode: selectedCourseCode,   // ⭐ save course code also
      termName: selectedTerm,
      moduleName: selectedModule,
    };

    const existing = JSON.parse(localStorage.getItem("sessions")) || [];
    const updated = [...existing, sessionData];

    localStorage.setItem("sessions", JSON.stringify(updated));
    alert("Session Saved Successfully!");
  };

  // Get selected course object
  const currentCourse = courses.find((c) => c.name === selectedCourse);

  useEffect(() => {
    if (currentCourse) {
      setSelectedCourseCode(currentCourse.code); // ⭐ AUTO-FILL COURSE CODE
    }
  }, [currentCourse]);

  // Get selected term object
  const currentTerm = currentCourse?.terms?.find((t) => t.name === selectedTerm);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Card className="shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Session Setup (Daily Class Plan)
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* ---------------- COURSE SELECTION ---------------- */}
          <div className="space-y-4">
            {/* Course Dropdown */}
            <select
              className="w-full p-2 border rounded-lg"
              value={selectedCourse}
              onChange={(e) => {
                setSelectedCourse(e.target.value);
                setSelectedTerm("");
                setSelectedModule("");
              }}
            >
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course.code} value={course.name}>
                  {course.name}
                </option>
              ))}
            </select>

            {/* ⭐ SHOW COURSE CODE */}
            {selectedCourseCode && (
              <Input
                value={selectedCourseCode}
                readOnly
                className="bg-gray-100"
                placeholder="Course Code"
              />
            )}

            {/* Term Dropdown */}
            <select
              className="w-full p-2 border rounded-lg"
              value={selectedTerm}
              disabled={!selectedCourse}
              onChange={(e) => {
                setSelectedTerm(e.target.value);
                setSelectedModule("");
              }}
            >
              <option value="">Select Term</option>
              {currentCourse?.terms?.map((term) => (
                <option key={term.id} value={term.name}>
                  {term.name}
                </option>
              ))}
            </select>

            {/* Module Dropdown */}
            <select
              className="w-full p-2 border rounded-lg"
              value={selectedModule}
              disabled={!selectedTerm}
              onChange={(e) => setSelectedModule(e.target.value)}
            >
              <option value="">Select Module</option>
              {currentTerm?.modules?.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          {/* ---------------- FORM INPUTS ---------------- */}
          <form onSubmit={handleSubmit} className="space-y-4 mt-6">
            <Input name="title" placeholder="Session Title" value={form.title} onChange={handleFormChange} />
            <Textarea name="description" placeholder="Description" value={form.description} onChange={handleFormChange} />

            {/* AUTO GENERATED CODE */}
            <Input name="code" placeholder="Session Code" value={form.code} readOnly />

            <Input type="date" name="date" value={form.date} onChange={handleFormChange} />
            <Input name="duration" placeholder="Duration" value={form.duration} onChange={handleFormChange} />

            <Textarea name="objectives" placeholder="Learning Objectives" value={form.objectives} onChange={handleFormChange} />
            <Textarea name="assignments" placeholder="Assignments" value={form.assignments} onChange={handleFormChange} />
            <Textarea name="materials" placeholder="Class Materials" value={form.materials} onChange={handleFormChange} />
            <Textarea name="notes" placeholder="Trainer Notes" value={form.notes} onChange={handleFormChange} />

            <select
              name="status"
              value={form.status}
              onChange={handleFormChange}
              className="w-full border rounded-lg p-2"
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Rescheduled">Rescheduled</option>
            </select>

            <Button type="submit" className="w-full text-lg py-3 rounded-xl">
              Save Session
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
