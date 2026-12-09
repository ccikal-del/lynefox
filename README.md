# Lynefox Security Platform (Frontend Only)

Dashboard keamanan **Lynefox** — hasil porting tampilan `4test` menjadi aplikasi
frontend murni. **Tanpa Laravel, PHP, database, atau backend apa pun.**

Semua halaman bisa dibuka dan saling berpindah (navigasi React Router), dengan
data contoh (dummy) yang disimpan di `src/data/mock.ts`.

## Tech Stack

- Vite
- React 19 + TypeScript
- React Router
- Tailwind CSS v4

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build untuk produksi:

```bash
npm run build
npm run preview
```

## Halaman

| URL             | Halaman                                           |
| --------------- | ------------------------------------------------- |
| `/login`        | Login (tombol Sign In langsung masuk dashboard)   |
| `/`             | Executive Security Dashboard                      |
| `/management`   | Target Management (tambah/verify/hapus target)    |
| `/scan`         | Scan Center (simulasi scan berjalan)              |
| `/vulnerability`| Vulnerability Detail & Remediation Approval       |
| `/report`       | Executive Reporting & PM Summary                  |
| `/register`     | Account Registration & Role Provisioning          |

Alias URL lama juga tetap bisa dipakai: `/scan-jobs`, `/vulnerabilities`,
`/reports`.

## Struktur

```
src/
  components/       # logo Lynefox
  data/mock.ts      # semua data dummy
  features/         # komponen UI per modul (global, management, scan, ...)
  layouts/          # LayoutApp (sidebar + header)
  lib/              # shim Inertia -> React Router
  pages/            # halaman Admin & Auth
  styles/           # Tailwind
```

## Catatan

- Semua aksi (tambah target, verifikasi, mulai scan, approve/reject temuan,
  registrasi akun) hanya mengubah state lokal di browser.
- Tidak ada request ke server. Cocok untuk demo, portofolio, atau tugas UI/UX.
- Ganti teks brand / warna di `src/components/Logo.tsx`, `src/layouts/LayoutApp.tsx`,
  dan `src/pages/Auth/LoginPage.tsx`.

## Git

```bash
git init
git add .
git commit -m "Initial commit: Lynefox frontend"
git branch -M main
git remote add origin <URL_REPO_ANDA>
git push -u origin main
```
