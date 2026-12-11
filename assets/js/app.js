const appMarkup = `
<div id="publicSite">
<div class="top"><span>PT Samudranayaka Grahaunggul (SANGU)</span><span>(021) 8241-8055 · info@samudranayaka.co.id · samudranayaka.co.id</span></div>
<header><a class="logo" href="#home"><img src="assets/images/logo-pt-samudranayaka-grahaunggul-sangu.png" alt="Logo PT Samudranayaka Grahaunggul (SANGU)"></a><button class="menu" id="menuBtn" aria-label="Buka navigasi">☰</button><nav id="nav"><a class="active" href="#home">Beranda</a><a href="#about">Tentang Kami</a><a href="#services">Layanan</a><a href="#projects">Portofolio</a><a href="#values">Keberlanjutan</a><a href="#career">Karier</a><a href="#articles">Artikel</a><a href="#faq">FAQ</a><a href="#contact">Hubungi Kami</a></nav><div class="nav-cta" style="display:flex;gap:8px;align-items:center"><a class="btn btn-line" href="#contact">Portal Pelanggan</a><a class="btn btn-navy" href="#contact">Minta Penawaran ↗</a></div></header>
<main id="home">
<section class="hero">
  <div class="hero-bg-img"><img src="assets/images/latar-belakang-skyline-distrik-bisnis-korporasi-sangu.jpg" alt="Latar belakang skyline distrik bisnis korporasi SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 48%;filter:brightness(100%) contrast(105%) saturate(100%);transform:scale(1.00);transform-origin:50% 48%;display:block;"></div>
  <div class="hero-bg-scrim"></div>
  <div class="hero-inner">
    <div class="eyebrow">PT SAMUDRANAYAKA GRAHAUNGGUL</div>
    <h1>Membangun Keunggulan Melalui <em>Layanan Terintegrasi.</em></h1>
    <p>SANGU hadir sebagai mitra layanan bisnis terintegrasi dengan pengalaman sejak 1990 dalam pengelolaan gedung, penyediaan tenaga kerja, serta pengadaan barang dan jasa.</p>
    <p>Kami terus mengembangkan kompetensi dan layanan untuk mendukung kebutuhan operasional serta menciptakan nilai tambah bagi mitra.</p>
    <div class="hero-actions"><a class="btn btn-green" href="#services">Jelajahi Layanan <span>→</span></a><a class="btn btn-white" href="#contact">Hubungi SANGU</a></div>
    <div class="hero-note">Mitra layanan untuk kebutuhan korporasi dan institusi</div>
  </div>
</section>
<div class="proof"><div class="proof-item"><b>Sejak 1990</b><small>Pengalaman dan kepercayaan</small></div><div class="proof-item"><b>Layanan Terintegrasi</b><small>Building Management & Business Services</small></div><div class="proof-item"><b>Mitra Korporasi</b><small>Pengalaman lintas sektor</small></div><div class="proof-item"><b>SDM Profesional</b><small>Kompeten dan berdedikasi</small></div></div>
<section class="section" id="about"><div class="about"><div class="about-photo"><img src="assets/images/gedung-perkantoran-modern-layanan-building-management-sa.jpg" alt="Gedung perkantoran modern layanan Building Management SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;"></div><div class="about-copy"><div class="kicker">Tentang SANGU</div><h3>Perusahaan Layanan Bisnis Terintegrasi</h3><p>PT Samudranayaka Grahaunggul (SANGU) mengembangkan layanan pengelolaan gedung, outsourcing, pengadaan barang dan jasa, serta bidang usaha pendukung lainnya. SANGU berkomitmen menghadirkan layanan yang berkualitas, efisien, dan bernilai tambah bagi pelanggan.</p><button class="btn btn-line" onclick="openModal('profile')">Kenali SANGU ↗</button></div><div class="vision"><h4>Visi Kami</h4><p>“Unggul, handal dan terpercaya sebagai perusahaan berbasis platform digital berorientasi pada pemberdayaan, kemitraan, layanan terbaik.”</p><h4>Misi Kami</h4><ol><li>Mewujudkan pemberdayaan masyarakat untuk kesejahteraan masyarakat Indonesia.</li><li>Menjadi mitra penting dan handal dalam pencapaian sasaran usaha pelanggan melalui platform digital.</li><li>Menyediakan layanan kebutuhan secara tepat, berkualitas dan kompetitif dengan standar pelayanan yang tulus dan responsif.</li></ol></div></div></section>
<section class="section soft" id="services"><div class="section-head"><div><div class="kicker">Kapabilitas SANGU</div><h2>Layanan Kami</h2><p class="sub">Pilih kategori layanan untuk melihat ruang lingkup dan solusi yang tersedia.</p></div><a class="btn btn-navy" href="#serviceGrid">Pilih Layanan</a></div><div class="filters" id="serviceFilters"><button class="filter active" data-filter="all">Semua Layanan</button><button class="filter" data-filter="core">Bisnis Utama</button><button class="filter" data-filter="special">Layanan Spesialis</button><button class="filter" data-filter="growth">Pengembangan Bisnis</button></div><div class="services" id="serviceGrid">
<article class="service" data-category="core">
  <div class="service-img-wrap">
    <img src="assets/images/gedung-perkantoran-modern-layanan-building-management-sa.jpg" alt="Layanan Building Management dan pengelolaan fasilitas gedung" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">▥</span><span class="kicker">01</span></div>
    <h3><a href="detail-layanan.html?service=building-management">Building Management</a></h3>
    <p>Pengelolaan gedung dan fasilitas, termasuk engineering, maintenance, housekeeping, customer service, security, parking, dan pest control.</p>
    <a class="text-btn" href="detail-layanan.html?service=building-management">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="core">
  <div class="service-img-wrap">
    <img src="assets/images/layanan-building-management-dan-pengelolaan-fasilitas-ge.jpg" alt="Tim profesional Outsourcing &amp; Manpower SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">♙</span><span class="kicker">02</span></div>
    <h3><a href="detail-layanan.html?service=outsourcing-manpower">Outsourcing &amp; Manpower</a></h3>
    <p>Penyediaan dan dukungan pengelolaan tenaga kerja untuk kebutuhan operasional pelanggan.</p>
    <a class="text-btn" href="detail-layanan.html?service=outsourcing-manpower">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="core">
  <div class="service-img-wrap">
    <img src="assets/images/tim-profesional-outsourcing-manpower-sangu.jpg" alt="Fasilitas pengadaan barang dan logistik korporasi SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">▤</span><span class="kicker">03</span></div>
    <h3><a href="detail-layanan.html?service=procurement-general-supply">Procurement &amp; General Supply</a></h3>
    <p>Pengadaan barang dan jasa untuk mendukung kebutuhan operasional dan proyek pelanggan.</p>
    <a class="text-btn" href="detail-layanan.html?service=procurement-general-supply">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="core">
  <div class="service-img-wrap">
    <img src="assets/images/fasilitas-pengadaan-barang-dan-logistik-korporasi-sangu.jpg" alt="Layanan konstruksi, renovasi, dan design &amp; build SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">⌂</span><span class="kicker">04</span></div>
    <h3><a href="detail-layanan.html?service=construction-services">Construction Services</a></h3>
    <p>Pekerjaan konstruksi, renovasi, design &amp; build, dan pengembangan fasilitas sesuai kompetensi dan perizinan.</p>
    <a class="text-btn" href="detail-layanan.html?service=construction-services">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="special">
  <div class="service-img-wrap">
    <img src="assets/images/gedung-perkantoran-modern-layanan-building-management-sa.jpg" alt="Layanan kebersihan khusus dan perawatan fasad gedung" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">✧</span><span class="kicker">05</span></div>
    <h3><a href="detail-layanan.html?service=specialist-cleaning">Specialist Cleaning</a></h3>
    <p>Facade cleaning, glass cleaning, general cleaning, pest control, dan fumigasi.</p>
    <a class="text-btn" href="detail-layanan.html?service=specialist-cleaning">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="special">
  <div class="service-img-wrap">
    <img src="assets/images/layanan-konstruksi-renovasi-dan-design-build-sangu.jpg" alt="Penyelenggaraan konferensi dan acara korporasi MICE" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">◇</span><span class="kicker">06</span></div>
    <h3><a href="detail-layanan.html?service=event-organizer-mice">Event Organizer &amp; MICE</a></h3>
    <p>Dukungan penyelenggaraan kegiatan korporasi, meeting, conference, dan exhibition.</p>
    <a class="text-btn" href="detail-layanan.html?service=event-organizer-mice">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="growth">
  <div class="service-img-wrap">
    <img src="assets/images/tim-profesional-outsourcing-manpower-sangu.jpg" alt="Kanal perdagangan digital dan distribusi produk SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">▣</span><span class="kicker">07</span></div>
    <h3><a href="detail-layanan.html?service=digital-commerce">Digital Commerce</a></h3>
    <p>Pengembangan kanal perdagangan digital dan distribusi produk untuk kebutuhan pelanggan.</p>
    <a class="text-btn" href="detail-layanan.html?service=digital-commerce">Lihat detail layanan →</a>
  </div>
</article>
<article class="service" data-category="growth">
  <div class="service-img-wrap">
    <img src="assets/images/layanan-konstruksi-renovasi-dan-design-build-sangu.jpg" alt="Solusi perangkat lunak dan sistem korporasi SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="service-top"><span class="service-icon">⌘</span><span class="kicker">08</span></div>
    <h3><a href="detail-layanan.html?service=software-solutions">Software Solutions</a></h3>
    <p>Solusi perangkat lunak melalui kerja sama distribusi dan reseller sesuai kemitraan produk.</p>
    <a class="text-btn" href="detail-layanan.html?service=software-solutions">Lihat detail layanan →</a>
  </div>
</article>
</div></section>
<section class="section" id="values"><div class="value-band"><div><div class="kicker" style="color:var(--green)">Budaya Perusahaan</div><h2>SANGU Transformation Values</h2><p>Nilai transformasi menjadi landasan dalam menyederhanakan proses, mengantisipasi kebutuhan, menggunakan keunggulan, dan mengutamakan kolaborasi.</p></div><div class="value-list"><div class="value-chip"><b>S</b> Sederhanakan Proses</div><div class="value-chip"><b>A</b> Antisipasi Keluhan</div><div class="value-chip"><b>N</b> Nafaskan Kebaikan</div><div class="value-chip"><b>G</b> Gunakan Keunggulan</div><div class="value-chip"><b>U</b> Utamakan Kolaborasi</div></div></div></section>
<section class="section soft" id="projects"><div class="section-head"><div><div class="kicker">Rekam Jejak</div><h2>Pengalaman Kami</h2><p class="sub">Referensi pengalaman dari company profile SANGU. Status dan izin publikasi setiap proyek perlu dikonfirmasi sebelum ditayangkan.</p></div><button class="btn btn-line" onclick="openModal('portfolio')">Lihat portofolio ↗</button></div><div class="projects">
<article class="project">
  <div class="project-img-wrap">
    <img src="assets/images/gedung-perkantoran-modern-layanan-building-management-sa.jpg" alt="Gedung perkantoran proyek pengelolaan fasilitas SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
  </div>
  <div>
    <h3><a class="project-title-link" href="detail-pengalaman.html?experience=pengelolaan-gedung">Pengelolaan Gedung</a></h3>
    <p>Referensi pengalaman pengelolaan fasilitas perkantoran.</p>
    <a class="project-detail-link" href="detail-pengalaman.html?experience=pengelolaan-gedung">Lihat pengalaman →</a>
  </div>
</article>
<article class="project">
  <div class="project-img-wrap">
    <img src="assets/images/fasilitas-pengadaan-barang-dan-logistik-korporasi-sangu.jpg" alt="Proyek renovasi interior dan engineering kantor SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
  </div>
  <div>
    <h3><a class="project-title-link" href="detail-pengalaman.html?experience=renovasi-facility-services">Renovasi &amp; Facility Services</a></h3>
    <p>Referensi renovasi, housekeeping, dan engineering.</p>
    <a class="project-detail-link" href="detail-pengalaman.html?experience=renovasi-facility-services">Lihat pengalaman →</a>
  </div>
</article>
<article class="project">
  <div class="project-img-wrap">
    <img src="assets/images/latar-belakang-skyline-distrik-bisnis-korporasi-sangu.jpg" alt="Layanan pembersihan fasad gedung bertingkat SANGU" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
  </div>
  <div>
    <h3><a class="project-title-link" href="detail-pengalaman.html?experience=specialist-cleaning">Specialist Cleaning</a></h3>
    <p>Referensi facade cleaning dan layanan kebersihan khusus.</p>
    <a class="project-detail-link" href="detail-pengalaman.html?experience=specialist-cleaning">Lihat pengalaman →</a>
  </div>
</article>
</div><div class="clients"><div class="client">BPJS Ketenagakerjaan</div><div class="client">Unilever</div><div class="client">Bank Indonesia</div><div class="client">Garuda Indonesia</div><div class="client">Direktorat Jenderal Pajak</div></div></section>
<section class="section"><div class="testimonial"><div><div class="kicker">Kemitraan</div><h2 style="font-size:28px">Membangun Kepercayaan Melalui Pelayanan</h2><p class="sub">SANGU mengutamakan hubungan kerja sama yang profesional, responsif, dan berkelanjutan.</p></div><div class="quote">“Setiap kebutuhan pelanggan menjadi perhatian kami. Kami berkomitmen memberikan pelayanan yang responsif dan menjaga kualitas layanan secara berkelanjutan.”<small>— Komitmen Pelayanan SANGU</small></div></div></section>
<section class="section soft" id="articles">
  <div class="section-head">
    <div><div class="kicker">Wawasan & Informasi</div><h2>Artikel SANGU</h2><p class="sub">Wawasan seputar pengelolaan gedung, sumber daya manusia, pengadaan, konstruksi, dan pengembangan layanan bisnis.</p></div>
    <span class="kicker">INSIGHT · KNOWLEDGE · UPDATE</span>
  </div>
  <div class="filters" id="articleFilters">
    <button class="filter active" data-article-filter="all">Semua Artikel</button>
    <button class="filter" data-article-filter="facility">Facility Management</button>
    <button class="filter" data-article-filter="people">People & HR</button>
    <button class="filter" data-article-filter="procurement">Procurement</button>
    <button class="filter" data-article-filter="business">Business</button>
  </div>
  <div class="services" id="articleGrid">
<article class="service article-card" data-article-category="facility">
  <div class="service-img-wrap">
    <img src="assets/images/gedung-perkantoran-modern-layanan-building-management-sa.jpg" alt="Ilustrasi artikel peran Building Management menjaga kinerja gedung" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="kicker">FACILITY MANAGEMENT</div>
    <h3>Peran Building Management dalam Menjaga Kinerja Gedung</h3>
    <p>Pengelolaan fasilitas yang terstruktur membantu menjaga keandalan operasional dan kenyamanan pengguna gedung.</p>
    <button class="text-btn" onclick="openArticle('building-management')">Baca artikel →</button>
  </div>
</article>
<article class="service article-card" data-article-category="people">
  <div class="service-img-wrap">
    <img src="assets/images/layanan-building-management-dan-pengelolaan-fasilitas-ge.jpg" alt="Ilustrasi artikel kompetensi sumber daya manusia profesional" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="kicker">PEOPLE &amp; HR</div>
    <h3>Membangun Layanan Profesional Melalui Kompetensi SDM</h3>
    <p>Kualitas layanan dimulai dari kompetensi, pembinaan, dan pemahaman terhadap kebutuhan pelanggan.</p>
    <button class="text-btn" onclick="openArticle('sdm-profesional')">Baca artikel →</button>
  </div>
</article>
<article class="service article-card" data-article-category="procurement">
  <div class="service-img-wrap">
    <img src="assets/images/tim-profesional-outsourcing-manpower-sangu.jpg" alt="Ilustrasi artikel pengadaan barang dan jasa efektif" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="kicker">PROCUREMENT</div>
    <h3>Pengadaan Barang dan Jasa yang Efektif dan Akuntabel</h3>
    <p>Perencanaan kebutuhan, ketepatan spesifikasi, dan evaluasi penyedia menjadi bagian penting proses pengadaan.</p>
    <button class="text-btn" onclick="openArticle('procurement-efektif')">Baca artikel →</button>
  </div>
</article>
<article class="service article-card" data-article-category="business">
  <div class="service-img-wrap">
    <img src="assets/images/layanan-konstruksi-renovasi-dan-design-build-sangu.jpg" alt="Ilustrasi artikel kemitraan strategis dan kolaborasi bisnis" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;filter:brightness(100%) contrast(100%) saturate(100%);transform:scale(1.00);transform-origin:50% 50%;display:block;">
    <div class="img-scrim" style="background:linear-gradient(0deg,rgba(16,44,70,0.25),transparent)"></div>
  </div>
  <div class="service-body">
    <div class="kicker">BUSINESS DEVELOPMENT</div>
    <h3>Kolaborasi sebagai Penggerak Pengembangan Bisnis</h3>
    <p>Kemitraan strategis membuka peluang pengembangan layanan dan penciptaan nilai tambah berkelanjutan.</p>
    <button class="text-btn" onclick="openArticle('kolaborasi-bisnis')">Baca artikel →</button>
  </div>
</article>
</div>
  <div class="contact-card" style="margin-top:20px;display:flex;justify-content:space-between;align-items:center;gap:15px;flex-wrap:wrap">
    <div><b style="color:var(--navy)">Punya topik yang ingin diketahui?</b><p style="margin:5px 0 0">Hubungi SANGU untuk informasi layanan dan peluang kolaborasi.</p></div>
    <a href="#contact" class="btn btn-navy">Hubungi Kami ↗</a>
  </div>
</section>
<section class="section" id="career">
  <div class="section-head">
    <div><div class="kicker">Bergabung Bersama SANGU</div><h2>Kembangkan Karier dan Potensi Anda</h2><p class="sub">Kami membuka ruang bagi talenta yang profesional, berintegritas, dan berorientasi pada pelayanan untuk tumbuh bersama SANGU.</p></div>
    <span class="kicker">PEOPLE & CULTURE</span>
  </div>
  <div class="value-band" style="margin-bottom:22px">
    <div><div class="kicker" style="color:var(--green)">Karier di SANGU</div><h2>Talenta Hebat, Layanan Berkualitas.</h2><p>Kenali bidang pekerjaan yang relevan dengan layanan SANGU. Informasi lowongan aktif akan diumumkan melalui kanal resmi perusahaan.</p></div>
    <div class="value-list">
      <div class="value-chip"><b>01</b> Operasional Gedung</div>
      <div class="value-chip"><b>02</b> Engineering & Maintenance</div>
      <div class="value-chip"><b>03</b> Housekeeping & Cleaning</div>
      <div class="value-chip"><b>04</b> Administrasi & Layanan</div>
      <div class="value-chip"><b>05</b> Procurement & Project</div>
      <div class="value-chip"><b>06</b> Business Development</div>
    </div>
  </div>
  <div class="contact">
    <div class="contact-card">
      <h3>Proses Rekrutmen</h3>
      <p><b>1. Kirim profil</b><br>Lengkapi data diri dan informasi pengalaman.</p>
      <p><b>2. Seleksi administrasi</b><br>Tim terkait meninjau kesesuaian kualifikasi dengan kebutuhan.</p>
      <p><b>3. Tahapan seleksi</b><br>Kandidat yang sesuai akan dihubungi melalui kontak yang dicantumkan.</p>
    </div>
    <form class="form-card" id="careerForm">
      <h3>Form Minat Karier</h3>
      <p class="sub">WhatsApp akan terbuka dengan pesan yang sudah disiapkan untuk Anda tinjau dan kirim.</p>
      <div class="formgrid">
        <div class="field"><label>Nama lengkap *</label><input required name="candidate" placeholder="Nama sesuai identitas"></div>
        <div class="field"><label>Email *</label><input required type="email" name="candidateEmail" placeholder="nama@email.com"></div>
        <div class="field"><label>Nomor telepon *</label><input required name="candidatePhone" placeholder="Nomor aktif"></div>
        <div class="field"><label>Bidang minat *</label><select required name="careerArea"><option value="">Pilih bidang</option><option>Operasional Gedung</option><option>Engineering & Maintenance</option><option>Housekeeping & Cleaning</option><option>Administrasi & Layanan</option><option>Procurement & Project</option><option>Business Development</option><option>Lainnya</option></select></div>
        <div class="field full"><label>Ringkasan pengalaman / kualifikasi</label><textarea name="experience" placeholder="Ceritakan pengalaman dan kompetensi Anda"></textarea></div>
        <div class="field full"><label>Link CV / portofolio (opsional)</label><input name="cvlink" type="url" placeholder="https://..."></div>
        <div class="field full"><button class="btn btn-green" type="submit">Kirim Minat Karier →</button></div>
      </div>
      <div class="success" id="careerSuccess" aria-live="polite"></div>
    </form>
  </div>
</section>
<section class="section soft" id="faq"><div class="section-head"><div><div class="kicker">Informasi</div><h2>Pertanyaan Umum</h2><p class="sub">Informasi awal mengenai layanan dan kerja sama dengan SANGU.</p></div></div><div class="faq">
<div class="faq-item"><button class="faq-q">Apa saja layanan yang disediakan SANGU?<span class="plus">＋</span></button><div class="faq-a">Layanan yang ditampilkan meliputi Building Management, Outsourcing &amp; Manpower, Procurement, Construction, Specialist Cleaning, Event Organizer &amp; MICE, Digital Commerce, dan Software Solutions.</div></div>
<div class="faq-item"><button class="faq-q">Bagaimana cara meminta penawaran?<span class="plus">＋</span></button><div class="faq-a">Isi formulir kontak pada website dengan informasi perusahaan, layanan yang dibutuhkan, lokasi, dan ringkasan kebutuhan. Pada versi produksi, formulir akan diteruskan ke tim Business Development.</div></div>
<div class="faq-item"><button class="faq-q">Apakah SANGU melayani kebutuhan di luar Jakarta?<span class="plus">＋</span></button><div class="faq-a">Cakupan wilayah layanan perlu dikonfirmasi berdasarkan jenis pekerjaan, kebutuhan pelanggan, dan kesiapan operasional.</div></div>
</div></section>
<section class="section" id="contact"><div class="section-head"><div><div class="kicker">Hubungi Kami</div><h2>Diskusikan Kebutuhan Bisnis Anda</h2><p class="sub">Sampaikan kebutuhan layanan Anda kepada tim SANGU.</p></div></div><div class="contact"><div class="contact-card"><h3>PT Samudranayaka Grahaunggul</h3><p><b>Kantor Pusat</b><br>Jl. Tangkas Baru No. 1, Komplek Polri Gatot Subroto, Jakarta 12930</p><p><b>Kantor Operasional</b><br>Jl. Raya Jatiasih No. 55, RT 003 RW 04, Jatiasih, Kota Bekasi, Jawa Barat</p><p><b>Telepon</b><br>+62-21-8241-8055</p><p><b>Email</b><br>info@samudranayaka.co.id</p><p><b>Website</b><br>samudranayaka.co.id</p></div><form class="form-card" id="inquiryForm"><h3>Form Permintaan Penawaran</h3><p class="sub">WhatsApp akan terbuka dengan pesan yang sudah disiapkan untuk Anda tinjau dan kirim.</p><div class="formgrid"><div class="field"><label>Nama PIC *</label><input required name="pic" placeholder="Nama lengkap"></div><div class="field"><label>Nama Perusahaan *</label><input required name="company" placeholder="Nama perusahaan"></div><div class="field"><label>Email *</label><input required type="email" name="email" placeholder="nama@perusahaan.com"></div><div class="field"><label>Nomor Telepon</label><input name="phone" placeholder="Nomor yang dapat dihubungi"></div><div class="field full"><label>Layanan yang dibutuhkan *</label><select required name="service"><option value="">Pilih layanan</option><option>Building Management</option><option>Outsourcing & Manpower</option><option>Procurement & General Supply</option><option>Construction Services</option><option>Specialist Cleaning</option><option>Event Organizer & MICE</option><option>Digital Commerce / Software</option></select></div><div class="field full"><label>Deskripsi kebutuhan</label><textarea name="details" placeholder="Ceritakan kebutuhan dan lokasi pekerjaan"></textarea></div><div class="field full"><button class="btn btn-green" type="submit">Kirim Permintaan →</button></div></div><div class="success" id="formSuccess" aria-live="polite"></div></form></div></section>
<section class="section" style="padding-top:0"><div class="cta"><div><h2>Mari Bangun Kolaborasi Bersama SANGU</h2><p>Hubungi kami untuk mendiskusikan kebutuhan operasional dan peluang kerja sama.</p></div><a href="#contact" class="btn btn-green">Mulai Diskusi ↗</a></div></section>
</main>
<footer><div class="footgrid"><div><img class="foot-logo" src="assets/images/logo-pt-samudranayaka-grahaunggul-sangu.png" alt="SANGU"><p>PT Samudranayaka Grahaunggul<br>Solusi terintegrasi untuk kebutuhan bisnis dan operasional.</p></div><div><h4>Perusahaan</h4><a href="#about">Tentang Kami</a><br><a href="#values">Nilai Perusahaan</a><br><a href="#projects">Portofolio</a><br><a href="#career">Karier</a><br><a href="#articles">Artikel</a></div><div><h4>Layanan</h4><a href="#services">Building Management</a><br><a href="#services">Outsourcing</a><br><a href="#services">Procurement</a><br><a href="#services">Construction</a></div><div><h4>Kontak</h4><p>Jakarta & Bekasi<br>+62-21-8241-8055<br>samudranayaka.co.id</p></div></div><div class="footbottom"><span>© PT Samudranayaka Grahaunggul. Hak cipta dilindungi.</span><a href="#" onclick="showAdmin();return false">Portal Admin ↗</a></div></footer>
</div>
<div class="modal-back" id="articleBack" onclick="if(event.target===this)closeArticle()"><div class="modal"><button class="close" onclick="closeArticle()">×</button><div class="kicker" id="articleCategory">ARTIKEL SANGU</div><h3 id="articleTitle">Artikel</h3><div id="articleContent"></div><p class="kicker" style="margin-top:18px">Artikel informatif · SANGU</p></div></div>
<div class="modal-back" id="modalBack" onclick="if(event.target===this)closeModal()"><div class="modal"><button class="close" onclick="closeModal()">×</button><div class="kicker">SANGU SERVICES</div><h3 id="modalTitle">Detail Layanan</h3><div id="modalBody"></div><a href="#contact" class="btn btn-green" onclick="closeModal()">Diskusikan Kebutuhan ↗</a></div></div>
<div class="admin-view" id="adminView"><div class="admin-shell"><aside class="sidebar"><img src="assets/images/logo-pt-samudranayaka-grahaunggul-sangu.png" alt="SANGU"><div class="side-caption">WORKSPACE</div><button class="side-link active" data-admin="overview">Dashboard</button><button class="side-link" data-admin="inquiries">Permintaan Penawaran</button><div class="side-caption">NAVIGASI</div><button class="side-link" onclick="hideAdmin()">← Kembali ke Website</button></aside><main class="admin-main"><div class="admin-head"><div><div class="kicker">SANGU MANAGEMENT</div><h1 id="adminTitle">Dashboard Admin</h1><p>Antarmuka pengelolaan website SANGU</p></div><button class="btn btn-navy" onclick="hideAdmin()">Lihat Website ↗</button></div><div class="admin-section active" id="admin-overview"><div class="metrics"><div class="metric"><small>Permintaan Penawaran</small><strong id="inquiryCount">0</strong><em>Dari formulir website</em></div><div class="metric"><small>Layanan</small><strong>8</strong><em>Kategori layanan</em></div><div class="metric"><small>Portofolio</small><strong>3</strong><em>Referensi proyek</em></div><div class="metric"><small>Artikel</small><strong>4</strong><em>Artikel terbit</em></div></div></div><div class="admin-section" id="admin-inquiries"><div class="panel"><h3>Permintaan Penawaran</h3><div class="table-wrap"><table class="admin-table"><thead><tr><th>PIC</th><th>Perusahaan</th><th>Email</th><th>Layanan</th></tr></thead><tbody id="allInquiries"><tr><td colspan="4">Belum ada data.</td></tr></tbody></table></div></div></div></main></div></div>
`;

