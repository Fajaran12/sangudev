const experiences = [
  {
    slug: 'pengelolaan-gedung',
    name: 'Pengelolaan Gedung',
    category: 'Facility Management',
    description: 'Referensi pengalaman pengelolaan fasilitas perkantoran.'
  },
  {
    slug: 'renovasi-facility-services',
    name: 'Renovasi & Facility Services',
    category: 'Renovasi & Facility Services',
    description: 'Referensi renovasi, housekeeping, dan engineering.',
    images: [
      { src: 'assets/images/renovasi-facility-01.jpeg', alt: 'Pekerjaan plafon dan perbaikan ruang kantor' },
      { src: 'assets/images/renovasi-facility-02.jpeg', alt: 'Pemasangan panel dinding pada interior ruang' },
      { src: 'assets/images/renovasi-facility-03.jpeg', alt: 'Pengerjaan plafon dan finishing ruangan' },
      { src: 'assets/images/renovasi-facility-04.jpeg', alt: 'Perbaikan plafon pada area perkantoran' },
      { src: 'assets/images/renovasi-facility-05.jpeg', alt: 'Pekerjaan instalasi di area plafon' },
      { src: 'assets/images/renovasi-facility-06.jpeg', alt: 'Pekerjaan perapian dinding dan plafon koridor' }
    ]
  },
  {
    slug: 'specialist-cleaning',
    name: 'Specialist Cleaning',
    category: 'Specialist Services',
    description: 'Referensi facade cleaning dan layanan kebersihan khusus.'
  }
];

const experienceApp = document.getElementById('experienceApp');
if (!experienceApp) throw new Error('Missing #experienceApp mount point.');

const selectedSlug = new URLSearchParams(window.location.search).get('experience');
const selectedExperience = experiences.find(experience => experience.slug === selectedSlug);

if (selectedExperience) {
  document.title = `${selectedExperience.name} | Pengalaman SANGU`;
} else {
  document.title = 'Pengalaman Tidak Ditemukan | SANGU';
}

experienceApp.innerHTML = `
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
      <a href="sangu-website-updated.html#services">Layanan</a>
      <a class="active" href="sangu-website-updated.html#projects">Portofolio</a>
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
    ${selectedExperience ? `
      <section class="hero services-page-hero experience-page-hero">
        <div class="hero-inner">
          <div class="eyebrow">${selectedExperience.category}</div>
          <h1>${selectedExperience.name}</h1>
          <p>${selectedExperience.description}</p>
          <div class="hero-actions">
            <a class="btn btn-green" href="#experienceGallery">Lihat dokumentasi <span>↓</span></a>
            <a class="btn btn-white" href="sangu-website-updated.html#projects">Semua Pengalaman</a>
          </div>
        </div>
      </section>
      <section class="section soft">
        <div class="service-detail-overview">
          <div>
            <div class="kicker">GAMBARAN PENGALAMAN</div>
            <h2>${selectedExperience.name}</h2>
            <p class="sub">${selectedExperience.description}</p>
          </div>
          <aside class="contact-card">
            <div class="kicker">INFORMASI PROYEK</div>
            <h3>Detail kegiatan akan dilengkapi</h3>
            <p>Informasi lebih rinci seperti lokasi, periode, dan ruang lingkup kegiatan akan dilengkapi setelah dikonfirmasi.</p>
          </aside>
        </div>
      </section>
      <section class="section" id="experienceGallery">
        <div class="section-head">
          <div>
            <div class="kicker">GALERI KEGIATAN</div>
            <h2>Dokumentasi Pengalaman</h2>
            <p class="sub">${selectedExperience.images ? 'Dokumentasi kegiatan renovasi dan facility services.' : 'Foto kegiatan untuk halaman ini akan ditambahkan setelah tersedia.'}</p>
          </div>
        </div>
        <div class="experience-gallery" aria-label="Galeri foto kegiatan">
          ${selectedExperience.images
            ? selectedExperience.images.map(image => `
              <figure class="experience-photo">
                <img src="${image.src}" alt="${image.alt}" loading="lazy">
              </figure>
            `).join('')
            : `
              <div class="experience-photo-placeholder" role="img" aria-label="Foto kegiatan akan ditambahkan">
                <span>Foto kegiatan<br>akan ditambahkan</span>
              </div>
              <div class="experience-photo-placeholder" role="img" aria-label="Foto kegiatan akan ditambahkan">
                <span>Foto kegiatan<br>akan ditambahkan</span>
              </div>
              <div class="experience-photo-placeholder" role="img" aria-label="Foto kegiatan akan ditambahkan">
                <span>Foto kegiatan<br>akan ditambahkan</span>
              </div>
            `}
        </div>
      </section>
      <section class="section">
        <a class="service-detail-link" href="sangu-website-updated.html#projects">← Kembali ke Pengalaman Kami</a>
      </section>
    ` : `
      <section class="section service-not-found">
        <div class="kicker">PENGALAMAN SANGU</div>
        <h1>Pengalaman tidak ditemukan</h1>
        <p class="sub">Silakan pilih pengalaman yang ingin dilihat dari halaman utama.</p>
        <a class="btn btn-navy" href="sangu-website-updated.html#projects">Pilih Pengalaman</a>
      </section>
    `}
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
