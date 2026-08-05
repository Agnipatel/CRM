// File: app/fee-structure/page.tsx
// Next.js (App Router) Fee Structure Page in TypeScript

"use client";

import React, { useState } from "react";

export default function FeeStructurePage() {
  const [total, setTotal] = useState<number>(60000);
  const [reg, setReg] = useState<number>(5000);
  const [doj, setDoj] = useState<number>(10000);

  const remaining: number = total - (reg + doj);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Fee Structure</h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-5">
        <div>
          <label className="block font-medium">Total Course Fee (₹)</label>
          <input
            type="number"
            value={total}
            onChange={(e) => setTotal(Number(e.target.value))}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div>
          <label className="block font-medium">Registration Amount (₹)</label>
          <input
            type="number"
            value={reg}
            onChange={(e) => setReg(Number(e.target.value))}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div>
          <label className="block font-medium">DOJ Amount (₹)</label>
          <input
            type="number"
            value={doj}
            onChange={(e) => setDoj(Number(e.target.value))}
            className="w-full border p-2 rounded mt-1"
          />
        </div>

        <div className="p-4 bg-gray-50 border rounded">
          <p className="text-lg font-semibold">
            Remaining Amount: ₹{remaining}
          </p>
        </div>
      </div>
    </div>
  );
}