// DesktopIcons Renderer: Renders desktop icons grid, context menu, and click interactions
import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderSystemPropertiesWindow } from './systemPropertiesWindow.js';
import { renderDisplayPropertiesWindow } from './displayPropertiesWindow.js';
import { openWindow } from './windowManager.js';

export function initDesktopIcons(portfolioData) {
  const desktopContainer = document.getElementById('desktop');
  if (!desktopContainer) return;

  const iconConfigs = [
    {
      id: 'my-computer',
      label: 'My Computer',
      icon: 'assets/icons/computer.svg',
      action: () => renderSystemPropertiesWindow(portfolioData)
    },
    {
      id: 'projects',
      label: 'My Projects',
      icon: 'assets/icons/folder.svg',
      action: () => renderProjectsWindow(portfolioData)
    },
    {
      id: 'about',
      label: 'About_Me.txt',
      icon: 'assets/icons/document.svg',
      action: () => renderAboutWindow(portfolioData)
    },
    {
      id: 'experiences',
      label: 'Experiences.doc',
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
      label: 'Contact.msg',
      icon: 'assets/icons/envelope.svg',
      action: () => renderContactWindow(portfolioData)
    },
    {
      id: 'internet-explorer',
      label: 'Internet Explorer',
      icon: 'assets/icons/ie.svg',
      action: () => {
        openWindow({
          id: 'ie-browser',
          title: 'Internet Explorer 5.0 — Haidar Web Gateway',
          icon: 'assets/icons/ie.svg',
          contentHTML: `
            <div class="win-content-scroll" style="display: flex; flex-direction: column; gap: 12px; padding: 12px;">
              <div style="background: #e0e0e0; padding: 6px; border: 1px solid #808080; display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 11px; font-weight: bold;">Address:</span>
                <input type="text" value="https://github.com/atiohaidar" readonly style="flex: 1; padding: 3px 6px; font-size: 11px; border: 1px solid #808080;">
                <button class="win-btn active" style="padding: 2px 10px;">Go</button>
              </div>

              <div style="text-align: center; padding: 20px 10px;">
                <img src="assets/icons/ie.svg" width="48" height="48" alt="IE">
                <h3 style="color: #000080; margin-top: 8px;">Welcome to Tio's Digital Gateway</h3>
                <p style="font-size: 11px; color: #555; max-width: 400px; margin: 8px auto;">
                  Explore online repositories, interactive web applications, and live deployments.
                </p>
                <div style="display: flex; justify-content: center; gap: 12px; margin-top: 16px;">
                  <a href="${portfolioData.profile?.socials?.github || 'https://github.com/atiohaidar'}" target="_blank" class="win-btn">🌐 GitHub Profile</a>
                  <a href="${portfolioData.profile?.socials?.linkedin || '#'}" target="_blank" class="win-btn">💼 LinkedIn</a>
                </div>
              </div>
            </div>
          `,
          width: 600,
          height: 420
        });
      }
    },
    {
      id: 'recycle-bin',
      label: 'Recycle Bin',
      icon: 'assets/icons/recycle-bin.svg',
      action: () => {
        openWindow({
          id: 'recycle-bin-win',
          title: 'Recycle Bin',
          icon: 'assets/icons/recycle-bin.svg',
          contentHTML: `
            <div class="win-content-scroll" style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; gap: 8px;">
              <img src="assets/icons/recycle-bin.svg" width="48" height="48" alt="Bin">
              <p style="font-weight: bold; color: #000080;">The Recycle Bin is empty.</p>
              <p style="font-size: 10px; color: #666;">No deleted bugs or files found in memory!</p>
            </div>
          `,
          width: 360,
          height: 240
        });
      }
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

    // Click to select
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      iconEl.classList.add('selected');
    });

    // Double click (or single touch on mobile) to launch window
    let lastTap = 0;
    iconEl.addEventListener('touchend', (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;
      if (tapLength < 300 && tapLength > 0) {
        cfg.action();
        e.preventDefault();
      }
      lastTap = currentTime;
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
      <div class="context-menu-item" id="ctx-sysinfo">System Properties</div>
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

    menu.querySelector('#ctx-sysinfo')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      renderSystemPropertiesWindow(portfolioData);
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
