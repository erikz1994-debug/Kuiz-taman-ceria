# Panduan Ekspor Taman Ceria ke Android Studio & Xcode

Proyek ini sudah dilengkapi konfigurasi awal **Capacitor** (`capacitor.config.ts`), dukungan **PWA offline**, **Kunci Orang Tua (*Parental Gate*)**, halaman **Kebijakan Privasi** (`/privasi.html`), dan ikon aplikasi **1024×1024** (`public/app-icon-1024x1024.png`).

## 1. Sebelum Upload Pertama
1. Buka `capacitor.config.ts` dan ganti `appId: 'id.tamanceria.app'` menjadi ID unik milikmu (contoh: `com.namastudio.tamanceria`). ID ini **tidak bisa diubah** setelah aplikasi dirilis ke toko.
2. Perbarui email dukungan resmi pada `public/privasi.html` dan `src/components/PrivacyPolicyView.tsx`, lalu host halaman `/privasi.html` agar bisa diakses publik lewat HTTPS untuk didaftarkan ke Google Play Console & App Store Connect.

## 2. Siapkan Proyek Lokal
Pastikan **Node.js >= 24 (LTS)** sudah terpasang (dibutuhkan oleh Capacitor 9 CLI), lalu jalankan perintah ini di komputer setelah proyek diunduh atau disinkronkan dari GitHub:

```bash
npm install
npm run build
```

Pasang paket platform native sesuai kebutuhan:

```bash
# Untuk Android
npm install @capacitor/android
npx cap add android

# Untuk iOS (wajib macOS dengan Xcode)
npm install @capacitor/ios
npx cap add ios
```

Setiap kali ada perubahan kode web, jalankan:

```bash
npm run cap:sync
```

## 3. Generate Ikon & Splash Screen Native (Opsional)
Kamu bisa membuat seluruh ukuran ikon Android & iOS otomatis dari `public/app-icon-1024x1024.png`:

```bash
mkdir -p resources
cp public/app-icon-1024x1024.png resources/icon-only.png
cp public/app-icon-1024x1024.png resources/splash.png
npx @capacitor/assets generate --iconBackgroundColor '#6a8e2c' --splashBackgroundColor '#6a8e2c'
```

## 4. Build Android (Google Play Store)
1. Buka proyek di Android Studio:
   ```bash
   npm run cap:android
   ```
2. Tunggu proses Gradle Sync selesai.
3. Pilih menu **Build → Generate Signed Bundle / APK → Android App Bundle (`.aab`)**.
4. Simpan file *keystore* di tempat aman (hilangnya keystore membuat aplikasi tidak bisa diperbarui).
5. Unggah `.aab` ke **Google Play Console**.
   - **Catatan:** Akun pengembang pribadi baru (dibuat setelah 13 Nov 2023) wajib menjalankan *Closed Testing* dengan minimal **12 penguji aktif selama 14 hari berturut-turut** sebelum bisa rilis ke produksi.
   - Isi formulir **Data Safety** (tidak mengumpulkan data pribadi anak) dan **Families Policy** serta lampirkan URL Kebijakan Privasi.

## 5. Build iOS (Apple App Store)
1. Buka proyek di Xcode (macOS):
   ```bash
   npm run cap:ios
   ```
2. Pilih target **App** → tab **Signing & Capabilities** → pilih **Team** Apple Developer kamu dan pastikan *Bundle Identifier* sama dengan `appId`.
3. Pilih tujuan build **Any iOS Device (arm64)**.
4. Pilih menu **Product → Archive**, lalu klik **Distribute App → App Store Connect**.
5. Di **App Store Connect**:
   - Pilih kategori **Kids** (usia sesuai target, misalnya 6–8 tahun).
   - Cantumkan URL Kebijakan Privasi dan informasi **App Privacy** (Data Not Collected).
   - Sertakan catatan untuk reviewer bahwa **Area Orang Tua** dilindungi *Parental Gate* (soal perkalian).

## 6. Jika Ingin Menambahkan Pembelian Dalam Aplikasi (Versi Lengkap)
Untuk mematuhi aturan Google Play & App Store pada game anak, gunakan **Google Play Billing** / **Apple In-App Purchase** (misalnya dengan `@revenuecat/purchases-capacitor` atau plugin IAP resmi) dan selalu tampilkan tombol pembelian **di balik Kunci Orang Tua (*Parental Gate*)**.
