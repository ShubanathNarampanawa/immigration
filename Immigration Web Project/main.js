/* ============================================
   APEX-TRUST-ARDENT IMMIGRATION INC
   Main JavaScript - main.js
   ============================================ */

// ---- LOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

// ---- THEME TOGGLE ----
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = saved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
})();

// ---- MOBILE MENU ----
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.toggle('open');
}

// ---- NAVBAR SCROLL ----
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  const scrollTop = document.getElementById('scrollTop');
  if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 300);
});

// ---- SCROLL TO TOP ----
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---- COUNTER ANIMATION ----
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); heroObserver.disconnect(); } });
}, { threshold: 0.3 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ---- SEARCH ----
const searchData = [
  { title: 'Express Entry – Canada PR', url: 'canada.html#express-entry', icon: 'fa-passport' },
  { title: 'Provincial Nominee Program', url: 'canada.html#provincial', icon: 'fa-map-location-dot' },
  { title: 'Student Visa – Canada', url: 'canada.html#student', icon: 'fa-graduation-cap' },
  { title: 'Family Sponsorship', url: 'canada.html#family', icon: 'fa-house-chimney-user' },
  { title: 'Australia Skilled Migration', url: 'other-countries.html#australia', icon: 'fa-globe' },
  { title: 'UK Skilled Worker Visa', url: 'other-countries.html#uk', icon: 'fa-briefcase' },
  { title: 'New Zealand Visa', url: 'other-countries.html#newzealand', icon: 'fa-leaf' },
  { title: 'USA H-1B & F-1 Visa', url: 'other-countries.html#usa', icon: 'fa-star' },
  { title: 'Europe Visa Programs', url: 'other-countries.html#europe', icon: 'fa-euro-sign' },
  { title: 'Immigration Appeals', url: 'legal.html', icon: 'fa-scale-balanced' },
  { title: 'Visa Refusal Support', url: 'legal.html', icon: 'fa-ban' },
  { title: 'Refugee Law Services', url: 'legal.html', icon: 'fa-shield-halved' },
  { title: 'Book a Consultation', url: 'consultation.html', icon: 'fa-calendar-check' },
  { title: 'Scholarship Programs', url: 'other-countries.html', icon: 'fa-medal' },
  { title: 'Nurse Migration – UK/Canada', url: 'canada.html', icon: 'fa-stethoscope' },
  { title: 'Contact Us', url: 'contact.html', icon: 'fa-envelope' },
  { title: 'About Us', url: 'about.html', icSon: 'fa-info-circle' },
  { title: 'Career Opportunities', url: 'career.html', icon: 'fa-briefcase' },
];

function searchServices(e) {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const dropdown = document.getElementById('searchResults');
  if (!query) { dropdown.classList.remove('show'); return; }
  if (e && e.key === 'Enter') { triggerSearch(); return; }
  const results = searchData.filter(item => item.title.toLowerCase().includes(query)).slice(0, 6);
  dropdown.innerHTML = results.length
    ? results.map(r => `<div class="search-item" onclick="location.href='${r.url}'"><i class="fa-solid ${r.icon}"></i>${r.title}</div>`).join('')
    : `<div class="search-item"><i class="fa-solid fa-magnifying-glass"></i>No results for "${query}"</div>`;
  dropdown.classList.add('show');
}
function triggerSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const match = searchData.find(r => r.title.toLowerCase().includes(q));
  if (match) location.href = match.url;
}
document.addEventListener('click', e => {
  const sd = document.getElementById('searchResults');
  if (sd && !e.target.closest('.nav-search')) sd.classList.remove('show');
});

// ---- TESTIMONIALS SLIDER ----
let slideIndex = 0;
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('sliderDots');
let totalSlides = 0;
let autoSlide;

