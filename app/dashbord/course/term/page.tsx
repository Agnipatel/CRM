"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function AddCoursePage() {
  const [course, setCourse] = useState({
    name: "",
    code: "",
    category: "",
    level: "",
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
    payment_modes: [],
    one_time_allowed: "Yes",
    one_time_discount: "",
    emi_due_day: "",
    late_fine: "",
    skip_fine: "",
    terms: [],
  });

  const handleChange = (name, value) => {
    setCourse({ ...course, [name]: value });
  };

  // -------------------------------
  // TERM FUNCTIONS
  // -------------------------------

  const addTerm = () => {
    const newTerm = {
      id: Date.now(),
      name: "",
      duration_week: "",
      modules: [],
    };

    handleChange("terms", [...course.terms, newTerm]);
  };

  const removeTerm = (id) => {
    const updated = course.terms.filter((t) => t.id !== id);
    handleChange("terms", updated);
  };

  const updateTerm = (id, field, value) => {
    const updated = course.terms.map((t) =>
      t.id === id ? { ...t, [field]: value } : t
    );
    handleChange("terms", updated);
  };

  const addModuleToTerm = (id) => {
    alert("Module section coming next!"); // temporary
  };

  // SAVE DATA
  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    const updated = [...saved, course];

    localStorage.setItem("courses", JSON.stringify(updated));
    alert("Course saved!");
  };

  return (
    <div className="p-8">
      <p className="text-sm text-gray-500 mb-2">
        Dashboard / Courses / <span className="text-blue-600">Add New Course</span>
      </p>

      <h1 className="text-2xl font-semibold mb-6">Add New Course</h1>

      {/* MAIN FORM */}
      <div className="grid grid-cols-2 gap-5 border p-6 rounded-xl bg-white shadow-sm">
        <Input placeholder="Course name" value={course.name}
          onChange={(e) => handleChange("name", e.target.value)} />
        <Input placeholder="Course code" value={course.code}
          onChange={(e) => handleChange("code", e.target.value)} />

        <Input placeholder="Category" value={course.category}
          onChange={(e) => handleChange("category", e.target.value)} />
        <Input placeholder="Level" value={course.level}
          onChange={(e) => handleChange("level", e.target.value)} />

        <Input placeholder="Duration (months)" value={course.duration_months}
          onChange={(e) => handleChange("duration_months", e.target.value)} />
        <Input placeholder="Duration (weeks)" value={course.duration_weeks}
          onChange={(e) => handleChange("duration_weeks", e.target.value)} />

        <Select
          onValueChange={(v) => handleChange("mode", v)}
          defaultValue="Offline"
        >
          <SelectTrigger><SelectValue placeholder="Mode" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Offline">Offline</SelectItem>
            <SelectItem value="Online">Online</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>

        <Select
          onValueChange={(v) => handleChange("status", v)}
          defaultValue="Draft"
        >
          <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* TEXT AREA SECTION */}
      <div className="grid grid-cols-2 gap-5 mt-6">
        <Textarea placeholder="Short summary"
          value={course.short_desc}
          onChange={(e) => handleChange("short_desc", e.target.value)} />

        <Textarea placeholder="Full description"
          value={course.long_desc}
          onChange={(e) => handleChange("long_desc", e.target.value)} />

        <Textarea placeholder="Learning outcomes"
          value={course.outcomes}
          onChange={(e) => handleChange("outcomes", e.target.value)} />

        <Textarea placeholder="Prerequisites"
          value={course.prerequisites}
          onChange={(e) => handleChange("prerequisites", e.target.value)} />
      </div>

      {/* ============================
          TERM SECTION
      ==============================*/}
      <div className="border p-6 rounded-xl bg-white shadow-sm mt-8">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Terms</h2>
          <Button onClick={addTerm}>+ Add Term</Button>
        </div>

        {course.terms.length === 0 && (
          <p className="text-gray-500">No terms added yet.</p>
        )}

        {/* TERM LIST */}
        {course.terms.map((term) => (
          <div
            key={term.id}
            className="border p-4 rounded-lg bg-gray-50 mb-4"
          >
            <div className="grid grid-cols-3 gap-4 mb-3">
              <Input
                placeholder="Term Name"
                value={term.name}
                onChange={(e) => updateTerm(term.id, "name", e.target.value)}
              />

              <Input
                placeholder="Duration (weeks)"
                value={term.duration_week}
                onChange={(e) => updateTerm(term.id, "duration_week", e.target.value)}
              />

              <Button variant="destructive" onClick={() => removeTerm(term.id)}>
                Delete Term
              </Button>
            </div>

            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => addModuleToTerm(term.id)}
            >
              + Add Module
            </Button>
          </div>
        ))}
      </div>

      {/* PAYMENT SETTINGS */}
      <div className="border p-6 rounded-xl bg-white shadow-sm mt-6">
        <h2 className="font-semibold mb-4">Payment Settings</h2>

        <div className="flex gap-6 mb-4">
          {["Cash", "UPI", "Card", "Bank Transfer"].map((mode) => (
            <label key={mode} className="flex items-center gap-2">
              <Checkbox
                onCheckedChange={(checked) => {
                  const update = checked
                    ? [...course.payment_modes, mode]
                    : course.payment_modes.filter((m) => m !== mode);
                  handleChange("payment_modes", update);
                }}
              />
              {mode}
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-5">
          <Select onValueChange={(v) => handleChange("one_time_allowed", v)}>
            <SelectTrigger><SelectValue placeholder="One Time Payment" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Yes">Yes</SelectItem>
              <SelectItem value="No">No</SelectItem>
            </SelectContent>
          </Select>

          <Input placeholder="One Time Discount (%)"
            onChange={(e) => handleChange("one_time_discount", e.target.value)} />

          <Input placeholder="EMI Due Day"
            onChange={(e) => handleChange("emi_due_day", e.target.value)} />

          <Input placeholder="Late Fine"
            onChange={(e) => handleChange("late_fine", e.target.value)} />

          <Input placeholder="Skip Fine"
            onChange={(e) => handleChange("skip_fine", e.target.value)} />
        </div>
      </div>

      <Button className="mt-8 bg-blue-600 hover:bg-blue-700" onClick={handleSave}>
        Save Course
      </Button>
    </div>
  );
}
