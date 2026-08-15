// ── Mobile Nav Toggle ─────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  // close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ── Active nav link ───────────────────────────────────────
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.href === window.location.href ||
      window.location.pathname === new URL(a.href).pathname) {
    a.classList.add('active');
  }
});

// ── Accordion ─────────────────────────────────────────────
document.querySelectorAll('.accordion-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = body.classList.contains('open');
    // close all
    document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.accordion-btn').forEach(b => b.classList.remove('open'));
    if (!isOpen) {
      body.classList.add('open');
      btn.classList.add('open');
    }
  });
});

// ── Day Selector (Weekly Plan) ────────────────────────────
const dayCards   = document.querySelectorAll('.day-card');
const dayDetails = document.querySelectorAll('.day-detail');

dayCards.forEach((card, i) => {
  card.addEventListener('click', () => {
    dayCards.forEach(c => {
      c.style.borderColor = 'var(--border)';
      c.style.background  = 'var(--card)';
    });
    dayDetails.forEach(d => d.style.display = 'none');

    const color = card.dataset.color;
    card.style.borderColor = color;
    card.style.background  = color + '22';
    if (dayDetails[i]) dayDetails[i].style.display = 'block';
  });
});

// activate first day by default
if (dayCards.length) dayCards[0].click();

// ── Strength Tab Filter ───────────────────────────────────
const strengthBtns    = document.querySelectorAll('.strength-filter-btn');
const strengthSections = document.querySelectorAll('.strength-section');

strengthBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    strengthBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    strengthSections.forEach(sec => {
      sec.style.display = sec.dataset.section === target ? 'block' : 'none';
    });
  });
});
if (strengthBtns.length) strengthBtns[0].click();

// ── Supplement Tier Filter ────────────────────────────────
const suppBtns    = document.querySelectorAll('.supp-filter-btn');
const suppTiers   = document.querySelectorAll('.supp-tier');

suppBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    suppBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tier;
    suppTiers.forEach(tier => {
      tier.style.display = (target === 'all' || tier.dataset.tier === target) ? 'block' : 'none';
    });
  });
});
if (suppBtns.length) suppBtns[0].click();

// ── Smooth image fallback ─────────────────────────────────
document.querySelectorAll('img.ex-img').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
  });
});

// ── Scroll reveal animation ───────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .accordion, .level-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .4s ease, transform .4s ease';
  observer.observe(el);
});
