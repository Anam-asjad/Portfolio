/* ════════════════════════════════════════
   ANAM ASJAD — PORTFOLIO SCRIPT
   ════════════════════════════════════════ */

/* ── PAGE NAVIGATION ── */
function showPage(pageId, btnElement) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Remove active from all nav buttons
  document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));

  // Activate clicked page
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');

  // Activate nav button (either passed or matched by data-page)
  if (btnElement) {
    btnElement.classList.add('active');
  } else {
    const matchBtn = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (matchBtn) matchBtn.classList.add('active');
  }

  // Scroll main to top on page change
  const main = document.querySelector('.main');
  if (main) main.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile nav if open
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.remove('open');

  // Re-animate skill bars when Skills page is shown
  if (pageId === 'skills') animateBars();
}

/* ── MOBILE NAV TOGGLE ── */
function toggleNav() {
  const nav = document.getElementById('navLinks');
  if (nav) nav.classList.toggle('open');
}

/* ── ANIMATE SKILL BARS ── */
function animateBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = width + '%'; }, 100);
  });
}

/* ── CONTACT FORM HANDLER ── */
function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById('formStatus');
  const submitBtn = form.querySelector('.submit-btn');
  const btnText = submitBtn.querySelector('span');

  // Collect form data
  const formData = new FormData(form);
  const name = formData.get('name');
  const email = formData.get('email');
  const subject = formData.get('subject');
  const message = formData.get('message');

  // Simple validation
  if (!name || !email || !subject || !message) {
    status.textContent = 'Please fill in all fields.';
    status.className = 'form-status error';
    return false;
  }

  // Simulate sending (in production, replace with real backend / Formspree / EmailJS)
  submitBtn.disabled = true;
  btnText.textContent = 'Sending...';
  status.textContent = '';
  status.className = 'form-status';

  setTimeout(() => {
    // Build a mailto link as a fallback so the user's email client opens
    const mailtoLink = `mailto:anam.asjad00@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailtoLink;

    btnText.textContent = 'Message Sent ✓';
    status.textContent = '✓ Your email client should open shortly. Thank you for reaching out!';
    status.className = 'form-status success';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      btnText.textContent = 'Send Message';
      status.textContent = '';
    }, 5000);
  }, 800);

  return false;
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  // Animate bars on initial load if Skills is already active
  if (document.getElementById('skills')?.classList.contains('active')) {
    animateBars();
  }

  // Keyboard navigation: Arrow keys cycle pages
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const pages = ['about', 'skills', 'projects', 'certifications', 'contact'];
    const active = document.querySelector('.page.active');
    if (!active) return;
    const idx = pages.indexOf(active.id);
    if (e.key === 'ArrowRight' && idx < pages.length - 1) {
      showPage(pages[idx + 1], null);
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      showPage(pages[idx - 1], null);
    }
  });

  // Console greeting (developer easter egg)
  console.log('%c👋 Hi, I\'m Anam Asjad', 'color: #5EEAD4; font-size: 18px; font-weight: bold;');
  console.log('%cData Scientist · ML Engineer', 'color: #94A3B8; font-size: 12px;');
  console.log('%cLet\'s connect: github.com/Anam-asjad', 'color: #CBD5E1; font-size: 11px;');
});