function initSlider() {
  if (!track) return;
  const cards = track.querySelectorAll('.testimonial-card');
  totalSlides = Math.max(cards.length - 2, 1);
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.onclick = () => goToSlide(i);
      dotsContainer.appendChild(dot);
    }
  }
  autoSlide = setInterval(() => slideTestimonial(1), 4000);
}
function slideTestimonial(dir) {
  if (!track) return;
  slideIndex = (slideIndex + dir + totalSlides) % totalSlides;
  goToSlide(slideIndex);
}
function goToSlide(i) {
  slideIndex = i;
  const cards = track.querySelectorAll('.testimonial-card');
  const cardW = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${slideIndex * cardW}px)`;
  document.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === i));
  clearInterval(autoSlide);
  autoSlide = setInterval(() => slideTestimonial(1), 4000);
}
window.addEventListener('load', initSlider);

// ---- NEWSLETTER ----
function subscribeNewsletter() {
  const email = document.getElementById('newsletterEmail');
  const msg = document.getElementById('newsletterMsg');
  if (!email || !msg) return;
  const val = email.value.trim();
  if (!val || !/\S+@\S+\.\S+/.test(val)) {
    msg.textContent = '⚠ Please enter a valid email address.';
    msg.className = 'newsletter-msg error';
    return;
  }
  email.value = '';
  msg.textContent = '✓ Thank you! You\'ve successfully subscribed to our newsletter.';
  msg.className = 'newsletter-msg success';
  setTimeout(() => { msg.textContent = ''; }, 5000);
}

// ---- MAP TOGGLE ----
const mapUrls = {
  colombo: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.8!2d79.8523!3d6.9147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xc1f4a3a0a8e8b1e!2sKollupitiya%2C%20Colombo%2003!5e0!3m2!1sen!2slk!4v1',
  galle: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3967.2!2d80.2170!3d6.0535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae173c5ab54b3e3%3A0x0!2sGalle!5e0!3m2!1sen!2slk!4v1',
  canada: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2838!2d-63.5752!3d44.6488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b5a2221543b3cb5%3A0x5025e72b443c7c54!2sHalifax%2C%20NS!5e0!3m2!1sen!2sca!4v1',
};
function showMap(key) {
  const frame = document.getElementById('mapFrame');
  if (frame && mapUrls[key]) frame.src = mapUrls[key];
  document.querySelectorAll('.location-card').forEach(c => c.classList.remove('active-loc'));
  event.currentTarget.classList.add('active-loc');
}

// ---- CHATBOT ----
const chatResponses = {
  'canada pr': 'For Canadian PR, the main pathways are Express Entry (CRS score-based), Provincial Nominee Programs (PNP), and Atlantic Immigration Program. Book a free consultation and we\'ll assess your profile! 🇨🇦',
  'student visa': 'We help students get visas for Canada, Australia, UK, USA & NZ. We also assist with scholarship applications — up to 70% scholarships available! 🎓',
  'book consultation': 'Great! You can book a free initial consultation here: <a href="consultation.html" style="color:var(--secondary)">Book Now →</a>',
  'visa refused': 'Don\'t worry! Our legal team specializes in immigration appeals and visa refusal cases. We have a strong track record. Visit our <a href="legal.html" style="color:var(--secondary)">Legal Services page →</a>',
  'nurse': 'Canada and UK are actively seeking trained nurses! We have a fast-track program specifically for healthcare professionals. <a href="consultation.html" style="color:var(--secondary)">Apply now →</a>',
  'scholarship': 'We offer guidance for scholarships up to 70% for MSc, PhD, and undergraduate programs in Canada, Australia and UK. <a href="other-countries.html" style="color:var(--secondary)">Explore →</a>',
  'australia': 'Australia offers SkilledS Independent Visa (189), State Sponsored Visa (190), and student visas. Let us assess your eligibility! <a href="other-countries.html#australia" style="color:var(--secondary)">Learn more →</a>',
  'uk': 'UK offers Skilled Worker Visa, Student Visa, and Family Visas. Very popular for nurses and IT professionals! <a href="other-countries.html#uk" style="color:var(--secondary)">Learn more →</a>',
  'contact': 'You can reach us at: 📞 +94 11 234 5678 | ✉ info@apextrust-ardent.com | 📍 Kollupitiya, Colombo 03',
  'fee': 'Our fees vary based on the service. We offer a FREE initial consultation to assess your case. <a href="consultation.html" style="color:var(--secondary)">Book free consultation →</a>',
  'hello': 'Hello! 👋 Welcome to Apex-Trust-Ardent Immigration Inc. How can I help you with your immigration journey today?',
  'hi': 'Hi there! 👋 I\'m Ardent, your immigration assistant. What are you looking to achieve — study, work, or migrate abroad?',
};

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  for (const [key, reply] of Object.entries(chatResponses)) {
    if (lower.includes(key)) return reply;
  }
  return 'Thanks for your question! For detailed assistance, please <a href="consultation.html" style="color:var(--secondary)">book a free consultation</a> or call us at +94 11 234 5678. Our team is available Mon–Fri 8:30AM–5:30PM. 😊';
}

function toggleChatbot() {
  const bot = document.getElementById('chatbot');
  const badge = document.querySelector('.chat-badge');
  if (!bot) return;
  bot.classList.toggle('open');
  if (badge) badge.style.display = 'none';
}

function quickReply(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if (!input || !messages) return;
  const msg = input.value.trim();
  if (!msg) return;
  messages.innerHTML += `<div class="chat-msg user"><div class="msg-bubble">${msg}</div></div>`;
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
  setTimeout(() => {
    const reply = getBotReply(msg);
    messages.innerHTML += `<div class="chat-msg bot"><div class="msg-bubble">${reply}</div></div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 700);
}

