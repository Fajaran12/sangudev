const services = [
  {
    slug: 'building-management',
    name: 'Building Management',
    category: 'Facility Management',
    description: 'Pengelolaan gedung dan fasilitas yang mencakup engineering dan maintenance, housekeeping dan general cleaning, customer service, layanan butler, security, parking management, serta pest control dan disinfeksi.'
  },
  {
    slug: 'outsourcing-manpower',
    name: 'Outsourcing & Manpower',
    category: 'People & Operations',
    description: 'Penyediaan dan dukungan pengelolaan tenaga kerja untuk kebutuhan operasional pelanggan. Jenis jabatan, cakupan wilayah, dan ketentuan layanan disesuaikan dengan kebutuhan proyek.'
  },
  {
    slug: 'procurement-general-supply',
    name: 'Procurement & General Supply',
    category: 'Procurement',
    description: 'Pengadaan barang dan jasa untuk kebutuhan operasional dan proyek, termasuk perlengkapan, equipment, chemical, dan consumable sesuai ruang lingkup dan spesifikasi pelanggan.'
  },
  {
    slug: 'construction-services',
    name: 'Construction Services',
    category: 'Construction',
    description: 'Layanan konstruksi dan renovasi, termasuk pekerjaan design & build sesuai kompetensi, klasifikasi, perizinan, dan kebutuhan proyek yang berlaku.'
  },
  {
    slug: 'specialist-cleaning',
    name: 'Specialist Cleaning',
    category: 'Specialist Services',
    description: 'Layanan facade cleaning, glass cleaning, general cleaning, pest control, fumigasi, dan pekerjaan kebersihan khusus berdasarkan kebutuhan lokasi.'
  },
  {
    slug: 'event-organizer-mice',
    name: 'Event Organizer & MICE',
    category: 'Events & MICE',
    description: 'Dukungan perencanaan dan pelaksanaan kegiatan korporasi seperti meeting, conference, exhibition, dan acara perusahaan lainnya.'
  },
  {
    slug: 'digital-commerce',
    name: 'Digital Commerce',
    category: 'Digital Business',
    description: 'Pengembangan kanal perdagangan digital dan distribusi produk. Katalog, metode transaksi, dan daftar produk disesuaikan dengan kesiapan operasional SANGU.'
  },
  {
    slug: 'software-solutions',
    name: 'Software Solutions',
    category: 'Digital Business',
    description: 'Solusi perangkat lunak melalui kerja sama reseller atau distributor. Produk dan status kemitraan ditampilkan setelah dikonfirmasi.'
  }
];

const servicesApp = document.getElementById('servicesApp');
if (!servicesApp) throw new Error('Missing #servicesApp mount point.');

const selectedSlug = new URLSearchParams(window.location.search).get('service');
const selectedService = services.find(service => service.slug === selectedSlug);