const appRoot = document.getElementById('app');
if (!appRoot) throw new Error('Missing #app mount point.');
appRoot.innerHTML = appMarkup;

const articleData={"building-management":["FACILITY MANAGEMENT","Peran Building Management dalam Menjaga Kinerja Gedung","Building Management berperan mengoordinasikan pemeliharaan fasilitas, layanan kebersihan, keamanan, dan dukungan operasional gedung. Pendekatan yang terencana membantu menjaga fungsi fasilitas, kenyamanan pengguna, serta kesinambungan operasional. Setiap gedung memiliki karakteristik dan kebutuhan yang berbeda sehingga ruang lingkup layanan perlu disesuaikan dengan kondisi aset dan kebutuhan pemilik gedung."],"sdm-profesional":["PEOPLE & HR","Membangun Layanan Profesional Melalui Kompetensi SDM","Sumber daya manusia merupakan bagian penting dalam penyelenggaraan layanan. Pembekalan kompetensi, pengarahan kerja, pemahaman prosedur, dan evaluasi kinerja membantu memastikan layanan berjalan sesuai kebutuhan pelanggan. Pengembangan SDM juga perlu memperhatikan komunikasi, disiplin, keselamatan, dan budaya pelayanan."],"procurement-efektif":["PROCUREMENT","Pengadaan Barang dan Jasa yang Efektif dan Akuntabel","Proses pengadaan yang baik dimulai dari identifikasi kebutuhan dan penyusunan spesifikasi yang jelas. Tahapan berikutnya mencakup evaluasi kesesuaian penyedia, ketepatan waktu, kualitas barang atau jasa, serta dokumentasi proses. Transparansi dan pengendalian menjadi unsur penting untuk menjaga akuntabilitas pengadaan."],"kolaborasi-bisnis":["BUSINESS DEVELOPMENT","Kolaborasi sebagai Penggerak Pengembangan Bisnis","Kemitraan strategis dapat memperluas kapabilitas layanan dan membuka peluang pasar. Kolaborasi yang sehat dibangun melalui pemahaman kebutuhan mitra, pembagian peran yang jelas, komunikasi, serta komitmen terhadap kualitas dan hasil kerja."]};
const servicesInfo={"profile":["Tentang SANGU","PT Samudranayaka Grahaunggul (SANGU) didirikan pada tahun 1990. Company profile memaparkan perkembangan layanan Building Management, Outsourcing, Pengadaan Barang dan Jasa, serta pengembangan bidang konstruksi dan layanan lainnya."],"portfolio":["Portofolio SANGU","Company profile memuat referensi pengalaman antara lain BPJS Ketenagakerjaan, Unilever, Bank Indonesia, Garuda Indonesia, Direktorat Jenderal Pajak, dan ExxonMobil. Nama, foto, serta status publikasi harus memperoleh verifikasi dan persetujuan."],"building":["Building Management","Lingkup layanan dalam company profile mencakup Engineering & Maintenance, Housekeeping & General Cleaning, Customer Service, Layanan Butler, Security Service, Parking Management, serta Pest Control & Desinfektan."],"manpower":["Outsourcing & Manpower","Penyediaan dan dukungan pengelolaan tenaga kerja untuk kebutuhan operasional pelanggan. Detail jenis jabatan, cakupan wilayah, dan ketentuan layanan dikonfirmasi berdasarkan kebutuhan proyek."],"procurement":["Procurement & General Supply","Pengadaan barang dan jasa untuk kebutuhan operasional, perlengkapan, equipment, chemical, consumable, dan kebutuhan proyek sesuai ruang lingkup dan spesifikasi pelanggan."],"construction":["Construction Services","Layanan konstruksi dan renovasi, termasuk pekerjaan design & build sesuai kompetensi, klasifikasi, dan perizinan perusahaan yang berlaku."],"cleaning":["Specialist Cleaning","Layanan facade cleaning, glass cleaning, general cleaning, pest control, fumigasi, dan pekerjaan kebersihan khusus berdasarkan kebutuhan lokasi."],"event":["Event Organizer & MICE","Dukungan perencanaan dan pelaksanaan kegiatan korporasi, meeting, conference, exhibition, dan kegiatan perusahaan lainnya."],"digital":["Digital Commerce","Pengembangan kanal perdagangan digital dan distribusi produk. Katalog, metode transaksi, dan daftar produk akan disesuaikan dengan kesiapan operasional SANGU."],"software":["Software Solutions","Penyediaan solusi software melalui kerja sama reseller atau distributor. Produk dan status kemitraan ditampilkan setelah dikonfirmasi."]};
function openArticle(id){const a=articleData[id];if(!a)return;document.getElementById('articleCategory').textContent=a[0];document.getElementById('articleTitle').textContent=a[1];document.getElementById('articleContent').innerHTML='<p>'+a[2]+'</p>';document.getElementById('articleBack').classList.add('show')}
function closeArticle(){document.getElementById('articleBack').classList.remove('show')}
document.querySelectorAll('[data-article-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-article-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.article-card').forEach(c=>c.style.display=(b.dataset.articleFilter==='all'||c.dataset.articleCategory===b.dataset.articleFilter)?'':'none')}));
function openModal(key){const d=servicesInfo[key]||['Informasi SANGU','Informasi lebih lanjut dapat diperoleh melalui tim SANGU.'];document.getElementById('modalTitle').textContent=d[0];document.getElementById('modalBody').innerHTML='<p>'+d[1]+'</p>';document.getElementById('modalBack').classList.add('show')}
function closeModal(){document.getElementById('modalBack').classList.remove('show')}
const mainNav = document.getElementById('nav');
const mainNavLinks = [...mainNav.querySelectorAll('a[href^="#"]')];
const navIndicator = document.createElement('span');
navIndicator.className = 'nav-indicator';
navIndicator.setAttribute('aria-hidden', 'true');
mainNav.append(navIndicator);

