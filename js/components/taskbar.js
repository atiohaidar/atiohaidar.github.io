// Taskbar & Start Menu Controller

import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderCVWindow } from './cvWindow.js';
import { openWindow } from './windowManager.js';

export function initTaskbar(portfolioData) {
  const startBtn = document.getElementById('start-btn');
  const startMenu = document.getElementById('start-menu');
  const clockEl = document.getElementById('clock-display');
  const startMenuList = document.getElementById('start-menu-list');

  // Customize Start Button Image with PP-Tio.jpg as requested by user
  if (startBtn) {
    startBtn.innerHTML = `
      <img src="public/PP-Tio.jpg" alt="Tio Avatar" style="width: 18px; height: 18px; border-radius: 50%; border: 1px solid #000080; object-fit: cover;">
      Start
    `;
  }

  // Populate Start Menu Items
  if (startMenuList) {
    startMenuList.innerHTML = `
      <!-- User profile header card inside start menu -->
      <div style="padding: 8px 12px; background: #e0e0e0; border-bottom: 1px solid #808080; margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
        <img src="public/PP-Tio.jpg" style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid #000080; object-fit: cover;" alt="Avatar">
        <div>
          <strong style="font-size: 11px; color: #000080; display: block;">Tio Haidar Hanif</strong>
          <span style="font-size: 9px; color: #666;">Software Engineer</span>
        </div>
      </div>

      <div class="start-menu-item" id="sm-cv">
        <img src="assets/icons/pdf.svg" alt="icon"> Curriculum Vitae (CV.pdf)
      </div>
      <div class="start-menu-item" id="sm-about">
        <img src="assets/icons/document.svg" alt="icon"> About Me
      </div>
      <div class="start-menu-item" id="sm-projects">
        <img src="assets/icons/folder.svg" alt="icon"> My Projects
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
        ℹ️ About Portfolio OS (Credits)
      </div>
      <div class="start-menu-item" id="sm-close">
        🚪 Close OS / Exit
      </div>
    `;

    // Bind Start Menu Item Handlers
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
            <h3 style="color: #000080; margin-bottom: 8px;">Tio Haidar Hanif — Portfolio OS v1.0</h3>
            <p><strong>Design Inspiration:</strong> Inspired by Microsoft Windows 98 aesthetic. Windows is a registered trademark of Microsoft Corporation. This portfolio is a non-commercial personal project.</p>
            <hr style="margin: 12px 0; border: 0; border-top: 1px solid #c0c0c0;">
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

      // If browser security prevents window.close(), display authentic retro CRT shutdown screen
      document.body.innerHTML = `
        <div style="background-color: #000000; color: #ffaa00; width: 100vw; height: 100vh; position: fixed; top: 0; left: 0; z-index: 999999; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: 'Tahoma', sans-serif; text-align: center; padding: 20px;">
          <h1 style="font-size: 26px; color: #ffaa00; margin-bottom: 14px; text-shadow: 2px 2px 4px #000;">It is now safe to close your browser tab.</h1>
          <p style="font-size: 15px; color: #cccccc; margin-bottom: 28px;">Windows Portfolio OS has been shut down.</p>
          <button onclick="location.reload()" class="win-btn" style="padding: 10px 24px; font-size: 14px; font-weight: bold; cursor: pointer;">
            🔄 Restart Portfolio OS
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
  });

  // Close Start Menu on click outside
  document.addEventListener('click', (e) => {
    if (!startMenu?.contains(e.target) && e.target !== startBtn) {
      closeStartMenu();
    }
  });

  function closeStartMenu() {
    startMenu?.classList.remove('open');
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
