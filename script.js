const projects = {
  chatbot: {
    category: 'Magang Berdampak Schoters',
    title: 'Automatic Chatbot for Students',
    image: 'assets/project-chatbot.png',
    description: 'A chatbot designed to answer various student questions anytime, helping students get quick and accessible information about the Schoters program.',
    bullets: [
      'Designed the information structure for student questions.',
      'Created a more accessible support flow for common student needs.',
      'Focused on reducing repeated questions and improving student experience.'
    ],
    link: 'https://aldosetiawanpsy.github.io/schoters-atz-bot/',
    linkText: 'Open Chatbot Project'
  },
  psychotest: {
    category: 'Psychology Bureau',
    title: 'Psychological Test Administration',
    image: 'assets/project-psychotest.jpg',
    description: 'Administered psychological assessments, conducted brief interviews, and performed scoring and preliminary interpretation under supervision.',
    bullets: [
      'Handled assessment administration procedures professionally.',
      'Supported scoring for tools such as PAPI Kostick, SCL-90, RMIB, TIU 5, TKD, and Holland Test.',
      'Strengthened skills in observation, interviewing, and psychological assessment support.'
    ],
    link: 'https://drive.google.com/drive/folders/1PBGLtVUP0_ZVjanZyE4hUySRWU5EX7cS',
    linkText: 'Open Documentation'
  },
  training: {
    category: 'MSIB Batch 7 — PT Trans Retail Indonesia',
    title: 'Training Module Development',
    image: 'assets/project-training-module.png',
    description: 'Developed a practical and user-friendly training module tailored to employee and duty manager needs.',
    bullets: [
      'Conducted interviews and observations to understand operational needs.',
      'Designed training content using clear and practical language.',
      'Created learning material that supports employee development and daily workflow.'
    ],
    link: 'https://drive.google.com/drive/folders/1Lk8-pHG6r42Y6u-PNeyHPBHEbiUbsqvb',
    linkText: 'Open Training Module'
  },
  swot: {
    category: 'Organizational Industrial Psychology Coursework',
    title: 'Company SWOT Analysis in Video Form',
    image: 'assets/project-swot.png',
    description: 'Conducted a SWOT analysis of a company and presented the results through a clear and informative video presentation for lecturers and peers.',
    bullets: [
      'Analyzed company strengths, weaknesses, opportunities, and threats.',
      'Presented findings in a structured video format.',
      'Developed communication and analytical thinking through organizational case analysis.'
    ],
    link: 'https://www.youtube.com/watch?v=rBYTUgD5GtI',
    linkText: 'Watch Video'
  }
};

const header = document.querySelector('#siteHeader');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const revealItems = document.querySelectorAll('.reveal');
const projectCards = document.querySelectorAll('[data-project]');
const skillButtons = document.querySelectorAll('[data-skill]');
const modal = document.querySelector('#projectModal');
const modalImage = document.querySelector('#modalImage');
const modalCategory = document.querySelector('#modalCategory');
const modalTitle = document.querySelector('#modalTitle');
const modalDescription = document.querySelector('#modalDescription');
const modalBullets = document.querySelector('#modalBullets');
const modalLink = document.querySelector('#modalLink');
const themeToggle = document.querySelector('#themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const themeLabel = document.querySelector('.theme-label');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
  if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
  localStorage.setItem('portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

function updateHeader() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateHeader);
updateHeader();

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => revealObserver.observe(item));

function openProjectModal(projectKey) {
  const project = projects[projectKey];
  if (!project) return;

  modalImage.src = project.image;
  modalImage.alt = `${project.title} preview`;
  modalCategory.textContent = project.category;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalLink.href = project.link;
  modalLink.textContent = project.linkText;

  modalBullets.innerHTML = '';
  project.bullets.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    modalBullets.appendChild(li);
  });

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function openSkillModal(skillName) {
  modalImage.src = 'assets/about-photo.png';
  modalImage.alt = 'Aldo Setiawan profile';
  modalCategory.textContent = 'Skill Detail';
  modalTitle.textContent = skillName;
  modalDescription.textContent = `This skill is part of Aldo Setiawan's portfolio capability and supports work in HR, administration, training, psychology, and data-related tasks.`;
  modalLink.href = '#skills';
  modalLink.textContent = 'Back to Skills';

  modalBullets.innerHTML = '';
  [
    'Used as supporting capability for professional and academic work.',
    'Relevant to HR administration, training support, assessment, documentation, or data processing.',
    'Can be developed further through projects, certification, and hands-on practice.'
  ].forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    modalBullets.appendChild(li);
  });

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

skillButtons.forEach((button) => {
  button.addEventListener('click', () => openSkillModal(button.dataset.skill));
});

document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', closeModal);
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

/* ── Hero background color picker ─────────────────────── */
const bgSwatches = document.querySelectorAll('.bg-swatch');
const homePage = document.querySelector('.home-page');

const swatchColors = {
  grey:  '#C8C4BC',
  navy:  '#1E2030',
  cream: '#E8E0CC',
  rose:  '#D9C2BE',
  sage:  '#C2CCB8'
};

function applyHomeBgColor(key) {
  const color = swatchColors[key];
  if (!color || !homePage) return;
  homePage.style.setProperty('--home-bg-color', color);
  bgSwatches.forEach((sw) => {
    sw.setAttribute('aria-pressed', String(sw.dataset.bg === key));
  });
  localStorage.setItem('portfolio-home-bg', key);
}

bgSwatches.forEach((swatch) => {
  swatch.addEventListener('click', () => applyHomeBgColor(swatch.dataset.bg));
});

const savedHomeBg = localStorage.getItem('portfolio-home-bg');
if (savedHomeBg && swatchColors[savedHomeBg]) {
  applyHomeBgColor(savedHomeBg);
}
