"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function TermSetupForm() {
  const [terms, setTerms] = useState([]);
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddTerm = () => {
    setTerms([...terms, formData]);
    setFormData({});
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="shadow-xl rounded-2xl p-6">
        <CardContent className="space-y-6">
          <h1 className="text-2xl font-bold mb-4">Term Setup Form</h1>

          {/* Term Name */}
          <Select onValueChange={(v) => setFormData({ ...formData, termName: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Select Term Name" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Term 1">Term 1</SelectItem>
              <SelectItem value="Term 2">Term 2</SelectItem>
              <SelectItem value="Term 3">Term 3</SelectItem>
              <SelectItem value="Term 4">Term 4</SelectItem>
              <SelectItem value="Semester 1">Semester 1</SelectItem>
              <SelectItem value="Semester 2">Semester 2</SelectItem>
            </SelectContent>
          </Select>

          {/* Term Code */}
          <Input name="termCode" placeholder="Term Code (e.g., T1, T2, S1)" onChange={handleChange} />

          {/* Description */}
          <Textarea name="description" placeholder="Term Description" onChange={handleChange} />

          {/* Term Duration */}
          <Input name="termDuration" placeholder="Term Duration (Months)" onChange={handleChange} />

          {/* Term Dates */}
          <Input type="date" name="termStart" onChange={handleChange} />
          <Input type="date" name="termEnd" onChange={handleChange} />

          {/* Optional Term Fee */}
          <Input name="termFee" placeholder="Term Fee (Optional)" onChange={handleChange} />

          {/* Faculty */}
          <Input name="facultyAssigned" placeholder="Faculty Assigned" onChange={handleChange} />

          {/* Add Term Button */}
          <Button onClick={handleAddTerm} className="w-full text-lg rounded-2xl">Add Term</Button>

          {/* Display Added Terms */}
          {terms.length > 0 && (
            <div className="mt-6 space-y-4">
              <h2 className="text-xl font-semibold">Added Terms</h2>
              {terms.map((t, index) => (
                <Card key={index} className="p-4 rounded-xl shadow-md">
                  <p><b>Term:</b> {t.termName}</p>
                  <p><b>Code:</b> {t.termCode}</p>
                  <p><b>Duration:</b> {t.termDuration} Months</p>
                  <p><b>Start:</b> {t.termStart}</p>
                  <p><b>End:</b> {t.termEnd}</p>
                  <p><b>Faculty:</b> {t.facultyAssigned}</p>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
