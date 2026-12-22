"use client";

import { Suspense } from "react";
import { useParams, useRouter } from "next/navigation";

const jobs = [
  {
    title: "Digital Marketing Intern",
    company: "GrowthLab Indonesia",
    location: "Jakarta",
    type: "Internship",
    salary: "Rp1.500.000 - Rp2.500.000",
    description:
      "Kesempatan untuk belajar dan mengembangkan strategi pemasaran digital bersama tim GrowthLab Indonesia.",
    responsibilities: [
      "Membantu mengelola kampanye digital marketing.",
      "Membuat konten promosi untuk media sosial.",
      "Menganalisis performa kampanye pemasaran.",
    ],
    requirements: [
      "Mahasiswa atau fresh graduate.",
      "Memiliki minat di bidang digital marketing.",
      "Kreatif dan mampu bekerja sama dalam tim.",
    ],
  },
  {
    title: "Social Media Specialist",
    company: "Creative Studio",
    location: "Bogor",
    type: "Full-time",
    salary: "Rp4.000.000 - Rp6.000.000",
    description:
      "Mengelola media sosial perusahaan dan mengembangkan strategi konten yang menarik.",
    responsibilities: [
      "Mengelola akun media sosial.",
      "Membuat kalender konten.",
      "Mengevaluasi performa konten.",
    ],
    requirements: [
      "Memahami platform media sosial.",
      "Kreatif dan komunikatif.",
      "Mampu membuat konten digital.",
    ],
  },
  {
    title: "Business Development Intern",
    company: "FutureWorks",
    location: "Depok",
    type: "Internship",
    salary: "Rp1.000.000 - Rp2.000.000",
    description:
      "Mendukung pengembangan bisnis dan membantu tim menemukan peluang kerja sama baru.",
    responsibilities: [
      "Melakukan riset pasar.",
      "Membantu mencari calon mitra bisnis.",
      "Menyusun laporan perkembangan bisnis.",
    ],
    requirements: [
      "Mahasiswa atau fresh graduate.",
      "Memiliki kemampuan komunikasi.",
      "Tertarik pada bidang bisnis.",
    ],
  },
  {
    title: "Graphic Designer",
    company: "Pixel Creative",
    location: "Bandung",
    type: "Full-time",
    salary: "Rp4.000.000 - Rp5.500.000",
    description:
      "Menghasilkan desain visual kreatif untuk kebutuhan branding dan pemasaran.",
    responsibilities: [
      "Membuat desain untuk media sosial.",
      "Mengembangkan materi visual promosi.",
      "Bekerja sama dengan tim kreatif.",
    ],
    requirements: [
      "Memahami dasar desain grafis.",
      "Menguasai software desain.",
      "Memiliki kreativitas dan ketelitian.",
    ],
  },
];

function JobDetailContent() {
  const params = useParams();
  const router = useRouter();
  const id = String(params?.id ?? "");

  const job = jobs[Number(id)];

  if (!job) {
    return (
      <main style={{ padding: "40px", textAlign: "center" }}>
        <h1>Lowongan tidak ditemukan</h1>
        <button onClick={() => router.push("/jobs")}>
          Kembali ke Lowongan
        </button>
      </main>
    );
  }

  return (
    <main
      style={{
        maxWidth: "850px",
        margin: "40px auto",
        padding: "25px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <button
        onClick={() => router.push("/jobs")}
        style={{
          border: "none",
          background: "none",
          cursor: "pointer",
          marginBottom: "25px",
        }}
      >
        ← Kembali ke daftar lowongan
      </button>

      <div
        style={{
          padding: "30px",
          border: "1px solid #e5e7eb",
          borderRadius: "15px",
        }}
      >
        <h1 style={{ fontSize: "30px", marginBottom: "10px" }}>
          {job.title}
        </h1>

        <p style={{ fontSize: "18px", color: "#555" }}>
          {job.company}
        </p>

        <p>
          📍 {job.location} | {job.type}
        </p>

        <h3 style={{ color: "#2563eb" }}>{job.salary}</h3>

        <hr style={{ margin: "25px 0" }} />

        <h2>Deskripsi Pekerjaan</h2>
        <p style={{ lineHeight: "1.8" }}>{job.description}</p>

        <h2 style={{ marginTop: "25px" }}>Tanggung Jawab</h2>
        <ul style={{ lineHeight: "2" }}>
          {job.responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <h2 style={{ marginTop: "25px" }}>Kualifikasi</h2>
        <ul style={{ lineHeight: "2" }}>
          {job.requirements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <button
          onClick={() => router.push("/jobs")}
          style={{
            marginTop: "25px",
            background: "#2563eb",
            color: "white",
            padding: "14px 25px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Kembali ke Lowongan
        </button>
      </div>
    </main>
  );
}

export default function JobDetailPage() {
  return (
    <Suspense fallback={<div style={{ padding: "40px" }}>Memuat...</div>}>
      <JobDetailContent />
    </Suspense>
  );
}