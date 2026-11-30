import { initAnimations } from './animations.js';
import { initContactForm } from './contact.js';
import { initIcons } from './icons.js';
import { initNavigation } from './navigation.js';
import { initProjects } from './projects.js';
import { initWindows } from './windows.js';

document.documentElement.classList.add('js');

function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initProjects();
  initIcons();
  initNavigation();
  initContactForm();
  initAnimations();
  initWindows();
});
