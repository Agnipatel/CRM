"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: any) => {
    e.preventDefault();

    // Temporary demo auth
    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("user", "loggedin");
      router.push("/dashbord");
    } else {
      alert("Invalid login details");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <Input
          type="email"
          placeholder="Email"
          className="mb-4"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          type="password"
          placeholder="Password"
          className="mb-4"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button className="w-full" type="submit">
          Login
        </Button>
      </form>
    </div>
  );
}
