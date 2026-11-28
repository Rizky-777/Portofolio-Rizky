import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const PORTFOLIO_PATH = path.resolve("client/src/data/portfolio.ts");

const rl = readline.createInterface({ input, output });

async function ask(question, defaultValue = "") {
  const prompt = defaultValue ? `${question} [${defaultValue}]: ` : `${question}: `;
  const answer = await rl.question(prompt);
  return answer.trim() || defaultValue;
}

async function addCertificate() {
  console.log("\n--- [1] TAMBAH SERTIFIKAT BARU (3D COVERFLOW) ---");
  const name = await ask("Nama Sertifikat / Lisensi", "Sertifikat Baru");
  const issuer = await ask("Lembaga Penerbit (Issuer)", "Dicoding / Samsung / IBM / Google");
  const date = await ask("Tahun / Periode", "2026");
  const tag = await ask("Tag Kategori (contoh: AI / Cloud, Cybersecurity, Web)", "AI / Engineering");
  const description = await ask("Deskripsi Singkat Capaian", "Menyelesaikan program pelatihan dan sertifikasi kompetensi industri.");
  const imageFile = await ask("Nama file gambar di client/public/certificates/ (atau tekan enter untuk default)", "brighton-internship.jpg");
  const verifyUrl = await ask("Link Verifikasi / Google Drive Bukti Dokumen", "https://drive.google.com/");

  const credentialPath = imageFile.startsWith("/") ? imageFile : `/certificates/${imageFile}`;

  const snippet = `  {
    name: ${JSON.stringify(name)},
    issuer: ${JSON.stringify(issuer)},
    date: ${JSON.stringify(date)},
    tag: ${JSON.stringify(tag)},
    description: ${JSON.stringify(description)},
    credential: ${JSON.stringify(credentialPath)},
    verifyUrl: ${JSON.stringify(verifyUrl)},
  },\n`;

  let content = fs.readFileSync(PORTFOLIO_PATH, "utf-8");
  const marker = "export const certifications = [";
  if (!content.includes(marker)) {
    console.error("Gagal menemukan marker 'certifications' di portfolio.ts");
    return;
  }

  content = content.replace(marker, `${marker}\n${snippet}`);
  fs.writeFileSync(PORTFOLIO_PATH, content, "utf-8");
  console.log("\n✅ Sertifikat berhasil ditambahkan ke portfolio.ts!");
}

async function addProject() {
  console.log("\n--- [2] TAMBAH PROYEK BARU ---");
  const title = await ask("Judul Proyek", "Aplikasi Rekayasa Perangkat Lunak");
  const date = await ask("Tahun / Periode Proyek", "2026");
  const shortDescription = await ask("Deskripsi Singkat (1 kalimat)", "Sistem berbasis web/mobile terintegrasi untuk otomatisasi proses bisnis.");
  const highlight1 = await ask("Poin Capaian 1", "Merancang arsitektur sistem secara end-to-end.");
  const highlight2 = await ask("Poin Capaian 2", "Mengoptimalkan performa respons query dan latensi eksekusi.");
  const techStr = await ask("Teknologi yang Digunakan (pisahkan dengan koma)", "Laravel 12, React Native, TypeScript, Tailwind CSS");
  const category = await ask("Kategori Proyek", "Full-Stack Web · AI Systems");
  const demoUrl = await ask("Link Live Demo (opsional, enter jika tidak ada)", "");
  const sourceUrl = await ask("Link Repository GitHub (opsional, enter jika tidak ada)", "https://github.com/Rizky-777");

  const techArray = techStr.split(",").map((t) => t.trim()).filter(Boolean);

  const linkSnippet =
    demoUrl || sourceUrl
      ? `\n    links: {
      ${demoUrl ? `demo: ${JSON.stringify(demoUrl)},` : ""}
      ${sourceUrl ? `source: ${JSON.stringify(sourceUrl)},` : ""}
    },`
      : "";

  const snippet = `  {
    title: ${JSON.stringify(title)},
    date: ${JSON.stringify(date)},
    shortDescription: ${JSON.stringify(shortDescription)},
    description: ${JSON.stringify(`**${title}**\\n\\n${shortDescription}`)},
    highlights: [
      ${JSON.stringify(highlight1)},
      ${JSON.stringify(highlight2)},
    ],
    technologies: ${JSON.stringify(techArray)},
    category: ${JSON.stringify(category)},${linkSnippet}
  },\n`;

  let content = fs.readFileSync(PORTFOLIO_PATH, "utf-8");
  const marker = "export const otherProjects: readonly Project[] = [";
  if (!content.includes(marker)) {
    console.error("Gagal menemukan marker 'otherProjects' di portfolio.ts");
    return;
  }

  content = content.replace(marker, `${marker}\n${snippet}`);
  fs.writeFileSync(PORTFOLIO_PATH, content, "utf-8");
  console.log("\n✅ Proyek baru berhasil ditambahkan ke otherProjects di portfolio.ts!");
}

