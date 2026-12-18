import { jobs, projects } from './data.js';

const CONTACT_EMAIL = 'actionpromotion.santeca@gmail.com';

// Small helper so content from data.js is always inserted as text, never as HTML
const el = (tag, attrs = {}, children = []) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value);
  });
  [].concat(children).forEach((child) => child && node.appendChild(child));
  return node;
};

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile menu
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');

const setMobileMenu = (open) => {
  if (!mobileNav || !mobileMenuBtn) return;
  mobileNav.classList.toggle('active', open);
  mobileMenuBtn.setAttribute('aria-expanded', String(open));
  mobileMenuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
};

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    setMobileMenu(!mobileNav.classList.contains('active'));
  });
}

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

// Fade-in animations (content stays visible if JavaScript or the observer is unavailable)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let observer = null;

if ('IntersectionObserver' in window && !reduceMotion) {
  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
}

const watchFadeIn = (node) => {
  if (observer) observer.observe(node);
  else node.classList.add('visible');
};

document.querySelectorAll('.fade-in-up').forEach(watchFadeIn);

// Accessible modals: open, close with Escape or backdrop click, keep focus inside
let lastFocused = null;

const getFocusable = (modal) =>
  [...modal.querySelectorAll('button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])')]
    .filter((node) => !node.disabled);

const openModal = (modal) => {
  lastFocused = document.activeElement;
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  // Wait a frame so the modal is visible before moving focus into it
  requestAnimationFrame(() => {
    const focusable = getFocusable(modal);
    if (focusable.length) focusable[0].focus();
  });
};

const closeModal = (modal) => {
  modal.classList.remove('show');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
};

document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
  modal.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(modal));
  });
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = getFocusable(modal);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.modal.show');
  if (open) closeModal(open);
});

// Job listings
const jobsContainer = document.getElementById('job-listings');
const recruitmentModal = document.getElementById('application-modal');
const modalRecruitmentTitle = document.getElementById('modal-job-title');
const applicationForm = document.getElementById('application-form');

if (jobsContainer) {
  jobs.forEach((job) => {
    const applyBtn = el('button', { type: 'button', class: 'btn-primary apply-btn', text: 'Postuler' });
    applyBtn.addEventListener('click', () => {
      modalRecruitmentTitle.textContent = `Postuler pour : ${job.title}`;
      openModal(recruitmentModal);
    });

    const card = el('article', { class: 'glass-card job-card fade-in-up' }, [
      el('div', { class: 'job-header' }, [
        el('h3', { class: 'job-title', text: job.title }),
        el('div', { class: 'job-meta' }, [
          el('span', { text: `📍 ${job.location}` }),
          el('span', { text: `⏱️ ${job.type}` }),
        ]),
        el('p', { class: 'job-description', text: job.description }),
      ]),
      applyBtn,
    ]);
    jobsContainer.appendChild(card);
    watchFadeIn(card);
  });
}

// Application form: a static site cannot send the CV file, so we open the visitor's
// email app with the details filled in and tell them clearly to attach their CV.
if (applicationForm) {
  applicationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(applicationForm);
    const subject = `Candidature : ${modalRecruitmentTitle.textContent.replace('Postuler pour : ', '')}`;
    const body = [
      `Nom : ${data.get('name')}`,
      `Email : ${data.get('email')}`,
      `Téléphone : ${data.get('phone')}`,
      '',
      `${data.get('message') || ''}`,
      '',
      '(Merci de joindre votre CV en PDF à cet email.)',
    ].join('\n');

    alert(`Votre application email va s'ouvrir. Pensez à y joindre votre CV avant d'envoyer le message à ${CONTACT_EMAIL}.`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    applicationForm.reset();
    closeModal(recruitmentModal);
  });
}

// Projects
const projectsContainer = document.getElementById('projects-grid');
const projectModal = document.getElementById('project-modal');

const showProject = (project) => {
  document.getElementById('modal-project-title').textContent = project.title;
  document.getElementById('modal-project-category').textContent = project.category;
  document.getElementById('modal-project-date').textContent = `📅 ${project.date}`;
  const img = document.getElementById('modal-project-image');
  img.src = project.image;
  img.alt = project.title;
  document.getElementById('modal-project-description').textContent = project.description;
  openModal(projectModal);
};

if (projectsContainer) {
  projects.forEach((project) => {
    const statusClass = project.status === 'Terminé' ? 'status-completed' : 'status-ongoing';
    const moreBtn = el('button', { type: 'button', class: 'read-more-btn' });
    moreBtn.textContent = 'En savoir plus →';
    moreBtn.setAttribute('aria-label', `En savoir plus : ${project.title}`);
    moreBtn.addEventListener('click', () => showProject(project));

    const card = el('article', { class: 'project-card' }, [
      el('div', { class: 'project-image' }, [
        el('img', { src: project.image, alt: '', loading: 'lazy', decoding: 'async', width: '900', height: '600' }),
      ]),
      el('div', { class: `project-status ${statusClass}`, text: project.status }),
      el('div', { class: 'project-content' }, [
        el('span', { class: 'project-category', text: project.category }),
        el('h3', { class: 'project-title', text: project.title }),
        el('p', { class: 'project-description', text: project.description }),
        el('div', { class: 'project-footer' }, [
          el('span', { class: 'project-date', text: `📅 ${project.date}` }),
          moreBtn,
        ]),
      ]),
    ]);
    projectsContainer.appendChild(card);
  });
}
