"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";

export default function CourseMasterForm() {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Card className="shadow-xl rounded-2xl p-6">
        <CardContent className="space-y-6">
          <h1 className="text-2xl font-bold mb-4">Course Master Form</h1>

          {/* Course Name */}
          <Input name="courseName" placeholder="Course Name" onChange={handleChange} />

          {/* Course Code */}
          <Input name="courseCode" placeholder="Course Code" onChange={handleChange} />

          {/* Course Duration */}
          <Select name="duration" onValueChange={(v) => setFormData({ ...formData, duration: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Course Duration (Months)" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="6">6 Months</SelectItem>
              <SelectItem value="12">12 Months</SelectItem>
              <SelectItem value="18">18 Months</SelectItem>
              <SelectItem value="24">24 Months</SelectItem>
            </SelectContent>
          </Select>

          {/* Start & End Dates */}
          <Input type="date" name="startDate" onChange={handleChange} />
          <Input type="date" name="endDate" onChange={handleChange} />

          {/* Enrollment */}
          <Input name="enrollmentLimit" placeholder="Enrollment Limit" onChange={handleChange} />

          {/* Fees */}
          <Input name="courseFee" placeholder="Course Fee (Total)" onChange={handleChange} />
          <Input name="registrationFee" placeholder="Registration Fee" onChange={handleChange} />
          <Input name="joiningAmount" placeholder="DOJ Amount" onChange={handleChange} />

          {/* Payment Type */}
          <Select name="paymentType" onValueChange={(v) => setFormData({ ...formData, paymentType: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Payment Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="emi">EMI</SelectItem>
              <SelectItem value="oneTime">One-Time</SelectItem>
            </SelectContent>
          </Select>

          {/* EMI Details */}
          <Input name="emiAmount" placeholder="EMI Amount" onChange={handleChange} />
          <Input name="emiCount" placeholder="No. of EMIs" onChange={handleChange} />

          {/* Description Fields */}
          <Textarea name="courseDescription" placeholder="Course Description" onChange={handleChange} />
          <Textarea name="eligibility" placeholder="Eligibility" onChange={handleChange} />
          <Textarea name="careerOutcomes" placeholder="Career Outcomes" onChange={handleChange} />
          <Textarea name="softwareTools" placeholder="Software Tools Covered" onChange={handleChange} />

          {/* Faculty + Batch */}
          <Input name="facultyAssigned" placeholder="Faculty Assigned" onChange={handleChange} />

          <Select name="batchTiming" onValueChange={(v) => setFormData({ ...formData, batchTiming: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Batch Timing" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="morning">Morning</SelectItem>
              <SelectItem value="evening">Evening</SelectItem>
              <SelectItem value="weekend">Weekend</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={() => console.log(formData)} className="w-full text-lg rounded-2xl">Save Course</Button>
        </CardContent>
      </Card>
    </div>
  );
}