if (selectedSlug && !selectedService) {
  document.title = 'Layanan Tidak Ditemukan | SANGU';
  servicesApp.innerHTML = `
    <main class="section service-not-found">
      <div class="kicker">LAYANAN SANGU</div>
      <h1>Layanan tidak ditemukan</h1>
      <p class="sub">Layanan yang dipilih tidak tersedia. Silakan pilih layanan dari halaman utama.</p>
      <a class="btn btn-navy" href="sangu-website-updated.html#services">Pilih Layanan</a>
    </main>
  `;
} else if (selectedService) {
  document.title = `${selectedService.name} | Layanan SANGU`;
  servicesApp.innerHTML = `
    <div class="top">
      <span>PT Samudranayaka Grahaunggul (SANGU)</span>
      <span>(021) 8241-8055 · info@samudranayaka.co.id · samudranayaka.co.id</span>
    </div>
    <header>
      <a class="logo" href="sangu-website-updated.html#home">
        <img src="assets/images/logo-pt-samudranayaka-grahaunggul-sangu.png" alt="Logo PT Samudranayaka Grahaunggul (SANGU)">
      </a>
      <button class="menu" id="menuBtn" aria-label="Buka navigasi">☰</button>
      <nav id="nav">
        <a href="sangu-website-updated.html#home">Beranda</a>
        <a href="sangu-website-updated.html#about">Tentang Kami</a>
        <a class="active" href="sangu-website-updated.html#services">Layanan</a>
        <a href="sangu-website-updated.html#projects">Portofolio</a>
        <a href="sangu-website-updated.html#values">Keberlanjutan</a>
        <a href="sangu-website-updated.html#career">Karier</a>
        <a href="sangu-website-updated.html#articles">Artikel</a>
        <a href="sangu-website-updated.html#faq">FAQ</a>
        <a href="sangu-website-updated.html#contact">Hubungi Kami</a>
      </nav>
      <div class="nav-cta" style="display:flex;gap:8px;align-items:center">
        <a class="btn btn-line" href="sangu-website-updated.html#contact">Portal Pelanggan</a>
        <a class="btn btn-navy" href="sangu-website-updated.html#contact">Minta Penawaran ↗</a>
      </div>
    </header>
    <main>
      <section class="hero services-page-hero">
        <div class="hero-inner">
          <div class="eyebrow">${selectedService.category}</div>
          <h1>${selectedService.name}</h1>
          <p>Pelajari gambaran layanan ${selectedService.name} dan hubungi tim SANGU untuk mendiskusikan kebutuhan Anda.</p>
          <div class="hero-actions">
            <a class="btn btn-green" href="#serviceScope">Detail Layanan <span>↓</span></a>
            <a class="btn btn-white" href="sangu-website-updated.html#contact">Konsultasikan Kebutuhan</a>
          </div>
        </div>
      </section>
      <section class="section soft" id="serviceScope">
        <div class="service-detail-overview">
          <div>
            <div class="kicker">GAMBARAN LAYANAN</div>
            <h2>${selectedService.name}</h2>
            <p class="sub">${selectedService.description}</p>
          </div>
          <aside class="contact-card">
            <div class="kicker">RUANG LINGKUP</div>
            <h3>Layanan yang menyesuaikan kebutuhan</h3>
            <p>Ruang lingkup, proses, dan rincian pelaksanaan layanan ini akan dikembangkan lebih lanjut sesuai kebutuhan pelanggan dan proyek.</p>
            <a class="btn btn-navy" href="sangu-website-updated.html#contact">Diskusikan Layanan</a>
          </aside>
        </div>
      </section>
      <section class="section">
        <a class="service-detail-link" href="sangu-website-updated.html#services">← Kembali ke Semua Layanan</a>
      </section>
    </main>
    <footer>
      <div class="footgrid">
        <div>
          <img class="foot-logo" src="assets/images/logo-pt-samudranayaka-grahaunggul-sangu.png" alt="SANGU">
          <p>PT Samudranayaka Grahaunggul<br>Solusi terintegrasi untuk kebutuhan bisnis dan operasional.</p>
        </div>
        <div><h4>Perusahaan</h4><a href="sangu-website-updated.html#about">Tentang Kami</a><br><a href="sangu-website-updated.html#projects">Portofolio</a><br><a href="sangu-website-updated.html#career">Karier</a></div>
        <div><h4>Layanan</h4><a href="sangu-website-updated.html#services">Lihat Semua Layanan</a></div>
        <div><h4>Kontak</h4><p>Jakarta & Bekasi<br>+62-21-8241-8055<br>samudranayaka.co.id</p></div>
      </div>
      <div class="footbottom">
        <span>© PT Samudranayaka Grahaunggul. Hak cipta dilindungi.</span>
        <a href="sangu-website-updated.html#home">Kembali ke Beranda</a>
      </div>
    </footer>
  `;
} else {
  document.title = 'Pilih Layanan | SANGU';
  servicesApp.innerHTML = `
    <main class="section service-not-found">
      <div class="kicker">PILIH LAYANAN</div>
      <h1>Pilih layanan yang ingin Anda lihat</h1>
      <p class="sub">Silakan pilih layanan dari halaman utama SANGU.</p>
      <a class="btn btn-navy" href="sangu-website-updated.html#services">Pilih Layanan</a>
    </main>
  `;
}

const mainNav = document.getElementById('nav');
if (mainNav) {
  const mainNavLinks = [...mainNav.querySelectorAll('a')];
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

  document.getElementById('menuBtn').addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const activeLink = mainNavLinks.find(link => link.classList.contains('active'));
    if (activeLink) positionNavIndicator(activeLink);
  });
  mainNavLinks.forEach(link => link.addEventListener('click', () => {
    setActiveNavLink(link);
    mainNav.classList.remove('open');
  }));
  window.addEventListener('resize', () => {
    const activeLink = mainNavLinks.find(link => link.classList.contains('active'));
    if (activeLink) positionNavIndicator(activeLink);
  });
  setActiveNavLink(mainNavLinks.find(link => link.classList.contains('active')));
}
