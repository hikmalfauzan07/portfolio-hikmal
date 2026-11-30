import {
  createIcons,
  House,
  UserRound,
  Code2,
  FolderCode,
  Mail,
  Moon,
  Sun,
  Menu,
  X,
  ArrowUpRight,
  Download,
} from 'lucide';
import {
  siInstagram,
  siFacebook,
  siGithub,
  siLinkedin,
} from 'simple-icons';

const lucideIcons = {
  House,
  UserRound,
  Code2,
  FolderCode,
  Mail,
  Moon,
  Sun,
  Menu,
  X,
  ArrowUpRight,
  Download,
};

function simpleIconSvg(icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false"><path d="${icon.path}"></path></svg>`;
}

function applySimpleIcons() {
  const map = {
    instagram: siInstagram,
    facebook: siFacebook,
    github: siGithub,
    linkedin: siLinkedin,
  };

  document.querySelectorAll('[data-simple-icon]').forEach((el) => {
    const name = el.getAttribute('data-simple-icon');
    const icon = map[name];
    if (!icon) return;
    el.innerHTML = simpleIconSvg(icon);
    const svg = el.querySelector('svg');
    if (svg) {
      svg.classList.add('icon', 'icon--social');
      svg.removeAttribute('width');
      svg.removeAttribute('height');
    }
  });
}

export function initIcons() {
  createIcons({
    icons: lucideIcons,
    attrs: {
      'stroke-width': '1.8',
      'aria-hidden': 'true',
      focusable: 'false',
    },
  });
  applySimpleIcons();
}
