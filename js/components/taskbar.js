// Taskbar & Start Menu Controller with Instant Search

import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderCVWindow } from './cvWindow.js';
import { openWindow } from './windowManager.js';
import { getPixelatedImageUrl } from '../utils/pixelate.js';

export function initTaskbar(portfolioData) {
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');
  const clockEl = document.getElementById('clock-display');
  const startMenuList = document.getElementById('start-menu-list');

  // Customize Start Button Image with PP-Tio.jpg
  if (startBtn) {
    startBtn.innerHTML = `
      <img src="public/PP-Tio.jpg" alt="Tio Avatar" style="width: 18px; height: 18px; border-radius: 50%; border: 1px solid #5c6063; object-fit: cover;">
      Start
    `;
  }

  // Extract Live Web App Projects for "Programs" Submenu
  const projects = portfolioData?.projects || [];
  const liveProjects = projects.filter(p => p.links && p.links.some(l => l.type === 'live'));

  // Function to render items in submenu list
  function renderSubmenuItems(itemsList, container) {
    if (!container) return;

    if (itemsList.length === 0) {
      container.innerHTML = `
        <div class="start-submenu-empty">
          <img src="assets/icons/properties.svg" width="16" height="16" alt="not found">
          <span>No matching web apps found.</span>
        </div>
      `;
      return;
    }

    container.innerHTML = itemsList.map((project, idx) => {
      const liveLink = project.links.find(l => l.type === 'live');
      const hasScreenshot = Boolean(project.screenshot);
      const iconSrc = hasScreenshot ? `public/${project.screenshot}` : 'assets/icons/ie.svg';
      const slug = (project.name || `proj-${idx}`).toLowerCase().replace(/[^a-z0-9]/g, '-');
      const techPreview = (project.tech || []).slice(0, 2).join(', ');

      return `
        <div class="start-submenu-item" data-proj-id="${slug}" data-url="${liveLink?.url || ''}" title="${project.name}">
          <div class="start-submenu-icon-box">
            <img src="${iconSrc}" class="${hasScreenshot ? 'submenu-pixel-img' : 'submenu-default-img'}" alt="${project.name}" loading="lazy">
          </div>
          <div class="start-submenu-text">
            <span class="start-submenu-title">${project.name}</span>
            ${techPreview ? `<span class="start-submenu-subtitle">${techPreview}</span>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Apply pixelation asynchronously
    itemsList.forEach((project, idx) => {
      if (project.screenshot) {
        const slug = (project.name || `proj-${idx}`).toLowerCase().replace(/[^a-z0-9]/g, '-');
        const itemEl = container.querySelector(`[data-proj-id="${slug}"] img`);
        if (itemEl) {
          getPixelatedImageUrl(`public/${project.screenshot}`, 26, 20).then(pixelatedUrl => {
            if (pixelatedUrl && itemEl) {
              itemEl.src = pixelatedUrl;
            }
          });
        }
      }
    });

    // Attach click listeners to launch apps
    container.querySelectorAll('.start-submenu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = item.getAttribute('data-url');
        if (url) {
          playClickSound();
          closeStartMenu();
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
    });
  }

  // Populate Start Menu Items
  if (startMenuList) {
    startMenuList.innerHTML = `
      <!-- User profile header card inside start menu -->
      <div style="padding: 8px 12px; background: #f3f3f2; border-bottom: 1px solid #a3a5a7; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
        <img src="public/PP-Tio.jpg" style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid #5c6063; object-fit: cover;" alt="Avatar">
        <div>
          <strong style="font-size: 11px; color: #5c6063; display: block;">Tio Haidar Hanif</strong>
          <span style="font-size: 9px; color: #6c6f72;">Software Engineer</span>
        </div>
      </div>

      <!-- Programs (All Web Apps) Flyout Menu -->
      <div class="start-menu-item has-submenu" id="sm-programs">
        <div style="display: flex; align-items: center; gap: 10px; flex: 1;">
          <img src="assets/icons/folder.svg" alt="icon"> <span>Programs</span>
        </div>
        <span class="start-menu-arrow">▶</span>

        <div class="start-submenu win-bevel-out" id="start-programs-submenu">
          <div class="start-submenu-header">
            <span style="display: inline-flex; align-items: center; gap: 6px;">
              <img src="assets/icons/ie.svg" width="14" height="14" alt="Web Apps">
              <span>Live Web Apps</span>
            </span>
            <span id="programs-count-badge" style="font-size: 10px; background: rgba(255,255,255,0.25); padding: 1px 6px; border-radius: 2px;">${liveProjects.length}</span>
          </div>

          <!-- Real-Time Search Box inside Programs -->
          <div class="start-search-container">
            <div class="start-search-box">
              <input type="text" id="start-programs-search" placeholder="Search app or tech (e.g. game, react)..." autocomplete="off" spellcheck="false">
              <button id="start-search-clear" class="start-search-clear" title="Clear Search">✕</button>
            </div>
          </div>

          <!-- List of Programs -->
          <div class="start-submenu-list" id="start-programs-list">
            <!-- Rendered dynamically -->
          </div>
        </div>
      </div>

      <div class="start-menu-divider"></div>

      <div class="start-menu-item" id="sm-cv">
        <img src="assets/icons/pdf.svg" alt="icon"> Curriculum Vitae (CV.pdf)
      </div>
      <div class="start-menu-item" id="sm-about">
        <img src="assets/icons/user.svg" alt="icon"> About Me
      </div>
      <div class="start-menu-item" id="sm-projects">
        <img src="assets/icons/folder.svg" alt="icon"> My Projects (Explorer)
      </div>
      <div class="start-menu-item" id="sm-experiences">
        <img src="assets/icons/briefcase.svg" alt="icon"> Experiences &amp; Career
      </div>
      <div class="start-menu-item" id="sm-research">
        <img src="assets/icons/beaker.svg" alt="icon"> Research &amp; Sharing
      </div>
      <div class="start-menu-item" id="sm-contact">
        <img src="assets/icons/envelope.svg" alt="icon"> Contact Me
      </div>
      
      <div class="start-menu-divider"></div>
      
      <div class="start-menu-item" id="sm-credits">
        <img src="assets/icons/info.svg" alt="icon"> About Portfolio OS (Credits)
      </div>
      <div class="start-menu-item" id="sm-close">
        <img src="assets/icons/shutdown.svg" alt="icon"> Shut Down OS...
      </div>
    `;

    const listContainer = document.getElementById('start-programs-list');
    const searchInput = document.getElementById('start-programs-search');
    const clearBtn = document.getElementById('start-search-clear');
    const countBadge = document.getElementById('programs-count-badge');

    // Initial render of all live projects
    renderSubmenuItems(liveProjects, listContainer);

    // Live Search Filter Handler
    const handleSearch = () => {
      const query = (searchInput?.value || '').toLowerCase().trim();
      
      if (!query) {
        renderSubmenuItems(liveProjects, listContainer);
        if (countBadge) countBadge.textContent = `${liveProjects.length}`;
        if (clearBtn) clearBtn.style.display = 'none';
        return;
      }

      if (clearBtn) clearBtn.style.display = 'inline-block';

      const filtered = liveProjects.filter(p => {
        const nameMatch = (p.name || '').toLowerCase().includes(query);
        const descMatch = (p.description || '').toLowerCase().includes(query);
        const techMatch = (p.tech || []).some(t => t.toLowerCase().includes(query));
        return nameMatch || descMatch || techMatch;
      });

      renderSubmenuItems(filtered, listContainer);
      if (countBadge) countBadge.textContent = `${filtered.length} of ${liveProjects.length}`;
    };

    searchInput?.addEventListener('input', handleSearch);

    // Stop click bubbling on search box so it doesn't close menu
    searchInput?.addEventListener('click', (e) => e.stopPropagation());

    // Enter key launches first result
    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const firstItem = listContainer?.querySelector('.start-submenu-item');
        const url = firstItem?.getAttribute('data-url');
        if (url) {
          playClickSound();
          closeStartMenu();
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      }
    });

    clearBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
        handleSearch();
      }
    });

    // Dynamic Viewport Adjustment for Submenu
    const smPrograms = document.getElementById('sm-programs');
    const submenuEl = document.getElementById('start-programs-submenu');

    const adjustSubmenuPosition = () => {
      if (!submenuEl || window.innerWidth <= 768) return;
      submenuEl.style.top = '0px';
      submenuEl.style.bottom = 'auto';
      
      const rect = submenuEl.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 44) {
        const overflow = rect.bottom - (window.innerHeight - 44);
        submenuEl.style.top = `-${overflow + 8}px`;
      }
    };

    smPrograms?.addEventListener('mouseenter', adjustSubmenuPosition);

    // Mobile / Click toggle for Programs submenu
    smPrograms?.addEventListener('click', (e) => {
      if (window.innerWidth <= 768 || e.target.closest('#sm-programs') === smPrograms) {
        smPrograms.classList.toggle('open');
      }
    });

    // Bind Core Start Menu Item Handlers
    document.getElementById('sm-cv')?.addEventListener('click', () => { closeStartMenu(); renderCVWindow(); });
    document.getElementById('sm-about')?.addEventListener('click', () => { closeStartMenu(); renderAboutWindow(portfolioData); });
    document.getElementById('sm-projects')?.addEventListener('click', () => { closeStartMenu(); renderProjectsWindow(portfolioData); });
    document.getElementById('sm-experiences')?.addEventListener('click', () => { closeStartMenu(); renderExperiencesWindow(portfolioData); });
    document.getElementById('sm-research')?.addEventListener('click', () => { closeStartMenu(); renderResearchWindow(portfolioData); });
    document.getElementById('sm-contact')?.addEventListener('click', () => { closeStartMenu(); renderContactWindow(portfolioData); });

    document.getElementById('sm-credits')?.addEventListener('click', () => {
      closeStartMenu();
      openWindow({
        id: 'system-credits',
        title: 'System Information & Credits',
        icon: 'assets/icons/document.svg',
        contentHTML: `
          <div class="win-content-scroll" style="line-height: 1.6; font-size: 13px;">
            <h3 style="color: #5c6063; margin-bottom: 8px;">Tio Haidar Hanif — Portfolio OS v1.0</h3>
            <p><strong>Design Inspiration:</strong> Inspired by Microsoft Windows 98 aesthetic. Windows is a registered trademark of Microsoft Corporation. This portfolio is a non-commercial personal project.</p>
            <hr style="margin: 12px 0; border: 0; border-top: 1px solid #e5e5e3;">
            <p><strong>AI Assistance Attribution:</strong> ${portfolioData.profile?.copyright || 'Proses pembuatan web ini dibantu langsung oleh AI (Antigravity).'}</p>
          </div>
        `,
        width: 480,
        height: 320
      });
    });

    document.getElementById('sm-close')?.addEventListener('click', () => {
      closeStartMenu();
      
      // Attempt native browser tab close
      try {
        window.close();
      } catch (err) {
        console.log('Browser prevented tab close:', err);
      }

      // Authentic retro CRT shutdown screen
      document.body.innerHTML = `
        <div style="background-color: #28292b; color: #c7c9ca; width: 100vw; height: 100vh; position: fixed; top: 0; left: 0; z-index: 999999; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Tahoma', sans-serif; text-align: center; padding: 20px;">
          <h1 style="font-size: 26px; color: #c7c9ca; margin-bottom: 14px; text-shadow: 2px 2px 4px #28292b;">It is now safe to close your browser tab.</h1>
          <p style="font-size: 15px; color: #cccccc; margin-bottom: 28px;">Windows Portfolio OS has been shut down.</p>
          <button onclick="location.reload()" class="win-btn" style="padding: 10px 24px; font-size: 14px; font-weight: bold; cursor: pointer; display: inline-flex; align-items: center; gap: 8px;">
            <img src="assets/icons/shutdown.svg" width="16" height="16" alt="Restart"> Restart Portfolio OS
          </button>
        </div>
      `;
    });
  }

  // Toggle Start Menu
  startBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound();
    startMenu.classList.toggle('open');
    document.getElementById('sm-programs')?.classList.remove('open');
  });

  // Close Start Menu on click outside
  document.addEventListener('click', (e) => {
    if (!startMenu?.contains(e.target) && e.target !== startBtn) {
      closeStartMenu();
    }
  });

  function closeStartMenu() {
    startMenu?.classList.remove('open');
    document.getElementById('sm-programs')?.classList.remove('open');
  }

  // Real-time Clock Timer
  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    if (clockEl) {
      clockEl.textContent = `${hours}:${minutes} ${ampm}`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}