async function addExperience() {
  console.log("\n--- [3] TAMBAH PENGALAMAN KERJA / RISET ---");
  const type = await ask("Tipe (Work / Academic / Leadership)", "Work");
  const organization = await ask("Nama Perusahaan / Organisasi / Lembaga", "PT Inovasi Teknologi");
  const role = await ask("Jabatan / Posisi", "Software Engineer");
  const date = await ask("Periode (contoh: Jan 2026 – Sekarang)", "2026");
  const location = await ask("Lokasi (contoh: Jakarta / Remote)", "Bekasi / Remote");
  const detail1 = await ask("Tugas / Capaian Utama 1", "Mengembangkan fitur sistem web performa tinggi.");
  const detail2 = await ask("Tugas / Capaian Utama 2", "Berkolaborasi dalam sprint agile dan implementasi code review.");

  const snippet = `  {
    type: ${JSON.stringify(type)},
    organization: ${JSON.stringify(organization)},
    role: ${JSON.stringify(role)},
    date: ${JSON.stringify(date)},
    location: ${JSON.stringify(location)},
    details: [
      ${JSON.stringify(detail1)},
      ${JSON.stringify(detail2)},
    ],
  },\n`;

  let content = fs.readFileSync(PORTFOLIO_PATH, "utf-8");
  const marker = "export const experiences = [";
  if (!content.includes(marker)) {
    console.error("Gagal menemukan marker 'experiences' di portfolio.ts");
    return;
  }

  content = content.replace(marker, `${marker}\n${snippet}`);
  fs.writeFileSync(PORTFOLIO_PATH, content, "utf-8");
  console.log("\n✅ Pengalaman baru berhasil ditambahkan ke portfolio.ts!");
}

async function addAward() {
  console.log("\n--- [4] TAMBAH PENGHARGAAN (AWARD) ---");
  const title = await ask("Nama Penghargaan / Gelar Juara", "Juara 1 Tech Challenge");
  const category = await ask("Kategori / Jalur", "AI & Software Innovation Track");
  const organizer = await ask("Penyelenggara", "Kementerian / Perusahaan");
  const date = await ask("Tahun / Bulan", "2026");
  const detail = await ask("Deskripsi Pencapaian", "Meraih penghargaan atas inovasi implementasi sistem teknologi.");

  const snippet = `  [
    ${JSON.stringify(title)},
    ${JSON.stringify(category)},
    ${JSON.stringify(organizer)},
    ${JSON.stringify(date)},
    ${JSON.stringify(detail)},
  ],\n`;

  let content = fs.readFileSync(PORTFOLIO_PATH, "utf-8");
  const marker = "export const awards = [";
  if (!content.includes(marker)) {
    console.error("Gagal menemukan marker 'awards' di portfolio.ts");
    return;
  }

  content = content.replace(marker, `${marker}\n${snippet}`);
  fs.writeFileSync(PORTFOLIO_PATH, content, "utf-8");
  console.log("\n✅ Penghargaan baru berhasil ditambahkan ke portfolio.ts!");
}

async function updateLinks() {
  console.log("\n--- [5] PERBARUI LINK PROFIL UTAMA ---");
  let content = fs.readFileSync(PORTFOLIO_PATH, "utf-8");

  const githubMatch = content.match(/github:\s*"([^"]+)"/);
  const currentGithub = githubMatch ? githubMatch[1] : "https://github.com/Rizky-777";
  const newGithub = await ask("URL GitHub", currentGithub);

  const linkedinMatch = content.match(/linkedin:\s*"([^"]+)"/);
  const currentLinkedin = linkedinMatch ? linkedinMatch[1] : "";
  const newLinkedin = await ask("URL LinkedIn", currentLinkedin);

  const waMatch = content.match(/whatsapp:\s*"([^"]+)"/);
  const currentWa = waMatch ? waMatch[1] : "https://wa.me/6289519851142";
  const newWa = await ask("URL WhatsApp", currentWa);

  const resumeMatch = content.match(/resume:\s*"([^"]+)"/);
  const currentResume = resumeMatch ? resumeMatch[1] : "/CV_Rizky_Maulana_Harahap_Terbaru.pdf";
  const newResume = await ask("Path / URL Resume PDF", currentResume);

  content = content.replace(/github:\s*"[^"]+"/, `github: ${JSON.stringify(newGithub)}`);
  content = content.replace(/linkedin:\s*"[^"]+"/, `linkedin: ${JSON.stringify(newLinkedin)}`);
  content = content.replace(/whatsapp:\s*"[^"]+"/, `whatsapp: ${JSON.stringify(newWa)}`);
  content = content.replace(/resume:\s*"[^"]+"/, `resume: ${JSON.stringify(newResume)}`);

  fs.writeFileSync(PORTFOLIO_PATH, content, "utf-8");
  console.log("\n✅ Link profil berhasil diperbarui!");
}

async function main() {
  console.log("=================================================================");
  console.log("🛠️  ASISTEN PORTOFOLIO MANDIRI — RIZKY MAULANA HARAHAP");
  console.log("=================================================================");
  console.log("Pilih data yang ingin Anda tambahkan:");
  console.log("  [1] Tambah Sertifikat Baru (Coverflow 3D & Verifikasi Google Drive)");
  console.log("  [2] Tambah Proyek Baru (Card Proyek & Link Demo/Repo)");
  console.log("  [3] Tambah Pengalaman Kerja / Magang / Organisasi");
  console.log("  [4] Tambah Penghargaan (Award) Baru");
  console.log("  [5] Perbarui Link Profil (GitHub, LinkedIn, WhatsApp, CV PDF)");
  console.log("  [0] Keluar\n");

  const choice = await ask("Masukkan pilihan (1-5 / 0)", "0");

  switch (choice) {
    case "1":
      await addCertificate();
      break;
    case "2":
      await addProject();
      break;
    case "3":
      await addExperience();
      break;
    case "4":
      await addAward();
      break;
    case "5":
      await updateLinks();
      break;
    case "0":
      console.log("Selesai. Sampai jumpa!");
      break;
    default:
      console.log("Pilihan tidak valid.");
      break;
  }

  rl.close();
}

main().catch((err) => {
  console.error("Terjadi kesalahan:", err);
  rl.close();
  process.exit(1);
});
