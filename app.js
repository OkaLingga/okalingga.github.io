const projects = [
  {id:'sinergi-bas',title:'Sinergi BAS',client:'Kementerian Keuangan',category:'Keuangan publik',image:29,stack:['.NET','Angular','PostgreSQL'],description:'Pengembangan aplikasi Sinergi BAS dengan backend .NET, frontend Angular, dan database PostgreSQL.',featured:true},
  {id:'proyeksi-tkd',title:'Proyeksi Transfer ke Daerah',client:'Aplikasi Proyeksi TKD',category:'Keuangan publik',image:28,stack:['Django','PostgreSQL','Time series'],description:'Aplikasi proyeksi TKD menggunakan metode ARIMA Automatic, Exponential Smoothing Holt-Winters, dan STL Decomposition.'},
  {id:'insentif-fiskal',title:'Insentif Fiskal',client:'Kementerian Keuangan',category:'Keuangan publik',image:20,stack:['Django','PostgreSQL'],description:'Pengembangan aplikasi Insentif Fiskal menggunakan framework Python Django dan PostgreSQL.'},
  {id:'erenggar',title:'Perencanaan dan Anggaran',client:'Kementerian Kesehatan',category:'Pemerintahan',image:22,stack:['CodeIgniter 4','MySQL'],description:'Pengembangan aplikasi e-Renggar. Pengalaman dalam CV mencakup modul DAK Fisik dan E-Performance.'},
  {id:'cms-pidsus',title:'CMS PIDSUS',client:'Kejaksaan Agung RI',category:'Pemerintahan',image:17,stack:['Yii2','PostgreSQL'],description:'Case Management System untuk pengelolaan data perkara pidana khusus dan pencetakan persuratan PIDSUS.'},
  {id:'inventory',title:'Inventory Management System',client:'PT Mitra Transaksi Indonesia (Yokke)',category:'Bisnis & perbankan',image:26,stack:['NestJS','Oracle'],description:'Pengembangan backend Inventory Management System menggunakan NestJS dengan database Oracle. Proyek dalam CV melalui PT Dutagriya Sarana pada Juni–September 2025.'},
  {id:'pajak-rokok',title:'Pelaporan Pajak Rokok',client:'Kementerian Keuangan',category:'Keuangan publik',image:21,stack:['Django','PostgreSQL'],description:'Aplikasi pelaporan pajak rokok menggunakan Django dan PostgreSQL. Portofolio juga mencakup aplikasi perhitungan pajak rokok.'},
  {id:'perlengkapan',title:'Manajemen Perlengkapan',client:'Kejaksaan Republik Indonesia',category:'Pemerintahan',image:19,stack:['Laravel 10','PostgreSQL'],description:'Pengembangan Sistem Informasi Manajemen Perlengkapan Kejaksaan Republik Indonesia menggunakan Laravel 10 dan PostgreSQL.'},
  {id:'sdg-emonev',title:'SDG eMonev',client:'JICA / Bappenas',category:'Pemerintahan',image:14,stack:['Spring Boot','MySQL'],description:'Pengembangan aplikasi SDG eMonev Bappenas pada proyek Japan International Cooperation Agency, menggunakan Spring Boot dan MySQL.'},
  {id:'pdrd',title:'Realisasi PDRD',client:'Kementerian Keuangan',category:'Keuangan publik',image:27,stack:['Django','PostgreSQL'],description:'Pengembangan aplikasi Realisasi Pajak Daerah dan Retribusi Daerah menggunakan Django dan PostgreSQL.'},
  {id:'eproc-timah',title:'e-Procurement PT Timah',client:'PT Anggada Duta Wisesa',category:'Bisnis & perbankan',image:23,stack:['CodeIgniter 3','PostgreSQL'],description:'Pengembangan aplikasi e-Procurement PT Timah melalui PT Anggada Duta Wisesa menggunakan CodeIgniter 3 dan PostgreSQL.'},
  {id:'rekonsiliasi-mandiri',title:'Pelaporan Transaksi & Rekonsiliasi',client:'CAR Department, Bank Mandiri',category:'Bisnis & perbankan',image:2,stack:['CodeIgniter','MySQL'],description:'Aplikasi pelaporan profil transaksi dan rekonsiliasi dengan fitur unggah data serta unduh rekap transaksi dan rekonsiliasi.'},
  {id:'siretra',title:'Sistem Rekon Elektronik Transfer',client:'DJPK, Kementerian Keuangan',category:'Keuangan publik',image:15,stack:['Spring Boot','MySQL'],description:'Pengembangan Sistem Rekon Elektronik Transfer (SiRETRA) menggunakan Spring Boot dan MySQL.'}
];

