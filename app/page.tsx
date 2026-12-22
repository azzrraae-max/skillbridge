
"use client";

import { useState } from "react";

const jobs = [
  {
    id: 1,
    title: "Digital Marketing Intern",
    company: "GrowthLab Indonesia",
    location: "Jakarta",
    type: "Internship",
    category: "Marketing",
    salary: "Rp1.500.000 - Rp2.500.000",
    description:
      "Membantu mengelola media sosial, membuat strategi pemasaran digital, menganalisis performa konten, dan mendukung campaign marketing perusahaan.",
  },
  {
    id: 2,
    title: "Social Media Specialist",
    company: "Creative Studio",
    location: "Bogor",
    type: "Full-time",
    category: "Social Media",
    salary: "Rp4.000.000 - Rp6.000.000",
    description:
      "Mengembangkan konten media sosial, mengelola engagement audiens, membuat kalender konten, dan meningkatkan brand awareness.",
  },
  {
    id: 3,
    title: "Business Development Intern",
    company: "FutureWorks",
    location: "Depok",
    type: "Internship",
    category: "Business",
    salary: "Rp1.000.000 - Rp2.000.000",
    description:
      "Membantu riset pasar, mengidentifikasi peluang bisnis, menyusun laporan, dan mendukung pengembangan strategi perusahaan.",
  },
  {
    id: 4,
    title: "Graphic Designer",
    company: "Pixel Creative",
    location: "Bandung",
    type: "Full-time",
    category: "Design",
    salary: "Rp4.000.000 - Rp5.500.000",
    description:
      "Membuat desain visual untuk kebutuhan branding, media sosial, promosi, dan berbagai materi kreatif perusahaan.",
  },
  {
    id: 5,
    title: "Finance Assistant",
    company: "Nusa Finance",
    location: "Jakarta",
    type: "Part-time",
    category: "Finance",
    salary: "Rp2.000.000 - Rp3.000.000",
    description:
      "Mendukung administrasi keuangan, dokumentasi transaksi, pengelolaan data, dan penyusunan laporan keuangan sederhana.",
  },
  {
    id: 6,
    title: "Content Creator Intern",
    company: "Media Kreatif",
    location: "Remote",
    type: "Internship",
    category: "Social Media",
    salary: "Rp1.000.000 - Rp2.000.000",
    description:
      "Membuat ide konten, menulis caption, membantu produksi video, dan mengembangkan kreativitas untuk platform digital.",
  },
];

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedJob, setSelectedJob] = useState<(typeof jobs)[number] | null>(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesKeyword =
      job.title.toLowerCase().includes(keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(keyword.toLowerCase());

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesCategory =
      category === "Semua" || job.category === category;

    return matchesKeyword && matchesLocation && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-extrabold text-blue-700">
            Skill<span className="text-slate-800">Bridge.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#beranda" className="text-blue-700 font-medium">
              Beranda
            </a>
            <a href="#pekerjaan" className="hover:text-blue-700">
              Cari Kerja
            </a>
            <a href="#kategori" className="hover:text-blue-700">
              Kategori
            </a>
            <a href="#tentang" className="hover:text-blue-700">
              Tentang Kami
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="px-3 py-2 font-semibold text-slate-700"
            >
              Masuk
            </a>
            <a
              href="/register"
              className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Daftar
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="beranda"
        className="bg-gradient-to-br from-blue-50 via-white to-blue-100"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="inline-block rounded-full border border-blue-100 bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm">
              ✨ Your Career Journey Starts Here
            </span>

            <h1 className="mt-8 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Temukan Karier Impianmu Bersama{" "}
              <span className="text-blue-700">SkillBridge.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Hubungkan kemampuan, potensi, dan peluangmu dengan
              perusahaan terbaik. Mulai perjalanan kariermu bersama
              SkillBridge.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/jobs"
                className="rounded-xl bg-blue-700 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-800"
              >
                Cari Pekerjaan →
              </a>

              <a
                href="/register"
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 hover:bg-slate-50"
              >
                Bergabung Sekarang
              </a>
            </div>
          </div>

          {/* HERO CARD */}
          <div className="rounded-3xl border border-white bg-white p-6 shadow-xl md:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Career Dashboard</p>
                <h2 className="mt-2 text-xl font-bold">
                  Peluang untukmu
                </h2>
              </div>

              <div className="rounded-2xl bg-blue-50 p-5 text-3xl">
                💼
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-blue-700 p-6 text-white">
              <p className="text-sm">Temukan peluang baru</p>
              <h3 className="mt-3 text-2xl font-bold">
                Masa depan dimulai hari ini!
              </h3>
              <div className="mt-5 flex items-center justify-between">
                <span>Explore your potential</span>
                <span className="text-3xl">🚀</span>
              </div>
            </div>

            <h3 className="mt-6 font-bold">Rekomendasi Pekerjaan</h3>

            {jobs.slice(0, 2).map((job) => (
              <div
                key={job.id}
                className="mt-4 rounded-xl border border-slate-100 p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-blue-50 p-4 text-xl">
                    💻
                  </div>
                  <div>
                    <h4 className="font-bold">{job.title}</h4>
                    <p className="mt-1 text-sm text-slate-500">
                      {job.category} • {job.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section id="kategori" className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center">
          <p className="font-semibold text-blue-700">Kategori</p>
          <h2 className="mt-3 text-3xl font-extrabold">
            Jelajahi Bidang Karier
          </h2>
          <p className="mt-3 text-slate-500">
            Temukan pekerjaan sesuai minat dan kemampuanmu.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {[
            "Marketing",
            "Business",
            "Technology",
            "Design",
            "Finance",
            "Social Media",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                document.getElementById("pekerjaan")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="rounded-2xl border border-slate-100 bg-white p-5 text-center font-semibold shadow-sm transition hover:border-blue-200 hover:bg-blue-50"
            >
              <div className="mb-3 text-3xl">
                {cat === "Marketing"
                  ? "📢"
                  : cat === "Business"
                  ? "📊"
                  : cat === "Technology"
                  ? "💻"
                  : cat === "Design"
                  ? "🎨"
                  : cat === "Finance"
                  ? "💰"
                  : "📱"}
              </div>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* JOB LIST */}
      <section id="pekerjaan" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="font-semibold text-blue-700">Career Opportunities</p>
            <h2 className="mt-3 text-3xl font-extrabold">
              Lowongan Terbaru
            </h2>
            <p className="mt-3 text-slate-500">
              Jelajahi peluang kerja yang tersedia.
            </p>
          </div>

          {/* SEARCH */}
          <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="grid gap-4 md:grid-cols-3">
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Cari posisi atau perusahaan..."
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Cari lokasi..."
                className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Marketing">Marketing</option>
                <option value="Business">Business</option>
                <option value="Technology">Technology</option>
                <option value="Design">Design</option>
                <option value="Finance">Finance</option>
                <option value="Social Media">Social Media</option>
              </select>
            </div>

            <button
              onClick={() => {
                setKeyword("");
                setLocation("");
                setCategory("Semua");
              }}
              className="mt-4 text-sm font-semibold text-blue-700 hover:underline"
            >
              Reset pencarian
            </button>
          </div>

          {/* JOB CARDS */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="rounded-xl bg-blue-50 p-4 text-2xl">
                    💼
                  </div>
                  <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                    {job.type}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold">{job.title}</h3>
                <p className="mt-2 text-slate-500">{job.company}</p>

                <div className="mt-5 space-y-2 text-sm text-slate-600">
                  <p>📍 {job.location}</p>
                  <p>🏷️ {job.category}</p>
                </div>

                <p className="mt-5 font-semibold text-blue-700">
                  {job.salary}
                </p>

                <button
                  onClick={() => setSelectedJob(job)}
                  className="mt-6 w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Detail →
                </button>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="mt-10 rounded-2xl bg-white p-10 text-center">
              <p className="text-lg font-semibold">
                Lowongan tidak ditemukan.
              </p>
              <p className="mt-2 text-slate-500">
                Coba kata kunci atau lokasi yang berbeda.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section id="tentang" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-blue-700 px-8 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-extrabold">
            Bangun Masa Depanmu Bersama SkillBridge
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            SkillBridge hadir untuk membantu pencari kerja menemukan
            peluang karier dan menghubungkan talenta dengan perusahaan.
          </p>
          <a
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-7 py-4 font-bold text-blue-700 hover:bg-blue-50"
          >
            Mulai Sekarang
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row">
          <div>
            <h2 className="text-2xl font-extrabold text-blue-700">
              Skill<span className="text-slate-800">Bridge.</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Bridging Skills, Creating Opportunities.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 SkillBridge. All rights reserved.
          </p>
        </div>
      </footer>

      {/* JOB DETAIL MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">
                  DETAIL LOWONGAN
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">
                  {selectedJob.title}
                </h2>
                <p className="mt-2 text-slate-500">
                  {selectedJob.company}
                </p>
              </div>

              <button
                onClick={() => setSelectedJob(null)}
                className="rounded-lg bg-slate-100 px-4 py-2 font-bold hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700">
                📍 {selectedJob.location}
              </span>
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700">
                💼 {selectedJob.type}
              </span>
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm text-blue-700">
                🏷️ {selectedJob.category}
              </span>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-bold">Deskripsi Pekerjaan</h3>
              <p className="mt-3 leading-7 text-slate-600">
                {selectedJob.description}
              </p>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-bold">Estimasi Gaji</h3>
              <p className="mt-3 font-semibold text-blue-700">
                {selectedJob.salary}
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setSelectedJob(null)}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Tutup
              </button>

              <a
                href="/login"
                className="flex-1 rounded-xl bg-blue-700 px-5 py-3 text-center font-semibold text-white hover:bg-blue-800"
              >
                Lamar Pekerjaan
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
