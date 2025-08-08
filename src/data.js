import HeroImage from "/assets/exel.jpg";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/laravel.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/flutter.png";
import Tools6 from "/assets/tools/py.webp";
import Tools7 from "/assets/tools/dart.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/mysql.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Laravel",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Flutter",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Python",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Dart",
    ket: "Language",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "MySQL",
    ket: "Database",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
];

import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek2 from "/assets/proyek/proyek2.png";
import Proyek3 from "/assets/proyek/proyek3.png";
import Proyek4 from "/assets/proyek/proyek4.png";
import Proyek5 from "/assets/proyek/proyek5.png";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Sistem Deteksi Kantuk berdasarkan Ekspresi Wajah",
    desk: "Aplikasi ini membantu driver mengidentifikasi kantuk saat mengemudi. ",
    tools: ["Flutter", "Dart", "Python", "MySQL"],
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "Website Penjadwalan Sidang TA",
    desk: "Mengembangkan sistem web untuk mengatur jadwal sidang tugas akhir dengan efisien.",
    tools: ["Laravel", "MySQl", "Bootstrap"],
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Web Portfolio",
    desk: "Membuat website portfolio yang menarik dan responsif.",
    tools: ["JavaScript", "TailwindCSS", "ReactJs", "Vite"],
    dad: "400",
    link: "#"
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Web Inventaris Barang Sekolah",
    desk: "Membuat website inventaris barang sekolah supaya memudahkan pencatatan barang masuk dan keluar serta jumlah barang yang rusak dan barang yang masih bagus",
    tools: ["Vite", "Laravel", "MySQL"],
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Desain baru untuk Spadati(e-learning) PNP",
    desk: "Mendesain ulang aplikasi e-learning PNP untuk meningkatkan kenyamanan pengguna.",
    tools: ["Figma", "Canva"],
    dad: "600",
    link: "https://www.figma.com/proto/nwgq5GmwbAy9Z9BgW3cnba/Re-Desain-SPADA-TI?node-id=292-1089&starting-point-node-id=349%3A1007&scaling=min-zoom&content-scaling=fixed"
  }
];

export const dataResume = {
    pendidikan: [
      {
        id: 1,
        tahun: "2022 - Sekarang",
        institusi: "Politeknik Negeri Padang",
        jurusan: "Teknologi Rekayasa Perangkat Lunak",
      },
      {
        id: 2,
        tahun: "2019 - 2022",
        institusi: "SMA Negeri 2 Padang",
        jurusan: "Ilmu Pengetahuan Alam",
      },
      {
        id: 3,
        tahun: "2016 - 2019",
        institusi: "SMP Negeri 1 Padang",
        jurusan: "",
      },
      {
        id: 4,
        tahun: "2010 - 2016",
        institusi: "SD Negeri 02 Koto Salak",
        jurusan: "",
      }
    ],
    pengalaman: [
      {
        id: 1,
        tahun: "2025",
        jabatan: "Mahasiswa Intern",
        deskripsi: "Mengembangkan dan belajar membangun CV ATS, CV Kreatif, dan WEB Portofolio"
      },
      {
        id: 2,
        tahun: "2024",
        jabatan: "Pertukaran Mahasiswa Merdeka 4 (PMM 4)",
        deskripsi: "Terlibat dalam kegiatan Modul Nusantara yang berfokus pada kebinekaan, inspirasi,refleksi, dan kontribusi sosial."
      }
    ],
}
