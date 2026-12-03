import type { OppSeed } from '../types';

// Data beasiswa dalam negeri. Semua tanggal, angka, dan URL diambil dari halaman
// resmi penyelenggara (lihat sourceUrl). Deadline null = belum diumumkan / tidak
// terbaca di sumber resmi, penjelasan ada di deadlineNote.
export const beasiswaDn: OppSeed[] = [
  {
    slug: "kip-kuliah",
    type: "beasiswa",
    title: "KIP Kuliah (Kartu Indonesia Pintar Kuliah)",
    summary:
      "Bantuan biaya pendidikan penuh plus biaya hidup Rp800 ribu–Rp1,4 juta per bulan bagi mahasiswa baru dari keluarga tidak mampu.",
    descriptionMd: `KIP Kuliah adalah bantuan biaya pendidikan dari pemerintah bagi lulusan SMA/sederajat yang punya potensi akademik baik tetapi terkendala ekonomi. Program ini dikelola Kementerian Pendidikan Tinggi, Sains, dan Teknologi.

Pendaftaran dilakukan **sebelum** seleksi masuk perguruan tinggi. Setelah dinyatakan lulus seleksi PT, penerima diverifikasi ulang kelayakannya, lalu dibebaskan dari biaya daftar ulang dan biaya pendidikan selama masa studi.

Kelayakan ekonomi dirujuk ke Data Tunggal Sosial Ekonomi Nasional (DTSEN). Pendaftar bisa mengecek dan memperbarui data desil secara mandiri di laman resmi KIP Kuliah.`,
    organizerName: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemendiktisaintek)",
    organizerUrl: "https://kip-kuliah.kemdiktisaintek.go.id/",
    levels: ["d3", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar Februari–April tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Bebas biaya pendidikan yang dibayarkan ke perguruan tinggi.
- Bantuan biaya hidup Rp800.000–Rp1.400.000 per bulan, disesuaikan dengan biaya hidup wilayah.
- Pendaftaran tidak dikenakan biaya.`,
    requirementsMd: `- Lulusan SMA/SMK/MA atau sederajat dengan potensi akademik baik.
- Berasal dari keluarga dengan keterbatasan ekonomi (desil DTSEN).
- Lulus seleksi masuk perguruan tinggi.
- Melengkapi dokumen kependudukan dan bukti kondisi ekonomi saat pendaftaran.`,
    registrationUrl: "https://kip-kuliah.kemdiktisaintek.go.id/",
    sourceUrl: "https://kip-kuliah.kemdiktisaintek.go.id/panduan",
    contactText: "Helpdesk KIP Kuliah melalui laman resmi kip-kuliah.kemdiktisaintek.go.id",
  },
  {
    slug: "beasiswa-unggulan",
    type: "beasiswa",
    title: "Beasiswa Unggulan Kemendikdasmen",
    summary:
      "Beasiswa biaya pendidikan untuk masyarakat berprestasi dan penyandang disabilitas jenjang D4/S1, S2, dan S3 di perguruan tinggi terakreditasi.",
    descriptionMd: `Beasiswa Unggulan adalah program pemerintah untuk putra-putri terbaik bangsa yang diterima di perguruan tinggi dalam negeri. Pengelolanya Pusat Layanan Pembiayaan Pendidikan (Puslapdik), Kementerian Pendidikan Dasar dan Menengah.

Ada dua kelompok sasaran: **Masyarakat Berprestasi** (prestasi akademik/non-akademik tingkat nasional atau internasional) dan **Penyandang Disabilitas**. Tersedia juga skema khusus untuk pegawai Kemendikdasmen.

Seleksi berjalan berlapis: administrasi, wawancara, lalu penetapan penerima. Jadwal tiap tahun diumumkan di laman resmi Beasiswa Unggulan.`,
    organizerName: "Pusat Layanan Pembiayaan Pendidikan (Puslapdik), Kemendikdasmen",
    organizerUrl: "https://beasiswaunggulan.kemendikdasmen.go.id/",
    levels: ["s1", "s2", "s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-08-24",
    deadlineNote: "Pendaftaran 2026 dibuka 20–24 Agustus 2026; jadwal periode berikutnya diumumkan di laman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Bantuan biaya pendidikan selama masa studi pada jenjang D4/S1, S2, atau S3.
- Berlaku untuk perguruan tinggi dalam negeri terakreditasi minimal B/Baik.`,
    requirementsMd: `- Rekomendasi institusi dan belum pernah menempuh pendidikan pada jenjang yang sama.
- Diterima di perguruan tinggi terakreditasi minimal B.
- Bukan dosen, guru, tenaga kependidikan, atau pelaku (untuk jalur masyarakat berprestasi).
- Sertifikat prestasi nasional/internasional dan sertifikat UKBI (untuk jalur mapres).
- IPK minimal 2,75 (S1 on-going), 3,00 (S2), dengan batas usia sesuai jenjang.`,
    registrationUrl: "https://beasiswaunggulan.kemendikdasmen.go.id/",
    sourceUrl: "https://beasiswaunggulan.kemendikdasmen.go.id/faq/",
  },
  {
    slug: "beasiswa-pendidikan-indonesia-doktor",
    type: "beasiswa",
    title: "BPI Program Doktor Penyelesaian Studi",
    summary:
      "Bantuan pembiayaan lumsum bagi dosen yang sedang menuntaskan studi doktor di perguruan tinggi dalam atau luar negeri.",
    descriptionMd: `Beasiswa Program Doktor Penyelesaian Studi dikelola Kementerian Pendidikan Tinggi, Sains, dan Teknologi untuk dosen yang sudah mendekati akhir masa studi doktor tetapi terkendala biaya.

Ada dua skema. **Skema 1** untuk pendaftar yang sudah punya jadwal sidang promosi doktor atau surat rekomendasi promotor. **Skema 2** khusus perguruan tinggi dalam negeri, untuk yang sudah lulus seminar proposal disertasi dan diusulkan oleh institusinya.

Seleksi mempertimbangkan topik riset unggulan serta kontribusi pada iptek.`,
    organizerName: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemendiktisaintek)",
    organizerUrl: "https://beasiswa.kemdiktisaintek.go.id/",
    levels: ["s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri", "riset"],
    deadline: "2026-11-11",
    deadlineNote: "Periode pendaftaran 2026 dibuka 4–11 November 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Bantuan pembiayaan lumsum untuk penyelesaian studi doktor.
- Berlaku untuk perguruan tinggi dalam negeri maupun luar negeri (Skema 1).`,
    requirementsMd: `- WNI dengan NIDN atau NUPTK dan terdaftar di PDDikti.
- Mahasiswa doktor aktif semester Gasal 2026/2027, belum menjalani sidang tertutup/terbuka.
- Program studi terakreditasi minimal Baik Sekali/B (PDDikti).
- Melampirkan jadwal sidang promosi atau surat rekomendasi promotor (Skema 1), atau berita acara seminar proposal dan usulan institusi (Skema 2).`,
    registrationUrl: "https://beasiswa.kemdiktisaintek.go.id/pendaftaran/login",
    sourceUrl: "https://beasiswa.kemdiktisaintek.go.id/informasi/",
  },
  {
    slug: "bpddi-beasiswa-program-doktor-dosen",
    type: "beasiswa",
    title: "Beasiswa Program Doktor untuk Dosen Indonesia (BPDDI)",
    summary:
      "Beasiswa studi doktor di perguruan tinggi dalam negeri bagi dosen, dengan pendaftaran daring lewat portal beasiswa Kemdiktisaintek.",
    descriptionMd: `BPDDI adalah beasiswa pemerintah bagi dosen Indonesia untuk menempuh studi doktor di perguruan tinggi dalam negeri. Program ini berada di bawah portal beasiswa Kementerian Pendidikan Tinggi, Sains, dan Teknologi.

Pendaftaran dilakukan daring melalui sistem yang sama dengan program beasiswa Kemdiktisaintek lainnya. Periode pendaftaran 2026 berlangsung 19 Juni–9 Juli 2026.

Informasi skema, dokumen, dan daftar program studi tujuan diumumkan di laman resmi beasiswa Kemdiktisaintek.`,
    organizerName: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemendiktisaintek)",
    organizerUrl: "https://beasiswa.kemdiktisaintek.go.id/",
    levels: ["s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-07-09",
    deadlineNote: "Periode pendaftaran 2026: 19 Juni–9 Juli 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pembiayaan studi doktor di perguruan tinggi dalam negeri.
- Pendaftaran melalui portal resmi tanpa biaya.`,
    requirementsMd: `- Dosen Indonesia yang akan atau sedang menempuh studi doktor dalam negeri.
- Memenuhi ketentuan dokumen dan akreditasi program studi yang ditetapkan panitia.
- Detail persyaratan mengikuti buku panduan program di laman resmi.`,
    registrationUrl: "https://beasiswa.kemdiktisaintek.go.id/pendaftaran/login",
    sourceUrl: "https://beasiswa.kemdiktisaintek.go.id/",
  },
  {
    slug: "bpi-gtk-guru-calon-guru",
    type: "beasiswa",
    title: "BPI GTK untuk Guru dan Calon Guru",
    summary:
      "Beasiswa pemenuhan kualifikasi D4/S1 bagi guru yang sudah mengajar dan calon guru di LPTK terakreditasi minimal B.",
    descriptionMd: `BPI GTK membiayai guru yang belum memenuhi kualifikasi D4/S1 dan mahasiswa baru yang berminat menjadi guru. Program ini dikelola Kemendikdasmen dengan dana abadi pendidikan yang dikelola LPDP.

Untuk jalur guru, masa pemberian beasiswa 2 tahun (4 semester) melalui rekognisi pembelajaran lampau (RPL), sehingga kuliah bisa berjalan hybrid sambil tetap mengajar. Untuk jalur calon guru, sasaran adalah mahasiswa baru 2026 di program studi pendidikan tertentu.

Pendaftaran 2026 semula 7–15 Agustus, lalu diperpanjang sampai 17 Agustus 2026 bagi pendaftar terdampak bencana.`,
    organizerName: "Kementerian Pendidikan Dasar dan Menengah (Kemendikdasmen)",
    organizerUrl: "https://beasiswa.kemendikdasmen.go.id/",
    levels: ["guru", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-08-17",
    deadlineNote: "Pendaftaran 2026 dibuka 7–15 Agustus dan diperpanjang hingga 17 Agustus 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pembiayaan kuliah D4/S1 selama 4 semester bagi guru jalur RPL.
- Pembiayaan studi bagi calon guru di LPTK mitra.
- Perkuliahan hybrid sehingga guru tetap bisa mengajar.`,
    requirementsMd: `- Guru yang terdata di Dapodik minimal 3 tahun dan belum berkualifikasi D4/S1.
- Lolos asesmen RPL dari LPTK dengan program studi terakreditasi minimal B.
- Berkomitmen mengikuti PPG setelah lulus.
- Calon guru: mahasiswa baru 2026 di prodi pendidikan yang ditetapkan.`,
    registrationUrl: "https://beasiswa.kemendikdasmen.go.id/",
    sourceUrl: "https://puslapdik.kemendikdasmen.go.id/bpi-gtk-beasiswa-untuk-tingkatkan-kompetensi-guru-dan-calon-guru/",
  },
  {
    slug: "lpdp-dalam-negeri",
    type: "beasiswa",
    title: "Beasiswa LPDP Dalam Negeri",
    summary:
      "Beasiswa magister dan doktor di perguruan tinggi dalam negeri dengan pembiayaan penuh dari LPDP Kementerian Keuangan.",
    descriptionMd: `LPDP membiayai studi magister dan doktor putra-putri terbaik Indonesia di perguruan tinggi dalam negeri. Pendaftaran dibuka dua tahap per tahun melalui portal terintegrasi LPDP.

Seleksi terdiri dari administrasi, bakat skolastik, dan substansi. Tahap 2 2026 dibuka 30 Juni–31 Juli 2026, dengan pengumuman hasil seleksi substansi 30 November 2026 dan perkuliahan paling cepat Januari 2027.

Tersedia beberapa skema, antara lain reguler, afirmasi, targeted, serta program STEM industri strategis dan SHARE.`,
    organizerName: "Lembaga Pengelola Dana Pendidikan (LPDP), Kementerian Keuangan RI",
    organizerUrl: "https://lpdp.kemenkeu.go.id/",
    levels: ["s2", "s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-07-31",
    deadlineNote: "Tahap 2 2026: 30 Juni–31 Juli 2026. Tahap 1 biasanya dibuka sekitar Januari",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Biaya pendidikan (tuition) selama masa studi.
- Biaya hidup bulanan, tunjangan buku, dan asuransi kesehatan.
- Dukungan biaya seminar internasional dan publikasi ilmiah sesuai ketentuan.
- Jejak alumni dan jaringan penerima beasiswa LPDP.`,
    requirementsMd: `- WNI dengan dokumen kependudukan lengkap.
- Sudah diterima (LoA) atau akan mendaftar di perguruan tinggi dalam negeri yang diakui.
- Memenuhi skor kemampuan bahasa dan ketentuan usia sesuai skema.
- Mengikuti seleksi administrasi, bakat skolastik, dan substansi.`,
    registrationUrl: "https://beasiswalpdp-terintegrasi.kemenkeu.go.id",
    sourceUrl: "https://lpdp.kemenkeu.go.id/beasiswa/kebijakan-umum/",
  },
  {
    slug: "djarum-beasiswa-plus",
    type: "beasiswa",
    title: "Djarum Beasiswa Plus",
    summary:
      "Beasiswa satu tahun plus pelatihan soft skill bagi mahasiswa semester IV S1/D4 di perguruan tinggi mitra Djarum Foundation.",
    descriptionMd: `Djarum Beasiswa Plus menyasar mahasiswa semester IV dari semua disiplin ilmu di perguruan tinggi mitra. Selain dana pendidikan, penerima mengikuti rangkaian pelatihan karakter dan kepemimpinan yang menjadi ciri program ini.

Seleksi terdiri dari administrasi, tes tulis daring, dan wawancara. Pendaftaran 2026 dibuka 8 April–10 Juni 2026 melalui situs resmi.

Penerima diharapkan aktif berorganisasi dan tidak sedang menerima beasiswa lain selama periode beasiswa.`,
    organizerName: "Djarum Foundation",
    organizerUrl: "https://djarumbeasiswaplus.org/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-06-10",
    deadlineNote: "Pendaftaran 2026 dibuka 8 April–10 Juni 2026; periode berikutnya diumumkan di laman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Dana beasiswa selama satu tahun masa program.
- Pelatihan soft skill dan kepemimpinan khas Djarum Beasiswa Plus.
- Jaringan alumni penerima beasiswa di seluruh Indonesia.`,
    requirementsMd: `- Mahasiswa aktif S1/D4 semester IV, semua disiplin ilmu.
- IPK minimal 3,00 pada semester III dan dipertahankan sampai semester IV.
- Aktif berorganisasi di dalam atau luar kampus.
- Tidak sedang menerima beasiswa dari pihak lain.
- Kuliah di perguruan tinggi mitra program.`,
    registrationUrl: "https://djarumbeasiswaplus.org/",
    sourceUrl: "https://djarumbeasiswaplus.org/our-program/regulation-djarum-beasiswa-plus",
  },
  {
    slug: "teladan-tanoto-foundation",
    type: "beasiswa",
    title: "Beasiswa TELADAN Tanoto Foundation",
    summary:
      "Beasiswa penuh plus tunjangan hidup dan pembinaan kepemimpinan 3,5 tahun bagi mahasiswa semester satu di 10 kampus mitra.",
    descriptionMd: `TELADAN (Transformative Education for the Development of Future Leaders) adalah program beasiswa kepemimpinan Tanoto Foundation untuk mahasiswa semester pertama di sepuluh perguruan tinggi mitra: UI, ITB, UGM, UB, Undip, IPB, Unri, USU, Unhas, dan Unmul.

Selain kuliah gratis dan uang saku bulanan, penerima mendapat pembinaan terstruktur dari semester dua sampai delapan, dukungan mengikuti kompetisi dan konferensi, program belajar singkat di dalam dan luar negeri, serta akses magang di jaringan mitra industri.

Sejak 2026, penerima KIP-K di kampus mitra juga bisa mendaftar. Pendaftaran TELADAN 2027 dibuka 1 Juli–7 September 2026.`,
    organizerName: "Tanoto Foundation",
    organizerUrl: "https://www.tanotofoundation.org/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-09-07",
    deadlineNote: "Pendaftaran TELADAN 2027: 1 Juli–7 September 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Biaya kuliah penuh dan tunjangan hidup bulanan.
- Pembinaan kepemimpinan dan soft skill selama 3,5 tahun.
- Dukungan mengikuti lomba, konferensi, dan sertifikasi.
- Peluang program jangka pendek di dalam/luar negeri dan magang di jaringan mitra.
- Dana riset dan komunitas Tanoto Scholars Association.`,
    requirementsMd: `- Mahasiswa semester pertama di salah satu dari 10 perguruan tinggi mitra.
- Punya prestasi di berbagai bidang dan pengalaman organisasi.
- Menunjukkan potensi kepemimpinan.
- Terbuka juga bagi penerima KIP-K di kampus mitra.`,
    registrationUrl: "https://www.tanotofoundation.org/id/teladan-2026/",
    sourceUrl: "https://www.tanotofoundation.org/wp-content/uploads/2026/06/TELADAN-FAQ.pdf",
  },
  {
    slug: "beasiswa-politeknik-astra",
    type: "beasiswa",
    title: "Beasiswa Politeknik Astra (ASTRAtech)",
    summary:
      "Kuliah gratis D3/D4 di Politeknik Astra plus uang saku, bahan praktik, dan asrama selama satu tahun pertama.",
    descriptionMd: `Politeknik Astra membuka jalur beasiswa penuh untuk lulusan SMA/SMK/MA yang ingin kuliah D3 atau D4. Penerima bebas biaya pendidikan, dapat uang saku bulanan, bahan dan peralatan praktik, modul, seragam, serta jas almamater.

Ada juga skema Beasiswa Satu Indonesia (potongan 50% sumbangan pendidikan) dan jalur KIP-K. Semua pendaftar wajib mengikuti tes berbasis kompetensi, motivasi, dan wawancara.

Pendaftaran tahun akademik 2027/2028 dibagi dua batch. Batch 2 dibuka 1–31 Desember 2026.`,
    organizerName: "Politeknik Astra (Yayasan Astra Bina Ilmu)",
    organizerUrl: "https://pmb.polytechnic.astra.ac.id/",
    levels: ["d3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "offline",
    city: "Bekasi",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-12-31",
    deadlineNote: "Batch 2 tahun akademik 2027/2028 dibuka 1–31 Desember 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Beasiswa penuh untuk jenjang D3 dan D4.
- Uang saku setiap bulan.
- Bahan dan peralatan praktik, modul pembelajaran, jas almamater, seragam praktik dan teori.
- Asrama (dormitory) selama satu tahun pertama.`,
    requirementsMd: `- Lulusan SMA/SMK/MA/sederajat semua jurusan, atau siswa kelas XII yang akan lulus 2027.
- Nilai rapor minimal 80.
- Sehat jasmani dan rohani serta tidak buta warna.
- Wajib tinggal di asrama selama satu tahun.
- Mengikuti tes CBT (potensi akademik dan psikotes), motivation letter/CV, wawancara, dan tes kesehatan.`,
    registrationUrl: "https://pmb.polytechnic.astra.ac.id/",
    sourceUrl: "https://pmb.polytechnic.astra.ac.id/Page_Jadwal_Seleksi.aspx",
  },
  {
    slug: "pertamina-sobat-bumi",
    type: "beasiswa",
    title: "Beasiswa Pertamina Sobat Bumi",
    summary:
      "Beasiswa biaya pendidikan dan biaya hidup bagi mahasiswa S1/D4 yang aktif di kegiatan lingkungan dan sosial di kampus mitra.",
    descriptionMd: `Sobat Bumi adalah beasiswa Pertamina melalui Pertamina Foundation untuk mahasiswa S1 dan vokasi (D3/D4) di perguruan tinggi mitra. Selain dukungan dana, penerima menjalankan program lingkungan: Aksi Sobat Bumi, Desa Energi Berdikari, dan Sekolah Energi Berdikari.

Seleksi berjalan sepenuhnya daring dengan metode perankingan: administrasi, wawancara, dan focus group discussion. Pendaftaran 2026 ditutup 31 Mei 2026.

Pendaftar wajib membuat motivation letter dan karya tulis bertema aksi nyata untuk bumi lestari.`,
    organizerName: "Pertamina Foundation (PT Pertamina Persero)",
    organizerUrl: "https://pertaminafoundation.org/",
    levels: ["d3", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar April–Mei tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Bantuan biaya pendidikan.
- Bantuan biaya hidup bulanan.
- Jaringan mahasiswa dan alumni penerima beasiswa Sobat Bumi.
- Keterlibatan dalam program lingkungan dan pemberdayaan masyarakat.`,
    requirementsMd: `- WNI, mahasiswa aktif S1/D4 minimal semester II dan maksimal semester VI.
- IPS/IPK minimal 3,00 skala 4,00.
- Aktif berorganisasi atau kegiatan sosial, lingkungan, dan energi.
- Tidak sedang menerima beasiswa lain.
- Melampirkan motivation letter dan karya tulis sesuai tema.
- Kuliah di perguruan tinggi negeri mitra Pertamina Foundation.`,
    registrationUrl: "https://pfseries.pertaminafoundation.org",
    sourceUrl: "https://pertaminafoundation.org/news/dukung-asta-cita-pendidikan-pertamina-buka-beasiswa-sobat-bumi",
  },
  {
    slug: "astra-1st",
    type: "beasiswa",
    title: "Astra1st",
    summary:
      "Program beasiswa dan pengembangan lima bulan bagi mahasiswa S1 semester 4 atau 6, dengan proyek nyata di perusahaan Grup Astra.",
    descriptionMd: `Astra1st menggabungkan dana beasiswa dengan pengalaman kerja proyek. Selama lima bulan, penerima dibekali pengembangan individu dan kelompok, mempelajari bisnis Grup Astra, dan menjalankan real project improvement di perusahaan Grup Astra.

Penerima juga berperan sebagai Astra Ambassador di kampus dan luar kampus. Seleksi menekankan prestasi non-akademik, pengalaman organisasi, dan kesiapan menjalani seluruh rangkaian program.

Program dibuka untuk mahasiswa aktif semester 4 dan 6 di seluruh Indonesia.`,
    organizerName: "PT Astra International Tbk",
    organizerUrl: "https://www.astra.co.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri", "kewirausahaan"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar April–Juni tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Scholarship dan project fund selama program.
- Project dan business exposure di perusahaan Grup Astra.
- Training and development bersama mentor Astra Group dan coach Astra Career.
- Peran sebagai Astra Ambassador.`,
    requirementsMd: `- Mahasiswa S1 semester 4 atau 6.
- IPK minimal 3,00.
- Punya prestasi non-akademik.
- Punya pengalaman organisasi, kepanitiaan, atau magang.
- Tidak sedang menerima beasiswa atau program pengembangan diri lain.
- Siap menjalani seluruh rangkaian program dan menjadi Astra Ambassador.`,
    registrationUrl: "https://www.astra.co.id/blogs-and-articles/beasiswa-astra",
    sourceUrl: "https://www.astra.co.id/blogs-and-articles/beasiswa-astra",
  },
  {
    slug: "beasiswa-cendekia-baznas",
    type: "beasiswa",
    title: "Beasiswa Cendekia BAZNAS",
    summary:
      "Bantuan biaya kuliah dan pembinaan bagi mahasiswa D4/S1 dari keluarga prasejahtera di 246 perguruan tinggi mitra BAZNAS.",
    descriptionMd: `Beasiswa Cendekia BAZNAS dikelola BAZNAS RI bersama Kemendiktisaintek. Program ini menyasar mahasiswa aktif D4/S1 di 246 perguruan tinggi mitra yang tersebar di 35 provinsi, mencakup kampus di bawah Kemendiktisaintek dan Kementerian Agama termasuk Ma'had Aly.

Alur seleksinya bertahap: pendaftaran daring, seleksi administrasi oleh kampus, wawancara tim seleksi kampus, masa sanggah, lalu pengumuman akhir. Pendaftaran 2026 berlangsung 9–27 September 2026.

Selain dukungan dana, penerima masuk komunitas awardee dan mengikuti program pengembangan kapasitas.`,
    organizerName: "Badan Amil Zakat Nasional (BAZNAS) RI",
    organizerUrl: "https://beasiswa.baznas.go.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-09-27",
    deadlineNote: "Pendaftaran 2026 dibuka 9–27 September 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Bantuan biaya pendidikan bagi mahasiswa D4/S1.
- Pembinaan kapasitas dan komunitas awardee BAZNAS.
- Akses kegiatan pengembangan diri dan jejaring alumni.`,
    requirementsMd: `- Mahasiswa aktif D4/S1 di perguruan tinggi mitra BAZNAS.
- Berasal dari keluarga prasejahtera.
- Memiliki prestasi akademik atau non-akademik.
- Mendaftar daring melalui beasiswa.baznas.go.id dan mengikuti seluruh tahapan seleksi.`,
    registrationUrl: "https://beasiswa.baznas.go.id/",
    sourceUrl: "https://baznas.go.id/news-show/BAZNAS_RI_Bersama_Kemendiktisaintek_Resmi_Buka_Beasiswa_Cendekia_2026_di_246_Perguruan_Tinggi/4303",
  },
  {
    slug: "beasiswa-riset-baznas",
    type: "beasiswa",
    title: "Beasiswa Riset BAZNAS",
    summary:
      "Dana riset Rp4–10 juta untuk mahasiswa D4/S1, S2, dan S3, plus pembiayaan publikasi ilmiah dan pembinaan penulisan.",
    descriptionMd: `Beasiswa Riset BAZNAS mendukung penelitian mahasiswa dan publikasi ilmiah. Ada tiga kategori: mahasiswa (D4/S1, S2, S3), lembaga/kelompok riset, dan bantuan biaya publikasi (APC).

Nominal dana riset mahasiswa: Rp4.000.000 untuk D4/S1, Rp7.000.000 untuk S2, dan Rp10.000.000 untuk S3. Untuk lembaga/kelompok riset maksimal Rp30.000.000 per tim.

Penerima mendapat mentoring penulisan bersama tim ahli BAZNAS, workshop penulisan ilmiah, kesempatan memaparkan hasil riset, dan peluang terbit sebagai book chapter. Pendaftaran 2026 dibuka 3–11 November 2026.`,
    organizerName: "Badan Amil Zakat Nasional (BAZNAS) RI",
    organizerUrl: "https://baznas.go.id/",
    levels: ["s1", "s2", "s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri", "riset"],
    deadline: "2026-11-11",
    deadlineNote: "Pendaftaran 2026 dibuka 3–11 November 2026 pukul 23.59 WIB",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Dana riset Rp4.000.000 (D4/S1), Rp7.000.000 (S2), Rp10.000.000 (S3).
- Pembiayaan lembaga/kelompok riset maksimal Rp30.000.000 per tim.
- Bantuan biaya publikasi (APC) hingga Rp12.500.000 untuk jurnal internasional bereputasi.
- Mentoring penulisan dan workshop ilmiah bersama tim ahli BAZNAS.`,
    requirementsMd: `- Mahasiswa aktif D4/S1, S2, atau S3 dengan penelitian yang relevan.
- Mengunduh panduan dan format berkas di tautan resmi BAZNAS.
- Mengunggah dokumen sesuai kategori melalui formulir yang ditentukan.
- Lembaga/kelompok riset dan penulis artikel juga dapat mendaftar pada kategori terpisah.`,
    registrationUrl: "https://bazn.as/RisetTugasAkhir26",
    sourceUrl: "https://baznas.go.id/pendistribusian-show/telah-dibuka-beasiswa-riset-baznas-tahun-2026/7472",
  },
  {
    slug: "bright-scholarship-ybm-brilian",
    type: "beasiswa",
    title: "Bright Scholarship YBM BRILiaN",
    summary:
      "Beasiswa fully funded untuk mahasiswa baru S1/D4 di PTN mitra BRI: UKT penuh, uang saku, asrama, dan pembinaan karakter.",
    descriptionMd: `Bright Scholarship dikelola Yayasan Baitul Maal BRILiaN (YBM BRILiaN), lembaga zakat BRI. Sasaran utamanya mahasiswa semester satu jenjang S1/D4 di perguruan tinggi negeri mitra.

Manfaatnya menyeluruh: pelunasan UKT, tunjangan hidup bulanan, asrama sebagai pusat pembinaan karakter, program peningkatan kapasitas, proyek pemberdayaan masyarakat, hingga dukungan untuk pertukaran pelajar dan kompetisi internasional.

Pendaftaran 2026 dibuka secara daring dan ditutup 31 Juli 2026.`,
    organizerName: "Yayasan Baitul Maal BRILiaN (YBM BRILiaN)",
    organizerUrl: "https://ybmbrilian.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-07-31",
    deadlineNote: "Pendaftaran 2026 ditutup 31 Juli 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pelunasan Uang Kuliah Tunggal (UKT).
- Tunjangan hidup bulanan.
- Asrama dengan pembinaan karakter terpadu.
- Program peningkatan kapasitas dan proyek pemberdayaan masyarakat.
- Dukungan pertukaran pelajar dan kompetisi internasional.`,
    requirementsMd: `- WNI, mahasiswa aktif S1/D4 semester 1 di PTN mitra.
- Punya dorongan berprestasi dan pengalaman berorganisasi.
- Mampu membaca Al-Qur'an.
- Berasal dari keluarga dengan keterbatasan finansial.
- Bersedia mengikuti seluruh rangkaian pembinaan di asrama.
- Melampirkan personal statement, CV, transkrip nilai SMA, dan bukti pendukung.`,
    registrationUrl: "https://ybmbrilian.id/",
    sourceUrl: "https://ybmbrilian.id/ybm-brilian-resmi-buka-pendaftaran-bright-scholarship-2026-untuk-mahasiswa-s1-d4-kuliah-fully-funded-plus-pembinaan",
  },
  {
    slug: "beasiswa-bakti-bca",
    type: "beasiswa",
    title: "Beasiswa Bakti BCA",
    summary:
      "Uang saku Rp500 ribu per bulan plus subsidi UKT minimal Rp2 juta per semester untuk mahasiswa semester 3 di PTN dan PTS mitra.",
    descriptionMd: `Beasiswa Bakti BCA adalah program CSR pendidikan BCA untuk mahasiswa berprestasi dari keluarga kurang mampu. Pendaftaran dilakukan daring melalui halaman resmi bca.id/beasiswabaktibca.

Manfaat diberikan selama satu tahun, mencakup uang saku bulanan dan subsidi UKT, ditambah program pengembangan diri. Penerima diharapkan fokus pada program dan tidak menerima beasiswa lain selama periode berjalan.

Batas akhir pendaftaran 2026 adalah 30 September 2026 pukul 23.59 WIB. Pendaftaran tidak dipungut biaya.`,
    organizerName: "PT Bank Central Asia Tbk (Bakti BCA)",
    organizerUrl: "https://www.bca.co.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-09-30",
    deadlineNote: "Batas akhir pendaftaran daring 2026: 30 September 2026 pukul 23.59 WIB",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Uang saku Rp500.000 per bulan.
- Subsidi UKT minimal Rp2.000.000 per semester.
- Program pengembangan diri selama satu tahun.`,
    requirementsMd: `- Mahasiswa semester 3 yang akan menerima manfaat pada semester 4–5.
- Berusia maksimal 21 tahun per 31 Desember 2026.
- Berasal dari keluarga kurang mampu dan berprestasi.
- Tidak sedang menerima beasiswa lain selama program berjalan.
- Mendaftar daring melalui bca.id/beasiswabaktibca.`,
    registrationUrl: "https://bca.id/beasiswabaktibca",
    sourceUrl: "https://pustaka.bca.co.id/tentang-bca/CSR/bakti-bca/beasiswa-bakti-bca/20260730-faq-beasiswa-bakti-bca.pdf",
  },
  {
    slug: "beasiswa-ppbp-ppti-bca",
    type: "beasiswa",
    title: "Beasiswa PPBP dan PPTI BCA",
    summary:
      "Pendidikan 2,5 tahun gratis di BCA Learning Institute untuk lulusan SMA/SMK yang ingin berkarier di perbankan atau teknologi informasi.",
    descriptionMd: `BCA membuka dua program pendidikan berbasis ikatan: PPBP (Pendidikan Bisnis dan Perbankan) dan PPTI (Pendidikan Teknik Informatika). Keduanya berlangsung 2,5 tahun di BCA Learning Institute, Sentul, Bogor.

Program ini terbuka bagi siswa kelas XI, XII, serta lulusan SMA/SMK yang akan melanjutkan pendidikan pada 2027. Khusus PPTI, pendaftar dari SMK wajib berasal dari jurusan yang berkaitan dengan Teknik Informatika.

Pendaftaran tahun ajaran 2027 dibuka 13 April–20 Oktober 2026.`,
    organizerName: "PT Bank Central Asia Tbk (BCA Learning Institute)",
    organizerUrl: "https://www.bca.co.id/",
    levels: ["sma", "smk"],
    scope: "nasional",
    country: "Indonesia",
    mode: "offline",
    city: "Bogor",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-10-20",
    deadlineNote: "Pendaftaran tahun ajaran 2027: 13 April–20 Oktober 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pendidikan 2,5 tahun di BCA Learning Institute tanpa biaya.
- Pembekalan keterampilan bisnis, perbankan, atau teknologi informasi.
- Jalur karier di BCA setelah menyelesaikan pendidikan.`,
    requirementsMd: `- Siswa kelas XI/XII atau lulusan SMA/SMK/sederajat.
- Akan melanjutkan pendidikan pada tahun 2027.
- Untuk PPTI, lulusan SMK harus dari jurusan terkait Teknik Informatika.
- Mengikuti seluruh tahapan seleksi BCA.`,
    registrationUrl: "https://www.bca.co.id/id/tentang-bca/media-riset/pressroom/siaran-pers/2026/06/09/08/56/beasiswa-ppbp-dan-ppti-bca-tahun-ajaran-2027-telah-dibuka-hingga-oktober",
    sourceUrl: "https://www.bca.co.id/id/tentang-bca/media-riset/pressroom/siaran-pers/2026/06/09/08/56/beasiswa-ppbp-dan-ppti-bca-tahun-ajaran-2027-telah-dibuka-hingga-oktober",
  },
  {
    slug: "bsi-scholarship",
    type: "beasiswa",
    title: "BSI Scholarship",
    summary:
      "Beasiswa berbasis zakat korporasi untuk pelajar SMA dan mahasiswa kampus mitra dari keluarga duafa, plus pembinaan karier.",
    descriptionMd: `BSI Scholarship dikelola PT Bank Syariah Indonesia bersama BSI Maslahat dengan dana zakat perusahaan. Ada tujuh kategori program, dari pelajar, unggulan, inspirasi, talenta, prestasi, afirmasi, hingga Talenta KIP-K BSI.

Kategori pelajar menyasar siswa SMA/sederajat berprestasi dari keluarga kurang mampu. Kategori mahasiswa ditujukan bagi mahasiswa aktif kampus mitra BSI yang berprestasi akademik atau non-akademik dan berasal dari keluarga duafa.

Selain bantuan biaya pendidikan dan uang saku, awardee mengikuti leadership workshop, literasi ekonomi syariah, pelatihan sosial, dan persiapan karier. Tersedia pula akses rekrutmen pegawai BSI.`,
    organizerName: "PT Bank Syariah Indonesia Tbk (BSI) bersama BSI Maslahat",
    organizerUrl: "https://www.bankbsi.co.id/",
    levels: ["sma", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar Mei–Juni tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Bantuan biaya pendidikan dan uang saku.
- Pembinaan kapasitas: leadership, karakter, literasi ekonomi syariah.
- Pelatihan sosial kemasyarakatan dan persiapan karier.
- Peluang rekrutmen pegawai BSI sesuai kompetensi.`,
    requirementsMd: `- Pelajar SMA/sederajat berprestasi dari keluarga kurang mampu, atau
- Mahasiswa aktif di kampus mitra BSI dengan prestasi akademik/non-akademik.
- Berasal dari keluarga duafa.
- Mengikuti seleksi sesuai kategori program yang dipilih.`,
    registrationUrl: "https://linktr.ee/BSI_Scholarship",
    sourceUrl: "https://www.bankbsi.co.id/news-update/berita/bsi-buka-kembali-scholarship-untuk-5250-mahasiswa-dan-pelajar",
  },
  {
    slug: "beasiswa-talenta-digital-ubsi",
    type: "beasiswa",
    title: "Beasiswa Talenta Digital Universitas BSI",
    summary:
      "Potongan biaya kuliah hingga 100% untuk lulusan SMA/sederajat berusia maksimal 25 tahun yang punya talenta digital terpublikasi.",
    descriptionMd: `Beasiswa Talenta Digital dari Universitas BSI menyasar calon mahasiswa yang punya keterampilan digital dan sudah membuktikannya di publik: content creator, copywriter, digital marketer, influencer, YouTuber, vlogger, startup founder, animator, atau desainer grafis.

Besaran potongan biaya kuliah mencapai 100% dan disesuaikan dengan gelombang pendaftaran serta penilaian atas kebermanfaatan talenta pendaftar.

Pendaftaran dibagi enam batch. Batch 1 berlangsung 15 Oktober 2026–26 Januari 2027, batch berikutnya bergulir sampai Agustus 2027.`,
    organizerName: "Universitas BSI",
    organizerUrl: "https://bsi.today/",
    levels: ["sma", "smk"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2027-01-26",
    deadlineNote: "Batch 1 dibuka 15 Oktober 2026–26 Januari 2027; tersedia lima batch berikutnya",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Potongan biaya kuliah hingga 100%, sesuai gelombang pendaftaran.
- Pengakuan atas portofolio talenta digital pendaftar.`,
    requirementsMd: `- Lulusan SMA/sederajat, usia maksimal 25 tahun.
- Punya bakat atau keterampilan di bidang digital.
- Memiliki bukti publikasi talenta melalui media sosial atau media berita.
- Mendaftar lewat aplikasi PMB atau pmbubsi.id, lalu registrasi di bsi.today/beasiswa.
- Mengikuti wawancara online.`,
    registrationUrl: "https://bsi.today/beasiswa/talenta-digital",
    sourceUrl: "https://bsi.today/beasiswa/talenta-digital",
  },
  {
    slug: "kjmu-kartu-jakarta-mahasiswa-unggul",
    type: "beasiswa",
    title: "Kartu Jakarta Mahasiswa Unggul (KJMU)",
    summary:
      "Bantuan biaya pendidikan dari Pemprov DKI bagi mahasiswa D3/S1 asal Jakarta dari keluarga tidak mampu hingga lulus tepat waktu.",
    descriptionMd: `KJMU adalah program Pemerintah Provinsi DKI Jakarta untuk memastikan keterbatasan ekonomi tidak menghalangi warga Jakarta menempuh pendidikan tinggi di PTN atau PTS.

Bantuan diberikan kepada calon mahasiswa dan mahasiswa yang memenuhi kriteria, untuk program diploma atau sarjana sampai selesai dan tepat waktu. Pendataan dilakukan daring melalui portal KJMU.

Pendataan Tahap II 2026 dibuka mulai 30 September 2026. Seluruh proses pendataan tidak dipungut biaya. Ketentuan teknis mengacu pada Pergub DKI No. 20 Tahun 2026.`,
    organizerName: "Pemerintah Provinsi DKI Jakarta (Dinas Pendidikan)",
    organizerUrl: "https://p4op.jakarta.go.id/kjmu/beranda",
    levels: ["d3", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    city: "Jakarta",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Pendataan Tahap II 2026 dibuka 30 September 2026; jadwal tahap berikutnya diumumkan di portal — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Bantuan biaya peningkatan mutu pendidikan bagi mahasiswa D3/S1.
- Berlaku sampai studi selesai dan tepat waktu.
- Tidak dipungut biaya dalam seluruh proses pendataan.`,
    requirementsMd: `- Warga DKI Jakarta dengan NIK dan domisili sesuai ketentuan.
- Berasal dari keluarga tidak mampu secara ekonomi.
- Punya potensi akademik baik dan diterima di PTN/PTS.
- Mematuhi larangan program, antara lain cuti akademik dan memperpanjang masa studi tanpa alasan.`,
    registrationUrl: "https://p4op.jakarta.go.id/kjmu/beranda",
    sourceUrl: "https://p4op.jakarta.go.id/kjmu/beranda",
  },
  {
    slug: "beasiswa-jakarta-unggul-s2",
    type: "beasiswa",
    title: "Beasiswa Jakarta Unggul S2 Dalam Negeri",
    summary:
      "Beasiswa magister dalam negeri untuk warga Jakarta berprestasi, dengan dukungan biaya pendidikan penuh dan ikatan pengabdian.",
    descriptionMd: `Beasiswa Jakarta Unggul S2 Dalam Negeri disiapkan Pemprov DKI untuk menghasilkan SDM pascasarjana yang mendukung transformasi Jakarta sebagai kota global. Program studi yang boleh dipilih dibatasi pada bidang prioritas sesuai kebutuhan pembangunan Jakarta.

Dukungan mencakup biaya pendidikan secara komprehensif, dengan kewajiban pengabdian dan kontribusi bagi pembangunan Jakarta sekurang-kurangnya dua kali masa studi.

Timeline 2026: pendaftaran mandiri 23–30 November 2026, verifikasi administrasi oleh perguruan tinggi sampai 1 Desember, asesmen akademik 2–4 Desember, wawancara 7–8 Desember, dan penyaluran dana 14 Desember 2026.`,
    organizerName: "Pemerintah Provinsi DKI Jakarta",
    organizerUrl: "https://p4op.jakarta.go.id/kjmu/beasiswa",
    levels: ["s2"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    city: "Jakarta",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-11-30",
    deadlineNote: "Pendaftaran mandiri tahun 2026: 23–30 November 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Dukungan biaya pendidikan komprehensif untuk program magister dalam negeri.
- Ikatan pengabdian dan kontribusi bagi pembangunan Jakarta minimal dua kali masa studi.`,
    requirementsMd: `- Memiliki NIK dan berdomisili di Provinsi DKI Jakarta.
- Lulusan D4/S1 dengan IPK minimal 3,00 skala 4,00.
- Sudah diterima atau sedang menempuh S2 paling tinggi semester 2.
- Belum pernah menyelesaikan pendidikan magister.
- Memilih program studi yang ditetapkan sesuai kebutuhan pembangunan Jakarta.`,
    registrationUrl: "https://p4op.jakarta.go.id/kjmu/beasiswa",
    sourceUrl: "https://p4op.jakarta.go.id/kjmu/beasiswa",
  },
  {
    slug: "beasiswa-sdm-sawit",
    type: "beasiswa",
    title: "Beasiswa SDM Perkebunan Kelapa Sawit (BPDP)",
    summary:
      "Beasiswa pendidikan tinggi dari BPDP Kementerian Keuangan bagi putra daerah, pekebun, dan keluarga pekerja sawit usia maksimal 23 tahun.",
    descriptionMd: `Beasiswa SDM Perkebunan Kelapa Sawit dikelola Badan Pengelola Dana Perkebunan (BPDP) di bawah Kementerian Keuangan. Program ini menyiapkan SDM yang memahami aspek teknis perkebunan sekaligus wawasan manajerial, inovasi teknologi, dan keberlanjutan lingkungan.

Sasaran penerima antara lain pekebun, keluarga pekebun, karyawan atau pekerja kelapa sawit, pengurus kelembagaan dan asosiasi pekebun, ASN, serta penyuluh. Program studi tujuan harus terakreditasi dan relevan dengan industri sawit.

Pendaftaran 2026 dibuka 3–20 Juni 2026 melalui portal beasiswa SDM perkebunan.`,
    organizerName: "Badan Pengelola Dana Perkebunan (BPDP), Kementerian Keuangan RI",
    organizerUrl: "https://sdmperkebunan.kemenkeu.go.id/",
    levels: ["d3", "s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-06-20",
    deadlineNote: "Pendaftaran 2026: 3–20 Juni 2026",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pembiayaan pendidikan tinggi pada program studi mitra yang terakreditasi.
- Dukungan pengembangan kompetensi teknis dan manajerial di sektor sawit.`,
    requirementsMd: `- Lulusan SMA/SMK/MA/sederajat atau diploma.
- Usia maksimal 23 tahun.
- Berasal dari kalangan pekebun, keluarga pekebun, karyawan/pekerja sawit, pengurus kelembagaan/asosiasi, ASN, atau penyuluh.
- Mendaftar daring melalui portal beasiswa SDM perkebunan.`,
    registrationUrl: "https://sdmperkebunan.kemenkeu.go.id/",
    sourceUrl: "https://ditjenbun.pertanian.go.id/pembukaan-pendaftaran-seleksi-beasiswa-pengembangan-sumber-daya-manusia-perkebunan-sdmp-kelapa-sawit-tahun-2026",
  },
  {
    slug: "bantuan-penyelesaian-pendidikan-kemenag",
    type: "beasiswa",
    title: "Bantuan Penyelesaian Pendidikan (BPP) Kemenag",
    summary:
      "Bantuan dana bagi mahasiswa S2 dan S3 Kementerian Agama yang sedang menyelesaikan tesis atau disertasi di kampus dalam negeri.",
    descriptionMd: `BPP adalah bagian dari program Beasiswa Indonesia Bangkit (BIB) Kementerian Agama. Program ini membantu mahasiswa magister dan doktor yang sudah di tahap akhir studi tetapi terkendala biaya penyelesaian.

Sasaran utamanya mahasiswa aktif minimal semester 3 pada jenjang S2 atau S3 dalam negeri, dibuktikan surat keterangan aktif kuliah tahun akademik Gasal 2026/2027.

Pendaftaran dan penjadwalan diumumkan di portal Beasiswa Indonesia Bangkit.`,
    organizerName: "Kementerian Agama RI (Beasiswa Indonesia Bangkit)",
    organizerUrl: "https://beasiswa.kemenag.go.id/",
    levels: ["s2", "s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "online",
    topics: ["beasiswa-dalam-negeri", "riset"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar September–November tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Bantuan biaya penyelesaian pendidikan untuk tesis atau disertasi.
- Diberikan kepada mahasiswa S2/S3 dalam negeri pada tahap akhir studi.`,
    requirementsMd: `- Mahasiswa aktif minimal semester 3 jenjang Magister (S2) atau Doktor (S3) dalam negeri.
- Dibuktikan dengan Surat Keterangan Aktif Kuliah TA Gasal 2026/2027.
- Memenuhi dokumen dan ketentuan yang diumumkan di portal BIB.`,
    registrationUrl: "https://beasiswa.kemenag.go.id/bantuan-penyelesaian-pendidikan-bpp/",
    sourceUrl: "https://beasiswa.kemenag.go.id/bantuan-penyelesaian-pendidikan-bpp/",
  },
  {
    slug: "beasiswa-pesantren-kemenag",
    type: "beasiswa",
    title: "Beasiswa Pesantren (Beasiswa Santri Sarjana)",
    summary:
      "Beasiswa penuh S1 bagi santri dan lulusan pesantren binaan Kemenag, mencakup biaya pendidikan, biaya hidup, dan kebutuhan akademik.",
    descriptionMd: `Beasiswa Pesantren—sebelumnya Program Beasiswa Santri Berprestasi (PBSB)—membiayai studi sarjana santri dan lulusan pesantren di perguruan tinggi mitra. Program ini bagian dari Beasiswa Indonesia Bangkit Kementerian Agama.

Pembiayaan bersifat penuh: biaya pendidikan, biaya hidup, dan kebutuhan akademik lainnya, disertai pengembangan karakter kepemimpinan dan wawasan global.

Ada dua skema pendaftaran: kemitraan (memilih kampus mitra dan mendapat LoA Unconditional) serta skema LoA bagi PTN tujuan. Perkuliahan dimulai Semester Gasal 2026/2027.`,
    organizerName: "Kementerian Agama RI (Beasiswa Indonesia Bangkit)",
    organizerUrl: "https://beasiswa.kemenag.go.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Skema kemitraan dan LoA untuk intake Semester Gasal 2026/2027 — jadwal berikutnya cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Biaya pendidikan penuh selama masa studi S1.
- Biaya hidup dan kebutuhan akademik lainnya.
- Pembinaan karakter kepemimpinan dan wawasan global.`,
    requirementsMd: `- Santri atau lulusan pondok pesantren binaan Kemenag: MTs/SMP, MA/SMA/SMK, PDF Wustha/Ulya, PKPPS, atau SPM.
- Diterima di perguruan tinggi mitra (skema kemitraan) atau PTN tujuan (skema LoA).
- Mengikuti seleksi Beasiswa Indonesia Bangkit.`,
    registrationUrl: "https://beasiswa.kemenag.go.id/pesantren-s/",
    sourceUrl: "https://beasiswa.kemenag.go.id/pesantren-s/",
  },
  {
    slug: "beasiswa-unggulan-keagamaan-magister-doktor",
    type: "beasiswa",
    title: "Beasiswa Unggulan Keagamaan Magister dan Doktor",
    summary:
      "Beasiswa S2 dan S3 untuk guru, PNS Kemenag, tenaga kependidikan, dan alumni pendidikan keagamaan berprestasi.",
    descriptionMd: `Beasiswa Unggulan Keagamaan jenjang magister dan doktor mendukung peningkatan kualitas SDM bidang keagamaan yang berprestasi akademik dan berkomitmen pada pengabdian.

Sasarannya antara lain guru PNS/non-PNS di satuan pendidikan binaan Kemenag, PNS Kementerian Agama, tenaga kependidikan, serta alumni pendidikan keagamaan. Program ini menekankan penguatan moderasi beragama dan pengembangan ilmu keagamaan.

Pengelolaannya berada di bawah Beasiswa Indonesia Bangkit Kementerian Agama.`,
    organizerName: "Kementerian Agama RI (Beasiswa Indonesia Bangkit)",
    organizerUrl: "https://beasiswa.kemenag.go.id/",
    levels: ["s2", "s3"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Biasanya dibuka mengikuti jadwal Beasiswa Indonesia Bangkit — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "full",
    benefitsMd: `- Pembiayaan pendidikan jenjang magister dan doktor.
- Dukungan pengembangan keilmuan keagamaan dan pengabdian masyarakat.`,
    requirementsMd: `- Guru PNS/non-PNS dengan NUPTK atau NPK di satuan pendidikan binaan Kemenag.
- PNS Kementerian Agama, tenaga kependidikan, atau alumni pendidikan keagamaan.
- Memiliki prestasi akademik, integritas, dan komitmen pengembangan keilmuan.`,
    registrationUrl: "https://beasiswa.kemenag.go.id/unggulankeagamaan-md/",
    sourceUrl: "https://beasiswa.kemenag.go.id/unggulankeagamaan-md/",
  },
  {
    slug: "beasiswa-kse",
    type: "beasiswa",
    title: "Beasiswa Karya Salemba Empat (KSE)",
    summary:
      "Tunjangan biaya hidup dan pembinaan kepemimpinan untuk mahasiswa S1 aktif dari keluarga prasejahtera, dengan rekomendasi kampus.",
    descriptionMd: `Yayasan Karya Salemba Empat (KSE) memberi dukungan finansial berupa tunjangan biaya hidup kepada mahasiswa S1 aktif yang berasal dari keluarga prasejahtera. Program ini bukan untuk jenjang S2, S3, atau diploma.

Selain dana, penerima mengikuti program pengembangan diri: pelatihan, pengabdian, lokakarya, dan bimbingan soft skill. KSE juga punya skema bantuan penyelesaian skripsi bagi mahasiswa tingkat akhir dengan IPK minimal 3,50.

Pendaftaran biasanya dibuka melalui kampus masing-masing, dengan syarat rekomendasi dari fakultas atau kampus.`,
    organizerName: "Yayasan Karya Salemba Empat (KSE)",
    organizerUrl: "https://kse.or.id/",
    levels: ["s1"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    topics: ["beasiswa-dalam-negeri"],
    deadline: null,
    deadlineNote: "Biasanya dibuka sekitar Maret–April tiap tahun — cek halaman resmi",
    isFree: true,
    feeAmountIdr: 0,
    fundingType: "partial",
    benefitsMd: `- Tunjangan biaya hidup selama masa beasiswa.
- Pelatihan, lokakarya, dan bimbingan soft skill serta kepemimpinan.
- Bantuan penyelesaian skripsi bagi mahasiswa tingkat akhir (skema terpisah).
- Jaringan lebih dari 30.000 alumni penerima beasiswa KSE.`,
    requirementsMd: `- Mahasiswa S1 aktif minimal semester 2 (bukan D3, S2, atau S3).
- Diprioritaskan dari keluarga prasejahtera.
- Mendapat rekomendasi beasiswa dari fakultas/kampus.
- Belum menikah dan bersedia aktif dalam program pengembangan diri KSE.
- Skema skripsi: semester 7–8 dengan IPK minimal 3,50 dan prestasi unggul.`,
    registrationUrl: "https://kse.or.id/beasiswa",
    sourceUrl: "https://kse.or.id/beasiswa",
  },
  {
    slug: "beasiswa-prestasi-telkom-university",
    type: "beasiswa",
    title: "Jalur Beasiswa Prestasi Telkom University",
    summary:
      "Jalur masuk Telkom University dengan bebas biaya pendidikan sampai lulus atau potongan biaya tahun pertama bagi siswa berprestasi.",
    descriptionMd: `Telkom University membuka jalur seleksi khusus bagi lulusan SMA/SMK/MA yang aktif berprestasi akademik maupun non-akademik. Prestasi yang diakui antara lain LKS, OSN, TOKI, FL2SN, atau lomba nasional dan internasional bereputasi.

Ada dua skema: **Beasiswa Unggulan** (bebas biaya pendidikan sampai lulus) dan **Beasiswa Pintar** (potongan biaya pendidikan tahun pertama, bisa berupa 100% UP3 atau 100% SDP2).

Periode pendaftaran jalur ini pada 2026 berlangsung 11 April–12 Juni 2026 melalui sistem penerimaan mahasiswa baru Telkom University.`,
    organizerName: "Telkom University",
    organizerUrl: "https://smb.telkomuniversity.ac.id/",
    levels: ["sma", "smk"],
    scope: "nasional",
    country: "Indonesia",
    mode: "hybrid",
    city: "Bandung",
    topics: ["beasiswa-dalam-negeri"],
    deadline: "2026-06-12",
    deadlineNote: "Periode pendaftaran 2026: 11 April–12 Juni 2026",
    isFree: false,
    fundingType: "partial",
    benefitsMd: `- Beasiswa Unggulan: bebas biaya pendidikan sampai lulus.
- Beasiswa Pintar: potongan biaya pendidikan tahun pertama (hingga 100% UP3 atau 100% SDP2).
- Syarat dan ketentuan berlaku untuk masing-masing skema.`,
    requirementsMd: `- Lulusan SMA/SMK/MA.
- Aktif berprestasi akademik (LKS, OSN, TOKI, FL2SN, lomba nasional/internasional) atau non-akademik.
- Melampirkan sertifikat atau surat keterangan prestasi/ekstrakurikuler.
- Mendaftar melalui sistem penerimaan mahasiswa baru Telkom University.`,
    registrationUrl: "https://situ-adm.telkomuniversity.ac.id/admission/auth/signup",
    sourceUrl: "https://smb.telkomuniversity.ac.id/jalur-seleksi/jalur-beasiswa-prestasi",
  },
];