const grid = document.querySelector('#project-grid');
const status = document.querySelector('#project-status');
const dialog = document.querySelector('#project-dialog');
const dialogImage = document.querySelector('#dialog-image');
const imageStatus = document.querySelector('#image-status');
let selectedFilter = 'all';
let lastTrigger;

function stackItems(stack) {
  const fragment = document.createDocumentFragment();
  stack.forEach(label => { const span = document.createElement('span'); span.textContent = label; fragment.append(span); });
  return fragment;
}

function openProject(project, trigger) {
  lastTrigger = trigger;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-category').textContent = project.category;
  document.querySelector('#dialog-client').textContent = project.client;
  document.querySelector('#dialog-description').textContent = project.description;
  document.querySelector('#dialog-stack').replaceChildren(stackItems(project.stack));
  imageStatus.hidden = false;
  imageStatus.textContent = 'Memuat screenshot…';
  dialogImage.hidden = true;
  dialogImage.onload = () => { imageStatus.hidden = true; dialogImage.hidden = false; };
  dialogImage.onerror = () => { imageStatus.textContent = 'Screenshot tidak dapat dimuat. Tutup lalu buka kembali detail proyek untuk mencoba lagi.'; };
  dialogImage.alt = `Screenshot aplikasi ${project.title}`;
  dialogImage.src = `assets/projects/image${project.image}.webp`;
  dialog.showModal();
}

function renderProjects() {
  const visible = projects.filter(p => selectedFilter === 'all' || p.category === selectedFilter);
  grid.replaceChildren();
  status.textContent = `${visible.length} proyek ditampilkan${selectedFilter === 'all' ? '' : ` · ${selectedFilter}`}`;
  if (!visible.length) { const empty = document.createElement('p'); empty.className = 'empty-state'; empty.textContent = 'Belum ada proyek di bidang ini. Pilih Semua proyek untuk melihat portofolio lainnya.'; grid.append(empty); return; }
  visible.forEach(project => {
    const article = document.createElement('article');
    article.className = `project-card${project.featured ? ' featured' : ''}`;
    article.innerHTML = `<button type="button" class="project-image-button" aria-label="Lihat screenshot ${project.title}"><img src="assets/projects/image${project.image}.webp" width="1600" height="1000" alt="Tampilan aplikasi ${project.title}" loading="lazy"><span class="image-label">Lihat screenshot</span></button><div class="project-copy"><p class="project-meta"></p><h3></h3><p class="project-description"></p><div class="stack"></div><button type="button" class="project-detail">Detail proyek</button></div>`;
    article.querySelector('.project-meta').textContent = project.client;
    article.querySelector('h3').textContent = project.title;
    article.querySelector('.project-description').textContent = project.description;
    article.querySelector('.stack').append(stackItems(project.stack));
    article.querySelector('.project-detail').setAttribute('aria-label', `Detail proyek ${project.title}`);
    article.querySelectorAll('button').forEach(button => button.addEventListener('click', () => openProject(project, button)));
    grid.append(article);
  });
}

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  selectedFilter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  renderProjects();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => lastTrigger?.focus());
dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const controls = [...dialog.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')];
  const first = controls[0];
  const last = controls.at(-1);
  if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  }
});
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const header = document.querySelector('.site-header');
new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
}).observe(header);
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
document.querySelector('#year').textContent = new Date().getFullYear();
renderProjects();
