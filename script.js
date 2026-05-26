const menuToggle = document.querySelector('.menu-toggle');
const navWrap = document.querySelector('.nav-wrap');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('back-to-top');
const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
const emailAddress = document.querySelector('.email-address');
const sections = document.querySelectorAll('main section[id]');

function scrollToSection(targetId) {
  const section = document.getElementById(targetId);
  if (!section) return;

  const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 72;
  const extraOffset = window.innerWidth <= 768 ? 10 : 0;
  const targetTop = section.getBoundingClientRect().top + window.pageYOffset - navbarHeight - extraOffset;

  window.scrollTo({ top: targetTop, behavior: 'smooth' });
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    event.preventDefault();
    scrollToSection(href.slice(1));

    if (window.innerWidth <= 768) {
      navWrap.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = navWrap.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    navWrap.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

function updateActiveNav() {
  let currentId = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentId = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
  });
}

window.addEventListener('scroll', () => {
  updateActiveNav();

  if (window.scrollY > 320) {
    backToTop.style.display = 'flex';
  } else {
    backToTop.style.display = 'none';
  }
});

window.addEventListener('load', () => {
  updateActiveNav();
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailAddress.textContent.trim());
    copyStatus.textContent = 'Email copied to clipboard!';
  } catch (error) {
    copyStatus.textContent = 'Copy failed. Please copy manually.';
  }
});

const heroButtons = document.querySelectorAll('.hero-actions .btn');
heroButtons.forEach((button) => {
  if (button.getAttribute('href')?.startsWith('#')) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToSection(button.getAttribute('href').slice(1));
    });
  }
});