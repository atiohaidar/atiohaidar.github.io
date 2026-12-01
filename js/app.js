// App Entry Point

import { loadAllData } from './data/dataLoader.js';
import { initDesktopIcons } from './components/desktopIcons.js';
import { initTaskbar } from './components/taskbar.js';
import { renderProjectsWindow } from './components/projectsWindow.js';
import { renderCVWindow } from './components/cvWindow.js';
import { openWindow, closeWindow } from './components/windowManager.js';

document.addEventListener('DOMContentLoaded', async () => {
  // Load Portfolio JSON Data
  const portfolioData = await loadAllData();
  if (!portfolioData) {
    console.error('Failed to load portfolio dataset.');
    return;
  }

  // Initialize Desktop Icons & Taskbar
  initDesktopIcons(portfolioData);
  initTaskbar(portfolioData);

  // Automatically open initial Welcome Popup Window
  setTimeout(() => {
    const winEl = openWindow({
      id: 'welcome-guide',
      title: "Welcome to Tio's Portfolio OS",
      icon: 'assets/icons/document.svg',
      contentHTML: `
        <div class="win-content-scroll" style="display: flex; flex-direction: column; gap: 14px; padding: 18px;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <img src="public/PP-Tio.jpg" style="width: 56px; height: 56px; border-radius: 50%; border: 2px solid #5c6063;" alt="Avatar">
            <div>
              <h2 style="font-size: 17px; color: #5c6063;">Welcome, Visitor!</h2>
              <p style="font-size: 13px; color: #5f6265; margin-top: 2px;">Explorer &amp; Software Engineering Portfolio of <strong>Tio Haidar Hanif</strong>.</p>
            </div>
          </div>

          <hr style="border: 0; border-top: 1px solid #e5e5e3;">

          <div>
            <strong style="font-size: 13px; color: #5c6063;">Navigation Guide:</strong>
            <ul style="padding-left: 18px; margin-top: 8px; font-size: 13px; line-height: 1.65; color: #28292b;">
              <li>Click <strong style="color: #5c6063;">"Curriculum Vitae"</strong> to view or download Tio's CV inside the app.</li>
              <li>Click or Double-click <strong style="color: #5c6063;">"My Projects"</strong> to view software repositories &amp; live demos.</li>
              <li>Open <strong style="color: #5c6063;">"About_Me.txt"</strong> to learn about background &amp; core values.</li>
              <li>Check <strong style="color: #5c6063;">"Experiences.doc"</strong> for academic &amp; teaching assistant history.</li>
              <li>Click the <strong style="color: #5c6063;">Start button</strong> at the bottom left for programs &amp; system options.</li>
            </ul>
          </div>

          <div style="margin-top: 10px; text-align: center; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button id="welcome-cv-btn" class="win-btn" style="padding: 8px 20px; font-size: 13px; color: #5c6063; font-weight: bold; display: inline-flex; align-items: center; gap: 6px;">
              <img src="assets/icons/pdf.svg" width="14" height="14" alt="CV"> View CV (PDF)
            </button>
            <button id="welcome-explore-btn" class="win-btn" style="padding: 8px 24px; font-size: 13px; display: inline-flex; align-items: center; gap: 6px;">
              <img src="assets/icons/folder.svg" width="14" height="14" alt="Explore"> Open Explorer
            </button>
          </div>
        </div>
      `,
      width: 540,
      height: 420
    });

    winEl.querySelector('#welcome-cv-btn')?.addEventListener('click', () => {
      renderCVWindow();
    });

    winEl.querySelector('#welcome-explore-btn')?.addEventListener('click', () => {
      closeWindow('welcome-guide');
      renderProjectsWindow(portfolioData);
    });
  }, 300);
});
