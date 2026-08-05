"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { toast } from "sonner";

export default function AddTermPage() {
  const router = useRouter();

  const [term, setTerm] = useState({
    name: "",
    code: "",
    duration: "",
    description: "",
    status: "Active",
  });

  const handleChange = (name, value) => {
    setTerm({ ...term, [name]: value });
  };

  const handleSubmit = () => {
    // Simple validation
    if (!term.name || !term.code || !term.duration) {
      toast.error("Please fill all required fields.");
      return;
    }

    // Get existing terms
    const existing = JSON.parse(localStorage.getItem("terms") || "[]");

    // Add new term
    existing.push(term);

    // Save to localStorage
    localStorage.setItem("terms", JSON.stringify(existing));

    toast.success("Term added successfully!");

    // Redirect to list page
    setTimeout(() => {
      router.push("/dashbord/term");
    }, 800);
  };

  return (
    <div className="p-8">
      <p className="text-sm text-gray-500 mb-2">
        Dashboard / Terms / <span className="text-blue-600 font-medium">Add New Term</span>
      </p>

      <h1 className="text-2xl font-semibold mb-6">Add New Term</h1>

      {/* Form Grid */}
      <div className="grid grid-cols-2 gap-5 border p-6 rounded-xl bg-white shadow-sm">

        <Input
          placeholder="Term Name (e.g., Term 1)"
          value={term.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />

        <Input
          placeholder="Term Code (e.g., TRM-01)"
          value={term.code}
          onChange={(e) => handleChange("code", e.target.value)}
        />

        <Input
          placeholder="Duration (e.g., 3 Months)"
          value={term.duration}
          onChange={(e) => handleChange("duration", e.target.value)}
        />

        <Select
          defaultValue="Active"
          onValueChange={(value) => handleChange("status", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Status" />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Description */}
      <Textarea
        className="mt-6"
        placeholder="Term Description..."
        value={term.description}
        onChange={(e) => handleChange("description", e.target.value)}
      />

      {/* Save Button */}
      <Button
        className="mt-8 bg-blue-600 hover:bg-blue-700"
        onClick={handleSubmit}
      >
        Save Term
      </Button>
    </div>
  );
}
