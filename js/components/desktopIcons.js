// DesktopIcons Renderer: Renders desktop icons grid, context menu, and click interactions
import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderDisplayPropertiesWindow } from './displayPropertiesWindow.js';
import { renderCVWindow } from './cvWindow.js';

export function initDesktopIcons(portfolioData) {
  const desktopContainer = document.getElementById('desktop');
  if (!desktopContainer) return;

  desktopContainer.innerHTML = '';

  // Core System Icons Configuration
  const systemIcons = [
    {
      id: 'cv',
      label: 'Curriculum Vitae',
      icon: 'assets/icons/pdf.svg',
      action: () => renderCVWindow()
    },
    {
      id: 'projects',
      label: 'My Projects',
      icon: 'assets/icons/folder.svg',
      action: () => renderProjectsWindow(portfolioData)
    },
    {
      id: 'about',
      label: 'About Me',
      icon: 'assets/icons/user.svg',
      action: () => renderAboutWindow(portfolioData)
    },
    {
      id: 'experiences',
      label: 'Experiences',
      icon: 'assets/icons/briefcase.svg',
      action: () => renderExperiencesWindow(portfolioData)
    },
    {
      id: 'research',
      label: 'Research',
      icon: 'assets/icons/beaker.svg',
      action: () => renderResearchWindow(portfolioData)
    },
    {
      id: 'contact',
      label: 'Contact Me',
      icon: 'assets/icons/envelope.svg',
      action: () => renderContactWindow(portfolioData)
    }
  ];

  // Render System Icons
  systemIcons.forEach(cfg => {
    const iconEl = document.createElement('div');
    iconEl.className = 'desktop-icon system-icon';
    iconEl.id = `icon-${cfg.id}`;
    iconEl.innerHTML = `
      <div class="desktop-icon-img-wrapper">
        <img src="${cfg.icon}" class="desktop-icon-img" alt="${cfg.label}">
      </div>
      <span class="desktop-icon-label">${cfg.label}</span>
    `;

    // Click / Tap handler
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      iconEl.classList.add('selected');

      // On mobile, single click triggers action
      if (window.innerWidth <= 768) {
        cfg.action();
      }
    });

    iconEl.addEventListener('dblclick', () => {
      cfg.action();
    });

    desktopContainer.appendChild(iconEl);
  });

  // Click desktop canvas to deselect icons
  desktopContainer.addEventListener('click', (e) => {
    if (e.target === desktopContainer) {
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      closeContextMenu();
    }
  });

  // Desktop Right-Click Context Menu (Empty area)
  desktopContainer.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    closeContextMenu();

    const menu = document.createElement('div');
    menu.id = 'desktop-context-menu';
    menu.className = 'desktop-context-menu win-bevel-out';
    menu.style.top = `${Math.min(e.clientY, window.innerHeight - 180)}px`;
    menu.style.left = `${Math.min(e.clientX, window.innerWidth - 220)}px`;

    menu.innerHTML = `
      <div class="context-menu-item" id="ctx-arrange">
        <img src="assets/icons/folder.svg" width="14" height="14" alt="icon">
        <span>Arrange Icons</span>
      </div>
      <div class="context-menu-item" id="ctx-refresh">
        <img src="assets/icons/properties.svg" width="14" height="14" alt="icon">
        <span>Refresh Desktop</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-about">
        <img src="assets/icons/user.svg" width="14" height="14" alt="icon">
        <span>About Me (Profile)</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-properties">
        <img src="assets/icons/properties.svg" width="14" height="14" alt="icon">
        <span>Properties (Display)</span>
      </div>
    `;

    document.body.appendChild(menu);

    menu.querySelector('#ctx-arrange')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
    });

    menu.querySelector('#ctx-refresh')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      initDesktopIcons(portfolioData);
    });

    menu.querySelector('#ctx-about')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      renderAboutWindow(portfolioData);
    });

    menu.querySelector('#ctx-properties')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      renderDisplayPropertiesWindow();
    });
  });

  document.addEventListener('click', closeContextMenu);

  function closeContextMenu() {
    document.getElementById('desktop-context-menu')?.remove();
  }
}
