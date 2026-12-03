// Data beasiswa luar negeri untuk pelajar/mahasiswa Indonesia.
// Semua deadline diisi hanya bila terbaca di halaman resmi; selain itu null + deadlineNote.
import type { OppSeed } from '../types';

export const beasiswaLn: OppSeed[] = [
  {
    slug: 'lpdp-beasiswa-luar-negeri',
    type: 'beasiswa',
    title: 'Beasiswa LPDP Luar Negeri (Magister & Doktor)',
    summary:
      'Beasiswa penuh pemerintah Indonesia lewat LPDP untuk kuliah S2/S3 di perguruan tinggi luar negeri pilihan, termasuk biaya hidup dan tiket.',
    descriptionMd: `Beasiswa LPDP adalah program beasiswa pemerintah Indonesia yang dikelola Lembaga Pengelola Dana Pendidikan (LPDP) di bawah Kementerian Keuangan. Jalur luar negeri membiayai studi magister (S2) dan doktor (S3) di universitas tujuan yang masuk daftar LPDP.

Pendanaan bersifat penuh: biaya kuliah, biaya hidup bulanan, tunjangan buku, asuransi kesehatan, tiket pesawat, dan biaya visa. Penerima juga mendapat pembekalan sebelum keberangkatan dan kewajiban pengabdian setelah lulus.

Seleksi terdiri atas seleksi administrasi, tes bakat skolastik, dan seleksi substansi (wawancara). Pendaftaran dilakukan daring melalui portal beasiswa LPDP terintegrasi.`,
    organizerName: 'Lembaga Pengelola Dana Pendidikan (LPDP), Kementerian Keuangan RI',
    organizerUrl: 'https://lpdp.kemenkeu.go.id/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Berbagai negara',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: null,
    deadlineNote: 'Periode pendaftaran belum diumumkan — cek halaman resmi',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh di universitas tujuan
- Tunjangan biaya hidup bulanan
- Tunjangan buku, asuransi kesehatan, dan biaya visa
- Tiket pesawat pulang-pergi
- Pembekalan pra-kuliah dan jaringan alumni LPDP`,
    requirementsMd: `- Warga Negara Indonesia
- Lulusan S1 untuk magister, lulusan S2 untuk doktor
- IPK minimal sesuai skema yang dipilih
- Skor bahasa Inggris minimal (contoh untuk magister luar negeri: TOEFL ITP 500, TOEFL iBT 61, PTE Academic 50, atau IELTS setara)
- Surat rekomendasi, esai rencana studi, dan dokumen pendukung lain
- Bersedia mengikuti seluruh tahap seleksi dan kewajiban pasca-studi`,
    registrationUrl: 'https://beasiswalpdp-terintegrasi.kemenkeu.go.id/',
    sourceUrl: 'https://lpdp.kemenkeu.go.id/beasiswa/pendaftaran-beasiswa',
    contactText: 'Call center LPDP 134 atau +62-21-23507011',
  },
  {
    slug: 'beasiswa-garuda-s1-luar-negeri',
    type: 'beasiswa',
    title: 'Beasiswa Garuda Sarjana (S1) Luar Negeri',
    summary:
      'Beasiswa penuh Kemdiktisaintek-LPDP untuk lulusan SMA/SMK/MA kelas XII kuliah S1/D4 di luar negeri, bisa daftar tanpa LoA kampus.',
    descriptionMd: `Beasiswa Garuda Sarjana (S1) Luar Negeri adalah program Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemdiktisaintek) yang pendanaannya disalurkan melalui portal LPDP. Sasaran program adalah siswa kelas XII SMA, SMK, dan MA tahun ajaran 2026/2027.

Pendaftar tidak wajib memiliki Letter of Acceptance (LoA) dari universitas tujuan. Penempatan kampus dan program studi ditentukan melalui wawancara penempatan setelah calon penerima lolos seleksi.

Seleksi mencakup seleksi administrasi dan Tes Bakat Skolastik (TBS). Pendaftaran dilakukan daring melalui portal beasiswa LPDP terintegrasi.`,
    organizerName: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemdiktisaintek) bersama LPDP',
    organizerUrl: 'https://kemdiktisaintek.go.id/',
    levels: ['s1'],
    scope: 'internasional',
    country: 'Berbagai negara',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: '2027-01-04',
    deadlineNote: 'Pendaftaran dibuka 12 November 2026 dan ditutup 4 Januari 2027; Tes Bakat Skolastik 18–22 Januari 2027',
    opensAt: '2026-11-12',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah dan biaya pendidikan lainnya
- Tunjangan biaya hidup
- Dukungan tiket dan proses keberangkatan
- Penempatan universitas tujuan melalui wawancara penempatan`,
    requirementsMd: `- Warga Negara Indonesia
- Siswa kelas XII SMA/SMK/MA tahun ajaran 2026/2027
- Rata-rata nilai rapor semester 1–4 minimal 85 untuk Kurikulum Nasional (ambang berbeda untuk kurikulum lain)
- Nilai akademik dan/atau tes memenuhi ambang yang ditetapkan panduan
- Memilih dua bidang prioritas dan enam universitas tujuan
- Mengikuti Tes Bakat Skolastik dan tahap seleksi berikutnya`,
    registrationUrl: 'https://beasiswalpdp-terintegrasi.kemenkeu.go.id/',
    sourceUrl: 'https://lpdp.kemenkeu.go.id/beasiswa/pendaftaran-beasiswa',
    contactText: 'Call center LPDP 134',
  },
  {
    slug: 'bpi-luar-negeri',
    type: 'beasiswa',
    title: 'Beasiswa Pendidikan Indonesia (BPI) Luar Negeri',
    summary:
      'Beasiswa pemerintah untuk studi S1, S2, dan S3 di dalam maupun luar negeri, dikelola Kemdiktisaintek dengan skema per kelompok sasaran.',
    descriptionMd: `Beasiswa Pendidikan Indonesia (BPI) adalah payung program beasiswa pemerintah yang dikelola Kementerian Pendidikan Tinggi, Sains, dan Teknologi. BPI menaungi beberapa skema dengan sasaran berbeda, termasuk mahasiswa, dosen, dan guru, dengan pilihan studi di perguruan tinggi dalam maupun luar negeri.

Untuk jalur luar negeri, BPI membiayai biaya kuliah, biaya hidup, dan komponen pendukung lain sesuai skema yang dipilih. Setiap skema punya buku panduan, persyaratan, dan jadwal tersendiri yang diterbitkan di laman resmi.

Pendaftaran dilakukan daring melalui portal beasiswa Kemdiktisaintek. Calon pendaftar disarankan membaca buku panduan skema yang dituju sebelum membuat akun.`,
    organizerName: 'Kementerian Pendidikan Tinggi, Sains, dan Teknologi (Kemdiktisaintek)',
    organizerUrl: 'https://beasiswa.kemdiktisaintek.go.id/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Berbagai negara',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Periode pendaftaran belum diumumkan — cek halaman resmi',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah sesuai skema
- Tunjangan biaya hidup
- Dukungan biaya pendukung (buku, riset, atau perjalanan) tergantung skema
- Pembiayaan mengikuti ketentuan buku panduan tiap skema`,
    requirementsMd: `- Warga Negara Indonesia
- Memenuhi kriteria kelompok sasaran skema yang dipilih (mahasiswa, dosen, atau guru)
- Memiliki LoA atau surat penerimaan dari perguruan tinggi tujuan (untuk skema luar negeri)
- IPK dan skor bahasa Inggris sesuai ambang skema
- Melengkapi dokumen administrasi dan esai rencana studi`,
    registrationUrl: 'https://beasiswa.kemdiktisaintek.go.id/',
    sourceUrl: 'https://beasiswa.kemdiktisaintek.go.id/',
  },
  {
    slug: 'daad-epos',
    type: 'beasiswa',
    title: 'DAAD EPOS — Development-Related Postgraduate Courses',
    summary:
      'Beasiswa DAAD Jerman untuk lulusan S1 dari negara berkembang yang punya minimal dua tahun pengalaman kerja, untuk studi S2/S3.',
    descriptionMd: `DAAD EPOS (Development-Related Postgraduate Courses) membiayai studi magister — dan pada kasus tertentu doktor — di universitas negeri Jerman yang terdaftar dalam program EPOS. Sasaran program adalah profesional dari negara berkembang dan negara industri baru yang ingin mendalami bidang terkait pembangunan.

Besaran beasiswa mencakup tunjangan bulanan (992 euro untuk magister, 1.400 euro untuk doktor per Februari 2026), asuransi kesehatan dan kecelakaan, serta tunjangan perjalanan. Peserta dapat memperoleh tambahan subsidi sewa dan tunjangan anggota keluarga dalam kondisi tertentu.

Pendaftaran dikirim langsung ke program studi tujuan, bukan ke kantor DAAD. Setiap program menetapkan tenggat dan dokumen tambahannya sendiri.`,
    organizerName: 'Deutscher Akademischer Austauschdienst (DAAD)',
    organizerUrl: 'https://www.daad.de/en/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Jerman',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: null,
    deadlineNote: 'Tenggat berbeda tiap program studi — cek daftar EPOS di daad.de/epos',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Tunjangan bulanan 992 euro (magister) atau 1.400 euro (doktor)
- Asuransi kesehatan, kecelakaan, dan tanggung jawab pribadi
- Tunjangan perjalanan
- Subsidi sewa dan tunjangan keluarga dalam kondisi tertentu
- Kursus bahasa Jerman 6 bulan untuk program berbahasa Jerman`,
    requirementsMd: `- Lulusan S1 (biasanya empat tahun) di bidang yang relevan
- Minimal dua tahun pengalaman kerja profesional setelah S1
- Nilai akademik di sepertiga teratas angkatan
- IPK/transkrip dan ijazah dengan terjemahan resmi
- Bukti kemampuan bahasa: IELTS/TOEFL untuk program berbahasa Inggris, atau sertifikat Jerman minimal B1 untuk program berbahasa Jerman
- Surat rekomendasi dari atasan dan surat keterangan kerja
- Usia ijazah biasanya tidak lebih dari enam tahun`,
    registrationUrl: 'https://www.daad.de/epos',
    sourceUrl: 'https://www2.daad.de/deutschland/stipendium/datenbank/en/21148-scholarship-database/?detail=50076777',
    contactText: 'Lihat kontak program studi pada daftar EPOS',
  },
  {
    slug: 'chevening-scholarship',
    type: 'beasiswa',
    title: 'Chevening Scholarship (Britania Raya)',
    summary:
      'Beasiswa penuh pemerintah Inggris untuk program magister satu tahun di universitas UK, terbuka bagi pemimpin muda dari Indonesia.',
    descriptionMd: `Chevening Scholarship adalah beasiswa pemerintah Britania Raya yang dikelola Foreign, Commonwealth & Development Office. Program ini membiayai satu tahun studi magister di universitas Inggris bagi calon pemimpin dari negara mitra, termasuk Indonesia.

Beasiswa bersifat penuh: biaya kuliah, tunjangan hidup bulanan, tiket pesawat, biaya visa, dan tunjangan kedatangan. Penerima wajib kembali ke Indonesia minimal dua tahun setelah beasiswa selesai.

Seleksi terdiri atas penilaian berkas oleh komite pembaca independen, wawancara di kedutaan, dan pemenuhan syarat unconditional offer dari minimal satu dari tiga pilihan program studi.`,
    organizerName: 'Foreign, Commonwealth & Development Office (FCDO), Britania Raya',
    organizerUrl: 'https://www.chevening.org/',
    levels: ['s2'],
    scope: 'internasional',
    country: 'Britania Raya',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Siklus 2027/28 ditutup Oktober 2026; biasanya dibuka Agustus dan ditutup awal Oktober tiap tahun',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh untuk satu tahun magister
- Tunjangan biaya hidup bulanan
- Tiket pesawat pulang-pergi
- Biaya visa dan tunjangan kedatangan
- Jaringan alumni Chevening global`,
    requirementsMd: `- Warga negara Indonesia dan berdomisili di Indonesia saat mendaftar
- Sudah menyelesaikan studi S1 minimal dua tahun sebelum tenggat
- Pengalaman kerja minimal dua tahun (setara 2.800 jam) setelah S1
- Melamar tiga program magister yang eligible di universitas UK
- Mendapat minimal satu unconditional offer sebelum tenggat 8 Juli 2027
- Berkomitmen kembali ke Indonesia minimal dua tahun setelah beasiswa`,
    registrationUrl: 'https://www.chevening.org/apply/',
    sourceUrl: 'https://www.chevening.org/scholarships/application-timeline/',
    contactText: 'Lihat halaman negara Indonesia di chevening.org',
  },
  {
    slug: 'fulbright-masters-degree',
    type: 'beasiswa',
    title: "Fulbright Master's Degree Scholarship (AMINEF)",
    summary:
      'Beasiswa penuh AS untuk magister 1–2 tahun di universitas Amerika, dikelola AMINEF, tanpa batas usia bagi WNI.',
    descriptionMd: `Fulbright Master's Degree Scholarship dikelola American Indonesian Exchange Foundation (AMINEF) bersama Kedutaan Besar Amerika Serikat. Program ini membiayai studi magister satu sampai dua tahun di universitas Amerika Serikat pada hampir semua bidang, kecuali kedokteran klinis.

Pendanaan mencakup biaya kuliah, tunjangan hidup, asuransi kesehatan, dan tiket pesawat. Penerima juga mengikuti program orientasi dan menjadi bagian dari jaringan alumni Fulbright.

Seleksi menilai prestasi akademik, kepemimpinan, pengabdian masyarakat, dan komitmen kembali ke Indonesia. Pendaftaran dilakukan daring melalui portal AMINEF.`,
    organizerName: 'American Indonesian Exchange Foundation (AMINEF)',
    organizerUrl: 'https://www.aminef.or.id/',
    levels: ['s2'],
    scope: 'internasional',
    country: 'Amerika Serikat',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Biasanya ditutup pertengahan Februari tiap tahun — cek halaman resmi AMINEF',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan biaya hidup bulanan
- Asuransi kesehatan
- Tiket pesawat pulang-pergi
- Orientasi pra-keberangkatan dan keanggotaan jaringan alumni`,
    requirementsMd: `- Warga Negara Indonesia, tidak berstatus penduduk tetap AS
- Gelar S1 dengan IPK minimal 3.0 (skala 4.0)
- TOEFL ITP minimal 550, TOEFL iBT 80, IELTS 6.5, atau Duolingo 125
- Pengalaman kepemimpinan dan pengabdian masyarakat
- Study objective, personal statement, dan academic writing sample
- Tiga surat rekomendasi
- Berkomitmen kembali ke Indonesia setelah studi`,
    registrationUrl: 'https://stu.aminef.or.id/grantee/',
    sourceUrl: 'https://www.aminef.or.id/grants-for-indonesians/fulbright-programs/scholarship/fulbright-masters-degree-scholarship/',
    contactText: 'infofulbright_ind@aminef.or.id',
  },
  {
    slug: 'australia-awards-scholarships',
    type: 'beasiswa',
    title: 'Australia Awards Scholarships (Indonesia)',
    summary:
      'Beasiswa penuh pemerintah Australia untuk magister dan riset doktoral di universitas Australia, dengan fokus kepemimpinan dan pembangunan.',
    descriptionMd: `Australia Awards Scholarships adalah beasiswa pemerintah Australia melalui Department of Foreign Affairs and Trade (DFAT) yang dikelola di Indonesia oleh Australia Awards in Indonesia. Program ini membiayai studi magister dan riset doktoral di universitas Australia.

Pendanaan mencakup biaya kuliah, tunjangan hidup, asuransi kesehatan mahasiswa internasional (OSHC), tiket pesawat, dan tunjangan pendukung lainnya. Penerima mengikuti program persiapan akademik dan wajib kembali ke Indonesia setelah studi.

Pendaftaran untuk intake 2028 dibuka 1 Februari 2027 dan ditutup 28 April 2027 pukul 11.00 WIB melalui satu formulir daring.`,
    organizerName: 'Department of Foreign Affairs and Trade (DFAT) Australia — Australia Awards in Indonesia',
    organizerUrl: 'https://www.australiaawardsindonesia.org/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Australia',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: '2027-04-28',
    deadlineNote: 'Pendaftaran intake 2028: 1 Februari – 28 April 2027 pukul 11.00 WIB',
    opensAt: '2027-02-01',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan biaya hidup (living allowance)
- Asuransi kesehatan mahasiswa internasional (OSHC)
- Tiket pesawat ekonomi pulang-pergi
- Tunjangan buku, tesis, dan pendukung studi
- Program persiapan akademik dan orientasi`,
    requirementsMd: `- Warga Negara Indonesia
- Gelar S1 dengan prestasi akademik baik untuk jalur magister, atau S2 untuk jalur doktor
- Bukti kemampuan bahasa Inggris: IELTS, TOEFL, atau PTE yang masih berlaku
- Bidang studi termasuk dalam daftar bidang prioritas
- Bersedia menandatangani pernyataan kembali ke Indonesia setelah studi
- Melengkapi dokumen pendukung sesuai panduan pendaftaran`,
    registrationUrl: 'https://www.australiaawardsindonesia.org/id/Howtoapply',
    sourceUrl: 'https://www.australiaawardsindonesia.org/id/Howtoapply',
    contactText: 'Lihat halaman kontak Australia Awards in Indonesia',
  },
  {
    slug: 'mext-scholarship',
    type: 'beasiswa',
    title: 'MEXT Scholarship (Beasiswa Pemerintah Jepang)',
    summary:
      'Beasiswa pemerintah Jepang lewat Kedutaan Besar Jepang untuk S1, S2, dan S3, mencakup biaya kuliah dan tunjangan bulanan.',
    descriptionMd: `MEXT Scholarship adalah beasiswa pemerintah Jepang (Monbukagakusho) yang ditawarkan melalui dua jalur: rekomendasi kedutaan dan rekomendasi universitas. Jalur kedutaan dikelola Kedutaan Besar Jepang di Jakarta bersama Konsulat Jenderal.

Program ini membiayai studi sarjana, magister, dan doktor, termasuk program research student untuk calon mahasiswa pascasarjana. Penerima mendapat biaya kuliah, tunjangan bulanan, dan tiket pesawat, serta kesempatan kursus bahasa Jepang.

Pendaftaran jalur kedutaan dibuka setiap tahun antara April dan Juni, dengan tanggal berbeda tiap kedutaan. Seleksi mencakup pemeriksaan dokumen, ujian tertulis, dan wawancara.`,
    organizerName: 'Ministry of Education, Culture, Sports, Science and Technology (MEXT) Jepang',
    organizerUrl: 'https://www.mext.go.jp/en/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Jepang',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Seleksi kedutaan biasanya dibuka April–Mei tiap tahun — cek halaman Kedutaan Besar Jepang',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan bulanan
- Tiket pesawat pulang-pergi
- Kursus bahasa Jepang bagi penerima yang membutuhkan
- Tanpa ikatan kerja setelah lulus`,
    requirementsMd: `- Warga Negara Indonesia
- Batas usia: di bawah 25 tahun untuk S1 dan di bawah 35 tahun untuk research student/S2/S3
- Lulusan SMA untuk S1, atau lulusan S1/S2 untuk jenjang pascasarjana
- Nilai akademik minimal sesuai ambang MEXT (sekitar 2,30 dari 3,00)
- Mengikuti ujian tertulis bahasa Jepang, bahasa Inggris, dan mata pelajaran terkait
- Sehat jasmani dan rohani`,
    registrationUrl: 'https://www.id.emb-japan.go.jp/itpr_id/beasiswa.html',
    sourceUrl: 'https://www.studyinjapan.go.jp/en/planning/scholarship/',
    contactText: 'Bagian Pendidikan Kedutaan Besar Jepang di Jakarta',
  },
  {
    slug: 'global-korea-scholarship',
    type: 'beasiswa',
    title: 'Global Korea Scholarship (GKS)',
    summary:
      'Beasiswa penuh pemerintah Korea Selatan untuk S1, S2, dan S3, termasuk kursus bahasa Korea satu tahun dan tunjangan bulanan.',
    descriptionMd: `Global Korea Scholarship (GKS) dikelola National Institute for International Education (NIIED) di bawah Kementerian Pendidikan Korea Selatan. Program ini membiayai studi sarjana, magister, dan doktor di universitas Korea.

Penerima mendapat biaya kuliah, tunjangan bulanan, tiket pesawat, tunjangan menetap, asuransi kesehatan, dan kursus bahasa Korea satu tahun. Jalur kedutaan (Embassy Track) dan jalur universitas (University Track) memiliki kuota dan jadwal berbeda.

Pendaftaran jalur kedutaan dilakukan daring melalui portal Study in Korea. Untuk jenjang S1, siklus 2027 ditutup 30 September 2026; siklus berikutnya biasanya dibuka September.`,
    organizerName: 'National Institute for International Education (NIIED), Korea Selatan',
    organizerUrl: 'https://www.studyinkorea.go.kr/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Korea Selatan',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Siklus S1 2027 ditutup 30 September 2026; jadwal siklus berikutnya belum diumumkan — cek halaman resmi',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan biaya hidup bulanan
- Tiket pesawat pulang-pergi
- Tunjangan menetap awal dan asuransi kesehatan
- Kursus bahasa Korea satu tahun (dibebaskan bila punya TOPIK level 5–6)`,
    requirementsMd: `- Warga negara Indonesia; orang tua tidak berkewarganegaraan Korea
- S1: usia di bawah 25 tahun dan lulusan SMA
- S2/S3: lulusan S1/S2 dengan IPK memadai
- Nilai akademik minimal salah satu: 80/100, 20% teratas kelas, atau IPK 2,64/4,0
- Sehat jasmani dan rohani serta tidak memiliki catatan kriminal
- Personal statement, study plan, dan surat rekomendasi
- Memilih universitas dan jurusan sesuai daftar resmi GKS`,
    registrationUrl: 'https://www.studyinkorea.go.kr/',
    sourceUrl: 'https://www.studyinkorea.go.kr/',
    contactText: 'Lihat kontak NIIED pada panduan resmi GKS',
  },
  {
    slug: 'turkiye-burslari',
    type: 'beasiswa',
    title: 'Türkiye Bursları (Beasiswa Pemerintah Türkiye)',
    summary:
      'Beasiswa penuh pemerintah Türkiye untuk S1, S2, dan S3, mencakup kuliah, tunjangan bulanan, asrama, dan kursus bahasa Turki.',
    descriptionMd: `Türkiye Bursları adalah beasiswa pemerintah Türkiye yang dikelola Presidency for Turks Abroad and Related Communities (YTB). Program ini membiayai studi jenjang associate, sarjana, magister, dan doktor di universitas Turki, sekaligus menempatkan penerima di universitas tujuan.

Pendanaan mencakup biaya kuliah, tunjangan bulanan, akomodasi asrama, asuransi kesehatan, tiket pesawat, dan kursus bahasa Turki satu tahun. Penerima wajib mengikuti kursus bahasa Turki hingga level C1 bila belum memiliki sertifikat.

Pendaftaran dilakukan sekali setahun melalui Türkiye Scholarships Application System (TBBS) dan gratis. Jadwal resmi menyebut periode aplikasi 10 Januari–20 Februari setiap tahun.`,
    organizerName: 'Presidency for Turks Abroad and Related Communities (YTB), Türkiye',
    organizerUrl: 'https://turkiyeburslari.gov.tr/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Türkiye',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Biasanya dibuka 10 Januari dan ditutup 20 Februari tiap tahun',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan bulanan sesuai jenjang
- Akomodasi asrama
- Asuransi kesehatan
- Tiket pesawat pulang-pergi
- Kursus bahasa Turki satu tahun
- Penempatan universitas dan program studi`,
    requirementsMd: `- Warga negara asing (bukan warga negara Türkiye)
- Batas usia sesuai jenjang: maksimal 21 tahun untuk S1, 30 tahun untuk S2, 35 tahun untuk S3
- Nilai akademik minimal sesuai ambang tiap jenjang (lebih tinggi untuk bidang kesehatan)
- Ijazah/transkrip dengan terjemahan
- Surat proposal riset untuk pendaftar S3
- Sertifikat bahasa (TOEFL/IELTS atau setara) bila program yang dipilih mensyaratkan`,
    registrationUrl: 'https://tbbs.turkiyeburslari.gov.tr/',
    sourceUrl: 'https://turkiyeburslari.gov.tr/applysteps',
    contactText: 'Lihat halaman kontak di turkiyeburslari.gov.tr',
  },
  {
    slug: 'erasmus-mundus-joint-masters',
    type: 'beasiswa',
    title: 'Erasmus Mundus Joint Masters Scholarship',
    summary:
      'Beasiswa penuh Uni Eropa untuk program magister gabungan di beberapa universitas Eropa, termasuk biaya kuliah, perjalanan, dan tunjangan hidup.',
    descriptionMd: `Erasmus Mundus Joint Masters adalah program magister gabungan yang melibatkan minimal tiga perguruan tinggi dari tiga negara berbeda di Eropa. Program dikelola konsorsium universitas dan didanai melalui Erasmus+.

Mahasiswa belajar di beberapa negara selama 1–2 tahun dan memperoleh gelar bersama atau gelar ganda. Sebagian program menyediakan beasiswa penuh bagi kandidat terbaik dari seluruh dunia.

Beasiswa menutup biaya partisipasi, tunjangan perjalanan dan visa, serta tunjangan hidup bulanan. Pendaftaran dibuka langsung di situs masing-masing program, umumnya antara Oktober dan Januari untuk tahun akademik berikutnya.`,
    organizerName: 'European Education and Culture Executive Agency (EACEA), Uni Eropa',
    organizerUrl: 'https://erasmus-plus.ec.europa.eu/',
    levels: ['s2'],
    scope: 'internasional',
    country: 'Eropa (multi-negara)',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: null,
    deadlineNote: 'Biasanya dibuka Oktober–Januari tiap tahun, tergantung program yang dipilih',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya partisipasi (biaya kuliah) program
- Tunjangan perjalanan dan biaya visa
- Tunjangan hidup bulanan
- Studi di minimal dua negara Eropa
- Gelar bersama atau gelar ganda dari universitas konsorsium`,
    requirementsMd: `- Gelar S1 atau sedang di tahun terakhir studi S1
- Lulus S1 sebelum program dimulai
- Memenuhi syarat bahasa Inggris program (umumnya IELTS 6.5 atau TOEFL iBT 90)
- Motivasi dan relevansi bidang studi
- Melamar langsung ke program konsorsium yang dipilih`,
    registrationUrl: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters-scholarships',
    sourceUrl: 'https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters-scholarships',
    contactText: 'Kontak ada di situs masing-masing program',
  },
  {
    slug: 'stipendium-hungaricum',
    type: 'beasiswa',
    title: 'Stipendium Hungaricum Scholarship',
    summary:
      'Beasiswa pemerintah Hungaria untuk S1, S2, dan S3 dengan kuliah gratis, tunjangan bulanan, kontribusi akomodasi, dan asuransi.',
    descriptionMd: `Stipendium Hungaricum adalah beasiswa pemerintah Hungaria yang dikelola Tempus Public Foundation. Program ini terbuka untuk mahasiswa dari negara mitra, termasuk Indonesia, pada jenjang sarjana, magister, dan doktor.

Penerima mendapat pembebasan biaya kuliah, tunjangan bulanan, kontribusi biaya akomodasi, dan asuransi kesehatan. Program tersedia dalam bahasa Inggris dan bahasa Hungaria di berbagai universitas negeri Hungaria.

Pendaftaran dilakukan sekali setahun melalui portal DreamApply. Untuk tahun akademik 2027/28, pendaftaran diumumkan segera dibuka setelah siklus 2026/27 ditutup.`,
    organizerName: 'Tempus Public Foundation, Hungaria',
    organizerUrl: 'https://stipendiumhungaricum.hu/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Hungaria',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Pendaftaran 2027/28 segera dibuka — biasanya November sampai pertengahan Januari',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Bebas biaya kuliah
- Tunjangan biaya hidup bulanan
- Kontribusi biaya akomodasi
- Asuransi kesehatan
- Akses program bahasa dan kegiatan mahasiswa`,
    requirementsMd: `- Warga negara Indonesia
- Ijazah dan transkrip pendidikan terakhir
- Rata-rata nilai dan prestasi akademik yang baik
- Sertifikat kemampuan bahasa Inggris atau Hungaria sesuai program
- Surat rekomendasi dan motivasi
- Melengkapi unggahan dokumen di portal pendaftaran`,
    registrationUrl: 'https://apply.stipendiumhungaricum.hu/',
    sourceUrl: 'https://stipendiumhungaricum.hu/',
    contactText: 'Lihat halaman contact di stipendiumhungaricum.hu',
  },
  {
    slug: 'csc-chinese-government-scholarship',
    type: 'beasiswa',
    title: 'Chinese Government Scholarship (CSC)',
    summary:
      'Beasiswa penuh pemerintah Tiongkok untuk S1, S2, dan S3 di universitas Tiongkok, meliputi kuliah, asrama, tunjangan, dan asuransi.',
    descriptionMd: `Chinese Government Scholarship dikelola China Scholarship Council (CSC) atas nama Kementerian Pendidikan Tiongkok. Beasiswa ini memiliki beberapa jalur: Bilateral Program melalui kedutaan atau lembaga pengirim, University Program melalui universitas, dan program kerja sama dengan organisasi internasional.

Pendanaan mencakup biaya kuliah, asrama atau subsidi akomodasi, tunjangan bulanan (2.500 yuan untuk S1, 3.000 yuan untuk S2, 3.500 yuan untuk S3), dan asuransi kesehatan komprehensif.

Pendaftaran dilakukan daring melalui sistem CSC di campuschina.org. Jalur bilateral diajukan lewat lembaga pengirim di Indonesia, sedangkan jalur universitas diajukan langsung ke kampus tujuan.`,
    organizerName: 'China Scholarship Council (CSC), Kementerian Pendidikan Tiongkok',
    organizerUrl: 'https://www.campuschina.org/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Tiongkok',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Tenggat berbeda per jalur (kedutaan atau universitas) — cek pengumuman resmi terbaru',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Asrama kampus atau subsidi akomodasi
- Tunjangan bulanan: 2.500 yuan (S1), 3.000 yuan (S2), 3.500 yuan (S3)
- Asuransi kesehatan komprehensif 800 yuan per tahun
- Kursus bahasa Tiongkok satu tahun bila diperlukan`,
    requirementsMd: `- Warga negara asing, sehat jasmani dan rohani
- Usia di bawah 25 tahun untuk S1, 35 tahun untuk S2, 40 tahun untuk S3
- Ijazah dan transkrip dengan terjemahan resmi
- HSK level 4 untuk program pascasarjana berbahasa Tiongkok; IELTS/TOEFL untuk program berbahasa Inggris sesuai ketentuan universitas
- Surat penerimaan atau surat undangan dari dosen pembimbing (untuk pascasarjana)
- Rencana studi dan dua surat rekomendasi`,
    registrationUrl: 'https://www.campuschina.org/',
    sourceUrl: 'https://campuschina.org/content/details3_74776.html',
    contactText: 'asia-admission@csc.edu.cn',
  },
  {
    slug: 'taiwan-moe-scholarship',
    type: 'beasiswa',
    title: 'Taiwan Scholarship (MOE Taiwan)',
    summary:
      'Beasiswa Kementerian Pendidikan Taiwan untuk S1, S2, dan S3: potongan biaya kuliah dan tunjangan bulanan selama masa studi.',
    descriptionMd: `Taiwan Scholarship adalah beasiswa Kementerian Pendidikan (MOE) Republik Tiongkok (Taiwan) untuk mahasiswa asing yang ingin menempuh studi gelar di Taiwan. Program ini dikelola bersama kantor perwakilan Taiwan, untuk Indonesia melalui Taipei Economic and Trade Office (TETO) di Jakarta.

Penerima mendapat bantuan biaya kuliah hingga batas tertentu per semester dan tunjangan bulanan selama masa studi, dengan durasi sesuai jenjang: maksimal 4 tahun untuk S1, 2 tahun untuk S2, dan 4 tahun untuk S3.

Pendaftaran biasanya dibuka 1 Februari hingga 31 Maret setiap tahun melalui kantor perwakilan Taiwan. Pelamar juga harus diterima di universitas Taiwan yang berpartisipasi.`,
    organizerName: 'Ministry of Education (MOE), Taiwan',
    organizerUrl: 'https://english.moe.gov.tw/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Taiwan',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Biasanya dibuka 1 Februari dan ditutup 31 Maret tiap tahun melalui TETO',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'partial',
    benefitsMd: `- Bantuan biaya kuliah hingga batas tertentu per semester
- Tunjangan biaya hidup bulanan
- Durasi manfaat: 4 tahun (S1), 2 tahun (S2), 4 tahun (S3)
- Dapat digabung dengan keringanan biaya dari universitas`,
    requirementsMd: `- Warga negara asing dengan ijazah pendidikan menengah atau gelar sebelumnya
- Prestasi akademik baik dan surat rekomendasi
- Diterima di universitas Taiwan yang berpartisipasi
- Sertifikat kemampuan bahasa (Mandarin atau Inggris) sesuai program
- Belum pernah menerima beasiswa pemerintah Taiwan lain
- Melengkapi formulir dan dokumen melalui TETO`,
    registrationUrl: 'https://www.taiwanembassy.org/id/',
    sourceUrl: 'https://english.moe.gov.tw/fp-117-27647-b7220-1.html',
    contactText: 'Divisi Pendidikan TETO Jakarta',
  },
  {
    slug: 'kaust-fellowship',
    type: 'beasiswa',
    title: 'KAUST Fellowship (MS & PhD)',
    summary:
      'Beasiswa penuh KAUST Arab Saudi untuk S2 dan S3 bidang sains dan teknik: kuliah gratis, tunjangan bulanan, perumahan, dan asuransi.',
    descriptionMd: `KAUST Fellowship adalah paket pendanaan default bagi mahasiswa magister, magister-doktor, dan doktor yang diterima di King Abdullah University of Science and Technology (KAUST), Arab Saudi. Tidak ada formulir terpisah: seluruh mahasiswa yang diterima otomatis mendapat fellowship.

Manfaatnya mencakup biaya kuliah penuh, tunjangan bulanan, perumahan kampus, asuransi kesehatan, dan dukungan penelitian. Program tersedia dalam bidang sains, teknik, dan komputasi dengan pengajaran bahasa Inggris.

Penerimaan dibuka dua kali setahun (Musim Semi dan Musim Gugur). Untuk Musim Gugur 2027, ronde kedua dibuka 28 September 2026 dan ditutup 3 Januari 2027.`,
    organizerName: 'King Abdullah University of Science and Technology (KAUST)',
    organizerUrl: 'https://www.kaust.edu.sa/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Arab Saudi',
    city: 'Thuwal',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: '2027-01-03',
    deadlineNote: 'Ronde 2 penerimaan Musim Gugur 2027 ditutup 3 Januari 2027',
    opensAt: '2026-09-28',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan bulanan
- Perumahan kampus
- Asuransi kesehatan
- Dukungan biaya penelitian dan konferensi
- Akses fasilitas laboratorium dan komputasi`,
    requirementsMd: `- Gelar S1 untuk magister, gelar S1/S2 untuk doktor di bidang sains atau teknik
- IPK minimal 3,0 dari 4,0 (atau setara)
- IELTS 6.5 atau TOEFL iBT 79 (atau setara)
- Statement of purpose dan tiga surat rekomendasi
- CV dan transkrip akademik
- GRE tidak wajib tetapi dapat memperkuat aplikasi`,
    registrationUrl: 'https://admissions.kaust.edu.sa/',
    sourceUrl: 'https://admissions.kaust.edu.sa/how-to-apply/admission-timelines',
    contactText: 'Lihat halaman kontak admissions.kaust.edu.sa',
  },
  {
    slug: 'nl-scholarship',
    type: 'beasiswa',
    title: 'NL Scholarship (sebelumnya Holland Scholarship)',
    summary:
      'Beasiswa pemerintah Belanda senilai 5.000 euro untuk tahun pertama S1 atau S2 di universitas Belanda peserta, bagi non-EEA.',
    descriptionMd: `NL Scholarship — sebelumnya bernama Holland Scholarship — dibiayai Kementerian Pendidikan, Kebudayaan, dan Ilmu Pengetahuan Belanda bersama sejumlah universitas riset dan universitas ilmu terapan. Program ini ditujukan bagi mahasiswa internasional dari luar kawasan EEA.

Nilai beasiswa 5.000 euro, diberikan sekali pada tahun pertama studi, dan bukan beasiswa penuh biaya kuliah. Daftar universitas peserta berubah setiap tahun.

Pendaftaran untuk tahun akademik 2027–2028 sudah dibuka. Pelamar mendaftar melalui universitas peserta, bukan melalui satu portal pusat, sehingga tenggat mengikuti kebijakan masing-masing kampus.`,
    organizerName: 'Nuffic / Kementerian Pendidikan, Kebudayaan, dan Ilmu Pengetahuan Belanda',
    organizerUrl: 'https://www.studyinnl.org/',
    levels: ['s1', 's2'],
    scope: 'internasional',
    country: 'Belanda',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Pendaftaran 2027–2028 sudah dibuka; tenggat berbeda tiap universitas peserta',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'partial',
    benefitsMd: `- Beasiswa 5.000 euro untuk tahun pertama studi
- Diberikan sekali, bukan per tahun
- Dapat dikombinasikan dengan sumber dana lain sesuai ketentuan kampus`,
    requirementsMd: `- Kewarganegaraan non-EEA (termasuk Indonesia)
- Melamar program S1 atau S2 penuh waktu di universitas peserta
- Memenuhi persyaratan khusus universitas tujuan
- Belum memiliki gelar dari institusi pendidikan Belanda
- Mendaftar langsung melalui universitas peserta`,
    registrationUrl: 'https://www.studyinnl.org/finances/nl-scholarship',
    sourceUrl: 'https://www.studyinnl.org/finances/nl-scholarship',
    contactText: 'Lihat kontak universitas peserta masing-masing',
  },
  {
    slug: 'eiffel-excellence-scholarship',
    type: 'beasiswa',
    title: 'France Excellence Eiffel Scholarship',
    summary:
      'Beasiswa pemerintah Prancis untuk S2 dan S3 di universitas Prancis, dengan tunjangan bulanan, tiket, asuransi, dan bantuan akomodasi.',
    descriptionMd: `France Excellence Eiffel dikelola Kementerian Eropa dan Luar Negeri Prancis untuk menarik mahasiswa asing terbaik ke program magister dan doktor di perguruan tinggi Prancis. Program ini memprioritaskan bidang studi strategis.

Beasiswa mencakup tunjangan bulanan, tiket perjalanan, asuransi kesehatan, dan bantuan akomodasi, serta kegiatan budaya. Batas usia pelamar 29 tahun untuk jenjang magister dan 35 tahun untuk jenjang doktor.

Pengajuan dilakukan oleh perguruan tinggi Prancis, bukan oleh mahasiswa secara langsung. Kampanye 2027 dibuka Oktober 2026 dan ditutup 6 Januari 2027.`,
    organizerName: 'Kementerian Eropa dan Luar Negeri Prancis (Campus France)',
    organizerUrl: 'https://www.campusfrance.org/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Prancis',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: '2027-01-06',
    deadlineNote: 'Kampanye 2027: dibuka Oktober 2026, ditutup 6 Januari 2027; pengajuan lewat perguruan tinggi Prancis',
    opensAt: '2026-10-01',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Tunjangan bulanan
- Tiket pesawat pulang-pergi
- Asuransi kesehatan dan tanggung jawab sipil
- Bantuan biaya akomodasi
- Kegiatan budaya dan jaringan alumni Eiffel`,
    requirementsMd: `- Warga negara asing, termasuk Indonesia
- Usia maksimal 29 tahun untuk jenjang magister dan 35 tahun untuk doktor
- Diterima atau sedang mendaftar di program magister/doktor perguruan tinggi Prancis
- Prestasi akademik unggul
- Diajukan oleh perguruan tinggi Prancis tujuan, bukan mendaftar sendiri`,
    registrationUrl: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence',
    sourceUrl: 'https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence',
    contactText: 'candidatures.eiffel@campusfrance.org',
  },
  {
    slug: 'sisgp',
    type: 'beasiswa',
    title: 'SISGP — SI Scholarship for Global Professionals (Swedia)',
    summary:
      'Beasiswa penuh Swedish Institute untuk magister di Swedia: biaya kuliah, tunjangan SEK 12.000 per bulan, dan travel grant.',
    descriptionMd: `SI Scholarship for Global Professionals adalah beasiswa Swedish Institute untuk studi magister satu atau dua tahun di universitas Swedia. Indonesia termasuk 34 negara yang eligible.

Beasiswa menanggung biaya kuliah penuh, tunjangan bulanan SEK 12.000, travel grant SEK 15.000, dan keanggotaan SI Network for Global Professionals. Bidang yang didanai meliputi governance, public health, entrepreneurship and innovation, serta STEM.

Pendaftaran program magister di University Admissions dibuka 16 Oktober 2026–15 Januari 2027, sedangkan portal beasiswa SI dibuka 8–24 Februari 2027 dan ditutup pukul 14.59 CET pada hari terakhir.`,
    organizerName: 'Swedish Institute (SI)',
    organizerUrl: 'https://si.se/',
    levels: ['s2'],
    scope: 'internasional',
    country: 'Swedia',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'kewirausahaan'],
    deadline: '2027-02-24',
    deadlineNote: 'Portal beasiswa dibuka 8–24 Februari 2027 (ditutup 14.59 CET); lamaran magister ditutup 15 Januari 2027',
    opensAt: '2027-02-08',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh dibayar langsung ke universitas
- Tunjangan bulanan SEK 12.000
- Travel grant SEK 15.000 (sekali bayar)
- Keanggotaan SI Network for Global Professionals
- Akses Sweden Alumni Network setelah studi`,
    requirementsMd: `- Warga negara Indonesia (salah satu dari 34 negara eligible)
- Melamar program magister yang eligible di University Admissions
- Membayar biaya pendaftaran University Admissions tepat waktu
- Pengalaman kerja minimal 3.000 jam sebelum Februari 2027
- Pengalaman kepemimpinan dari pekerjaan, usaha, atau organisasi
- Diterima di program magister eligible pada hari pengumuman admisi`,
    registrationUrl: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/',
    sourceUrl: 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/',
    contactText: 'Lihat halaman FAQ SI Scholarship',
  },
  {
    slug: 'swiss-government-excellence-scholarships',
    type: 'beasiswa',
    title: 'Swiss Government Excellence Scholarships',
    summary:
      'Beasiswa pemerintah Swiss untuk peneliti muda dan calon doktor, mencakup tunjangan bulanan, asuransi kesehatan, dan tunjangan perumahan.',
    descriptionMd: `Swiss Government Excellence Scholarships diberikan Konfederasi Swiss melalui Federal Commission for Scholarships for Foreign Students (FCS) untuk mendorong pertukaran akademik dengan lebih dari 180 negara, termasuk Indonesia.

Program ini ditujukan bagi peneliti muda yang sudah memiliki gelar magister, dengan skema research fellowship, PhD, dan postdoctoral. Penerima mendapat tunjangan bulanan, asuransi kesehatan, dan tunjangan perumahan.

Pengajuan dilakukan melalui Kedutaan Besar Swiss di Jakarta. Setiap negara punya jendela pendaftaran sendiri; untuk Indonesia, pendaftaran biasanya dibuka Agustus dengan tenggat 30 November.`,
    organizerName: 'Federal Commission for Scholarships for Foreign Students (FCS), Swiss',
    organizerUrl: 'https://www.sbfi.admin.ch/',
    levels: ['s3'],
    scope: 'internasional',
    country: 'Swiss',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: null,
    deadlineNote: 'Untuk Indonesia biasanya dibuka Agustus dan ditutup 30 November tiap tahun',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Tunjangan bulanan
- Asuransi kesehatan dan kecelakaan
- Tunjangan perumahan
- Dukungan penelitian di institusi Swiss
- Program orientasi bagi penerima beasiswa`,
    requirementsMd: `- Warga negara Indonesia
- Gelar magister untuk skema research fellowship dan doktor
- Usia sesuai skema (umumnya di bawah 35 tahun untuk PhD)
- Surat dukungan dari profesor di institusi Swiss tujuan
- Proposal riset dan CV akademik
- Melamar melalui Kedutaan Besar Swiss di Jakarta`,
    registrationUrl: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html',
    sourceUrl: 'https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html',
    contactText: 'jakarta@eda.admin.ch',
  },
  {
    slug: 'brunei-government-scholarship',
    type: 'beasiswa',
    title: 'Brunei Darussalam Government Scholarship (BDGS)',
    summary:
      'Beasiswa pemerintah Brunei untuk S1, S2, dan S3 di universitas Brunei, mencakup kuliah, tunjangan bulanan, akomodasi, dan tiket.',
    descriptionMd: `Brunei Darussalam Government Scholarship (BDGS) adalah beasiswa pemerintah Brunei yang dikelola Department of Scholarship Management, Ministry of Education. Program ini terbuka bagi pelajar asing, termasuk Indonesia, untuk studi diploma, sarjana, dan pascasarjana di universitas Brunei.

Pendanaan mencakup biaya kuliah, tunjangan bulanan, tunjangan makan, akomodasi, dan tiket pesawat pulang-pergi. Penerima juga mendapat asuransi dan tunjangan buku.

Untuk sesi akademik 2027/2028, Kementerian Pendidikan Brunei telah merilis daftar program studi dan menyatakan pendaftaran dibuka sekitar Januari 2027 melalui www.moe.gov.bn.`,
    organizerName: 'Department of Scholarship Management, Ministry of Education Brunei Darussalam',
    organizerUrl: 'https://www.moe.gov.bn/',
    levels: ['s1', 's2', 's3'],
    scope: 'internasional',
    country: 'Brunei Darussalam',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri'],
    deadline: null,
    deadlineNote: 'Pendaftaran sesi 2027/2028 dibuka sekitar Januari 2027 — cek www.moe.gov.bn',
    opensAt: null,
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh
- Tunjangan biaya hidup bulanan
- Tunjangan makan dan buku
- Akomodasi kampus
- Tiket pesawat pulang-pergi
- Asuransi kesehatan`,
    requirementsMd: `- Warga negara asing berusia 18–25 tahun (S1) atau sesuai ketentuan jenjang
- Ijazah dan transkrip pendidikan terakhir
- Prestasi akademik baik
- Sertifikat kemampuan bahasa Inggris (IELTS/TOEFL) sesuai ketentuan universitas
- Surat rekomendasi dan esai
- Melengkapi formulir pendaftaran daring saat periode dibuka`,
    registrationUrl: 'https://www.moe.gov.bn/',
    sourceUrl: 'https://www.moe.gov.bn/blog/2026/10/17/surat-pemberitahuan-ministry-of-education-for-his-majesty-the-sultan-and-yang-di-pertuan-negara-brunei-darussalam-governments-scholarship-scheme-general-for-the-academic-session-2027-2028/',
    contactText: 'scholarship@moe.gov.bn',
  },
  {
    slug: 'gates-cambridge-scholarship',
    type: 'beasiswa',
    title: 'Gates Cambridge Scholarship',
    summary:
      'Beasiswa penuh untuk S2 dan S3 di University of Cambridge, mencakup biaya kuliah dan tunjangan hidup bagi mahasiswa internasional.',
    descriptionMd: `Gates Cambridge Scholarship adalah beasiswa penuh di University of Cambridge, Inggris, yang didanai Gates Cambridge Trust. Beasiswa diberikan kepada mahasiswa pascasarjana dari luar Britania Raya dengan potensi akademik dan komitmen pada pelayanan masyarakat.

Beasiswa menanggung biaya kuliah penuh (university composition fee) dan tunjangan hidup, dengan tambahan dukungan untuk biaya dependen dan penelitian dalam kondisi tertentu.

Pendaftaran untuk tahun akademik 2027/8 sudah dibuka sejak 11 September 2026. Warga negara AS yang berdomisili di AS mengikuti ronde Oktober, sedangkan pelamar lain mengikuti ronde dengan tenggat 8 Desember 2026 atau 6 Januari 2027 tergantung program studi.`,
    organizerName: 'Gates Cambridge Trust, University of Cambridge',
    organizerUrl: 'https://www.gatescambridge.org/',
    levels: ['s2', 's3'],
    scope: 'internasional',
    country: 'Britania Raya',
    city: 'Cambridge',
    mode: 'offline',
    topics: ['beasiswa-luar-negeri', 'riset'],
    deadline: null,
    deadlineNote: 'Tenggat ronde internasional 8 Desember 2026 atau 6 Januari 2027, tergantung program studi',
    opensAt: '2026-09-11',
    eventStart: null,
    eventEnd: null,
    isFree: true,
    feeAmountIdr: null,
    fundingType: 'full',
    benefitsMd: `- Biaya kuliah penuh (university composition fee)
- Tunjangan biaya hidup
- Dukungan tambahan untuk biaya dependen dalam kondisi tertentu
- Komunitas dan program pengembangan kepemimpinan Gates Cambridge`,
    requirementsMd: `- Warga negara selain Britania Raya
- Melamar program pascasarjana di University of Cambridge
- Prestasi akademik tinggi
- Komitmen pada pelayanan masyarakat dan kepemimpinan
- Melengkapi bagian pendanaan Gates Cambridge dalam aplikasi admisi
- Dua surat rekomendasi akademik`,
    registrationUrl: 'https://www.gatescambridge.org/apply/',
    sourceUrl: 'https://www.gatescambridge.org/apply/timeline/',
    contactText: 'info@gatescambridge.org',
  },
];
