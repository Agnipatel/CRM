"use client";
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ModuleSetupForm() {
  const [modules, setModules] = useState([]);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("modules")) || [];
    setModules(saved);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddModule = () => {
    if (!formData.moduleName || !formData.moduleCode) return;

    const updated = [...modules, formData];

    // Save to localStorage
    localStorage.setItem("modules", JSON.stringify(updated));

    setModules(updated);
    setFormData({});
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Card className="shadow-xl rounded-2xl p-6 mb-10">
        <CardContent className="space-y-6">
          <h1 className="text-2xl font-bold mb-4">Module Setup Form</h1>

          <Input name="moduleName" placeholder="Module Name" value={formData.moduleName || ""} onChange={handleChange} />
          <Input name="moduleCode" placeholder="Module Code" value={formData.moduleCode || ""} onChange={handleChange} />
          <Input name="moduleDuration" placeholder="Module Duration" value={formData.moduleDuration || ""} onChange={handleChange} />
          <Textarea name="moduleDescription" placeholder="Module Description" value={formData.moduleDescription || ""} onChange={handleChange} />
          <Input name="softwareUsed" placeholder="Software Used" value={formData.softwareUsed || ""} onChange={handleChange} />
          <Input name="facultyAssigned" placeholder="Faculty Assigned" value={formData.facultyAssigned || ""} onChange={handleChange} />

          <Button onClick={handleAddModule} className="w-full text-lg rounded-2xl">
            Add Module
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
