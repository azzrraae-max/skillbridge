"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-blue-700">
          SkillBridge.
        </h1>

        <h2 className="mt-6 text-2xl font-bold text-slate-900">
          Selamat Datang Kembali!
        </h2>

        <p className="mt-2 text-slate-500">
          Masuk ke akunmu dan lanjutkan perjalanan karier.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
            />
          </div>

          <button
            type="button"
            onClick={() => alert("Fitur login belum terhubung ke database.")}
            className="w-full rounded-lg bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Masuk
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Belum punya akun?{" "}
          <a href="/register" className="font-semibold text-blue-700">
            Daftar
          </a>
        </p>

        <a
          href="/"
          className="mt-4 block text-center text-sm text-slate-500 hover:text-blue-700"
        >
          ← Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}