function chatEnter(e) { if (e.key === 'Enter') sendChat(); }

// ---- FAQ ACCORDION ----
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ---- FORM HANDLING ----
function submitForm(formId, successId) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form || !success) return;
  const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
  let valid = true;
  inputs.forEach(input => {
    if (!input.value.trim()) { input.style.borderColor = 'var(--accent)'; valid = false; }
    else input.style.borderColor = '';
  });
  if (!valid) return;
  success.style.display = 'block';
  form.reset();
  setTimeout(() => success.style.display = 'none', 5000);
}

// ---- RECOMMENDATION ----
document.querySelectorAll('.recommend-option').forEach(opt => {
  opt.addEventListener('click', () => {
    opt.classList.toggle('selected');
    const selected = [...document.querySelectorAll('.recommend-option.selected')].map(o => o.dataset.val);
    const result = document.querySelector('.recommend-result');
    if (!result) return;
    if (selected.length === 0) { result.style.display = 'none'; return; }
    let rec = '';
    if (selected.includes('student')) rec = '🎓 We recommend our Student Visa programs for Canada or Australia with scholarship opportunities!';
    else if (selected.includes('work')) rec = '💼 Based on your profile, Express Entry (Canada) or Skilled Worker Visa (UK) would be ideal!';
    else if (selected.includes('family')) rec = '👨‍👩‍👧 Family Sponsorship programs in Canada or Australia match your needs!';
    else if (selected.includes('nurse')) rec = '🏥 You qualify for our fast-track Nurse Migration program to Canada or UK!';
    else rec = '📋 Please book a free consultation for a personalized immigration pathway recommendation!';
    result.textContent = rec; result.style.display = 'block';
  });
});

// ---- FADE IN OBSERVER ----
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObserver.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ---- PARTICLES (Hero Background) ----
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position:absolute; border-radius:50%;
      background:rgba(255,255,255,${Math.random() * 0.08 + 0.02});
      width:${Math.random() * 80 + 20}px; height:${Math.random() * 80 + 20}px;
      left:${Math.random() * 100}%; top:${Math.random() * 100}%;
      animation: float${i % 3} ${Math.random() * 10 + 10}s ease-in-out infinite;
      animation-delay:${Math.random() * -10}s;
    `;
    container.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float0{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,-30px)}}
    @keyframes float1{0%,100%{transform:translate(0,0)}50%{transform:translate(-25px,20px)}}
    @keyframes float2{0%,100%{transform:translate(0,0)}50%{transform:translate(15px,25px)}}
  `;
  document.head.appendChild(style);
})();

