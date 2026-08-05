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
import { Trash2 } from "lucide-react";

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

    terms: []
  });

  // Temp states for adding term
  const [termName, setTermName] = useState("");
  const [termWeeks, setTermWeeks] = useState("");

  // Temp states for adding module
  const [moduleInputs, setModuleInputs] = useState({});

  const handleChange = (name, value) => {
    setCourse({ ...course, [name]: value });
  };

  // ➕ ADD TERM
  const addTerm = () => {
    if (!termName || !termWeeks) {
      alert("Enter term name & duration");
      return;
    }

    const newTerm = {
      id: Date.now(),
      name: termName,
      duration_week: termWeeks,
      modules: []
    };

    setCourse({
      ...course,
      terms: [...course.terms, newTerm]
    });

    setTermName("");
    setTermWeeks("");
  };

  // ❌ DELETE TERM
  const deleteTerm = (id) => {
    const updated = course.terms.filter((t) => t.id !== id);
    setCourse({ ...course, terms: updated });
  };

  // 🔄 Update temp module input for each term
  const handleModuleInput = (termId, field, value) => {
    setModuleInputs({
      ...moduleInputs,
      [termId]: {
        ...moduleInputs[termId],
        [field]: value
      }
    });
  };

  // ➕ ADD MODULE
  const addModule = (termId) => {
    const moduleData = moduleInputs[termId];

    if (!moduleData?.name || !moduleData?.weeks || !moduleData?.sections) {
      alert("Enter module name, duration & section count");
      return;
    }

    const updatedTerms = course.terms.map((term) => {
      if (term.id === termId) {
        return {
          ...term,
          modules: [
            ...term.modules,
            {
              id: Date.now(),
              name: moduleData.name,
              duration_week: moduleData.weeks,
              sections: moduleData.sections
            }
          ]
        };
      }
      return term;
    });

    setCourse({ ...course, terms: updatedTerms });

    // Clear module input for that term
    setModuleInputs({
      ...moduleInputs,
      [termId]: { name: "", weeks: "", sections: "" }
    });
  };

  // ❌ DELETE MODULE
  const deleteModule = (termId, moduleId) => {
    const updatedTerms = course.terms.map((term) => {
      if (term.id === termId) {
        return {
          ...term,
          modules: term.modules.filter((m) => m.id !== moduleId)
        };
      }
      return term;
    });

    setCourse({ ...course, terms: updatedTerms });
  };

  // SAVE COURSE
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

      {/* ---------------- BASIC DETAILS ---------------- */}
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

        <Select onValueChange={(v) => handleChange("mode", v)} defaultValue="Offline">
          <SelectTrigger><SelectValue placeholder="Mode" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Offline">Offline</SelectItem>
            <SelectItem value="Online">Online</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>

        <Select onValueChange={(v) => handleChange("status", v)} defaultValue="Draft">
          <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* ---------------- TEXTAREAS ---------------- */}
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

      {/* ---------------- TERM + MODULE SECTION ---------------- */}
      <div className="mt-8 border p-6 rounded-xl bg-white shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Course Terms</h2>

        {/* ADD TERM */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <Input placeholder="Term Name" value={termName}
            onChange={(e) => setTermName(e.target.value)} />

          <Input placeholder="Duration (weeks)" value={termWeeks}
            onChange={(e) => setTermWeeks(e.target.value)} />

          <Button onClick={addTerm} className="bg-green-600">
            + Add Term
          </Button>
        </div>

        {/* TERM LIST */}
        {course.terms.map((term) => (
          <div key={term.id} className="border p-4 rounded-lg bg-gray-100 mb-4">

            {/* TERM HEADER */}
            <div className="flex justify-between items-center">
              <div>
                <p className="font-semibold">{term.name}</p>
                <p className="text-sm text-gray-600">
                  Duration: {term.duration_week} weeks
                </p>
              </div>

              <Button variant="destructive" onClick={() => deleteTerm(term.id)} className="p-2">
                <Trash2 size={18} />
              </Button>
            </div>

            {/* --------------- ADD MODULE --------------- */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              <Input
                placeholder="Module Name"
                value={moduleInputs[term.id]?.name || ""}
                onChange={(e) => handleModuleInput(term.id, "name", e.target.value)}
              />

              <Input
                placeholder="Duration (weeks)"
                value={moduleInputs[term.id]?.weeks || ""}
                onChange={(e) => handleModuleInput(term.id, "weeks", e.target.value)}
              />

              <Input
                placeholder="No. of Sections"
                value={moduleInputs[term.id]?.sections || ""}
                onChange={(e) => handleModuleInput(term.id, "sections", e.target.value)}
              />

              <Button className="bg-blue-600" onClick={() => addModule(term.id)}>
                + Add Module
              </Button>
            </div>

            {/* MODULE LIST */}
            {term.modules.map((m) => (
              <div key={m.id} className="p-3 bg-white mt-3 border rounded flex justify-between">
                <div>
                  <p className="font-medium">{m.name}</p>
                  <p className="text-xs text-gray-600">
                    {m.duration_week} weeks • {m.sections} sections
                  </p>
                </div>

                <Button
                  variant="destructive"
                  className="p-2"
                  onClick={() => deleteModule(term.id, m.id)}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* ---------------- ADMISSION DETAILS ---------------- */}
      <div className="grid grid-cols-3 gap-5 mt-6 border p-6 rounded-xl bg-white shadow-sm">
        <Input placeholder="Max Seats" onChange={(e) => handleChange("max_seats", e.target.value)} />
        <Input type="date" onChange={(e) => handleChange("enroll_open", e.target.value)} />
        <Input type="date" onChange={(e) => handleChange("enroll_close", e.target.value)} />
        <Input placeholder="Total Fee" onChange={(e) => handleChange("total_fee", e.target.value)} />
        <Input placeholder="Registration Fee" onChange={(e) => handleChange("reg_fee", e.target.value)} />
        <Input placeholder="DOJ Amount" onChange={(e) => handleChange("doj_amount", e.target.value)} />
      </div>

      {/* ---------------- PAYMENT SETTINGS ---------------- */}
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

      {/* SAVE BUTTON */}
      <Button className="mt-8 bg-blue-600 hover:bg-blue-700" onClick={handleSave}>
        Save Course
      </Button>
    </div>
  );
}
