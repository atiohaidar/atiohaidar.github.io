// DesktopIcons Renderer: Renders desktop icons grid, context menu, and click interactions
import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderDisplayPropertiesWindow } from './displayPropertiesWindow.js';
import { renderCVWindow } from './cvWindow.js';
import { openWindow } from './windowManager.js';

export function initDesktopIcons(portfolioData) {
  const desktopContainer = document.getElementById('desktop');
  if (!desktopContainer) return;

  const iconConfigs = [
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

  desktopContainer.innerHTML = '';

  iconConfigs.forEach(cfg => {
    const iconEl = document.createElement('div');
    iconEl.className = 'desktop-icon';
    iconEl.id = `icon-${cfg.id}`;
    iconEl.innerHTML = `
      <img src="${cfg.icon}" class="desktop-icon-img" alt="${cfg.label}">
      <span class="desktop-icon-label">${cfg.label}</span>
    `;

    // Click / Tap handler
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      iconEl.classList.add('selected');

      // On mobile screens, single click directly opens the window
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

  // Desktop Right-Click Context Menu
  desktopContainer.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    closeContextMenu();

    const menu = document.createElement('div');
    menu.id = 'desktop-context-menu';
    menu.className = 'desktop-context-menu win-bevel-out';
    menu.style.top = `${e.clientY}px`;
    menu.style.left = `${e.clientX}px`;

    menu.innerHTML = `
      <div class="context-menu-item" id="ctx-arrange">Arrange Icons</div>
      <div class="context-menu-item" id="ctx-refresh">Refresh Desktop</div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-about">About Me (Profile)</div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-properties">Properties (Display)</div>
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
