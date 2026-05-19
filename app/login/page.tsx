"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function login() {

    if (
      email === "hospital@homecare.com" &&
      password === "123456"
    ) {

      localStorage.setItem(
        "hospital-auth",
        "true"
      );

      router.push("/hospital");

    } else {

      alert("Wrong credentials");

    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white rounded-[35px] shadow-2xl p-10 w-full max-w-md">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-black text-blue-700">
            HomeCare
          </h1>

          <p className="mt-3 text-gray-500">
            Hospital Login
          </p>

        </div>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="
              w-full
              border-2
              border-blue-200
              rounded-2xl
              px-5
              py-4
              text-black
              focus:outline-none
              focus:border-cyan-500
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="
              w-full
              border-2
              border-blue-200
              rounded-2xl
              px-5
              py-4
              text-black
              focus:outline-none
              focus:border-cyan-500
            "
          />

          <button
            onClick={login}
            className="
              w-full
              bg-gradient-to-r
              from-blue-600
              to-cyan-500
              text-white
              py-4
              rounded-2xl
              font-bold
              hover:scale-[1.02]
              transition
            "
          >
            Login
          </button>

        </div>

      </div>

    </div>
  );
}