function positionNavIndicator(link) {
  if (!link.offsetWidth) return;
  const verticalOffset = window.matchMedia('(max-width: 740px)').matches
    ? link.offsetTop + link.offsetHeight - 3
    : 0;
  navIndicator.style.width = `${link.offsetWidth}px`;
  navIndicator.style.transform = `translate(${link.offsetLeft}px, ${verticalOffset}px)`;
}

function setActiveNavLink(link) {
  mainNavLinks.forEach(item => item.classList.toggle('active', item === link));
  positionNavIndicator(link);
}

function syncActiveNavLink() {
  const currentLink = mainNavLinks.find(link => link.hash === window.location.hash) || mainNavLinks[0];
  setActiveNavLink(currentLink);
}

document.getElementById('menuBtn').addEventListener('click', () => {
  mainNav.classList.toggle('open');
  const activeLink = mainNavLinks.find(link => link.classList.contains('active'));
  if (activeLink) positionNavIndicator(activeLink);
});
mainNavLinks.forEach(link => link.addEventListener('click', () => {
  setActiveNavLink(link);
  mainNav.classList.remove('open');
}));
window.addEventListener('hashchange', syncActiveNavLink);
window.addEventListener('resize', () => {
  const activeLink = mainNavLinks.find(link => link.classList.contains('active'));
  if (activeLink && activeLink.offsetWidth) positionNavIndicator(activeLink);
});
syncActiveNavLink();
document.querySelectorAll('#serviceFilters .filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('#serviceFilters .filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#serviceGrid .service').forEach(c=>c.style.display=(b.dataset.filter==='all'||c.dataset.category===b.dataset.filter)?'':'none')}));
const whatsappNumber = '628212455488';
function openWhatsAppDraft(form, feedback, subject, fields) {
  const formData = new FormData(form);
  const message = [
    `Halo SANGU, saya ingin ${subject}.`,
    '',
    ...fields.map(([name, label]) => {
      const value = String(formData.get(name) || '').trim() || 'Tidak diisi';
      return `${label}: ${value}`;
    })
  ].join('\n');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  const fallbackLink = document.createElement('a');
  fallbackLink.href = whatsappUrl;
  fallbackLink.target = '_blank';
  fallbackLink.rel = 'noopener noreferrer';
  fallbackLink.className = 'text-btn';
  fallbackLink.textContent = 'Buka WhatsApp';
  feedback.replaceChildren(
    document.createTextNode('Pesan sudah disiapkan. Tinjau lalu tekan Kirim di WhatsApp. Jika WhatsApp tidak terbuka, '),
    fallbackLink,
    document.createTextNode('.')
  );
  feedback.style.display = 'block';
}

document.getElementById('careerForm').addEventListener('submit', event => {
  event.preventDefault();
  openWhatsAppDraft(
    event.currentTarget,
    document.getElementById('careerSuccess'),
    'mengajukan minat karier',
    [
      ['candidate', 'Nama lengkap'],
      ['candidateEmail', 'Email'],
      ['candidatePhone', 'Nomor telepon'],
      ['careerArea', 'Bidang minat'],
      ['experience', 'Ringkasan pengalaman / kualifikasi'],
      ['cvlink', 'Link CV / portofolio']
    ]
  );
});
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
const inquiries=[];
document.getElementById('inquiryForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  inquiries.unshift({
    pic: formData.get('pic'),
    company: formData.get('company'),
    email: formData.get('email'),
    service: formData.get('service')
  });
  document.getElementById('inquiryCount').textContent = inquiries.length;
  document.getElementById('allInquiries').replaceChildren(...inquiries.map(inquiry => {
    const row = document.createElement('tr');
    [inquiry.pic, inquiry.company, inquiry.email, inquiry.service].forEach(value => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    return row;
  }));
  openWhatsAppDraft(
    form,
    document.getElementById('formSuccess'),
    'meminta penawaran',
    [
      ['pic', 'Nama PIC'],
      ['company', 'Nama perusahaan'],
      ['email', 'Email'],
      ['phone', 'Nomor telepon'],
      ['service', 'Layanan yang dibutuhkan'],
      ['details', 'Deskripsi kebutuhan']
    ]
  );
});
function showAdmin(){document.getElementById('publicSite').style.display='none';document.getElementById('adminView').style.display='block';window.scrollTo(0,0)}
function hideAdmin(){document.getElementById('adminView').style.display='none';document.getElementById('publicSite').style.display='block';window.scrollTo(0,0)}
document.querySelectorAll('.side-link[data-admin]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.admin-section').forEach(x=>x.classList.remove('active'));document.getElementById('admin-'+b.dataset.admin).classList.add('active');document.querySelectorAll('.side-link[data-admin]').forEach(x=>x.classList.toggle('active',x===b))}));
