// App Entry Point

import { loadAllData } from './data/dataLoader.js';
import { initDesktopIcons } from './components/desktopIcons.js';
import { initTaskbar } from './components/taskbar.js';
import { renderAboutWindow } from './components/aboutWindow.js';
import { openWindow } from './components/windowManager.js';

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
    openWindow({
      id: 'welcome-guide',
      title: "Welcome to Tio's Portfolio OS",
      icon: 'assets/icons/document.svg',
      contentHTML: `
        <div class="win-content-scroll" style="display: flex; flex-direction: column; gap: 12px; padding: 16px;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <img src="public/PP-Tio.jpg" style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid #000080;" alt="Avatar">
            <div>
              <h2 style="font-size: 15px; color: #000080;">Welcome, Visitor! 👋</h2>
              <p style="font-size: 11px; color: #404040;">Explorer &amp; Software Engineering Portfolio of <strong>Tio Haidar Hanif</strong>.</p>
            </div>
          </div>

          <hr style="border: 0; border-top: 1px solid #c0c0c0;">

          <div>
            <strong style="font-size: 11px; color: #000080;">📌 Navigation Guide:</strong>
            <ul style="padding-left: 18px; margin-top: 6px; font-size: 11px; line-height: 1.6; color: #333;">
              <li>Double-click <strong style="color: #e6ad00;">"My Projects"</strong> to view software repositories &amp; live demos.</li>
              <li>Open <strong style="color: #000080;">"About_Me.txt"</strong> to learn about background &amp; core values.</li>
              <li>Check <strong style="color: #000080;">"Experiences.doc"</strong> for academic &amp; teaching assistant history.</li>
              <li>Click the <strong style="color: #000080;">Start button</strong> at the bottom left for quick links &amp; credits.</li>
            </ul>
          </div>

          <div style="margin-top: 8px; text-align: center;">
            <button class="win-btn active" onclick="document.querySelector('#window-welcome-guide .btn-close').click()" style="padding: 6px 20px;">
              Let's Explore!
            </button>
          </div>
        </div>
      `,
      width: 460,
      height: 360
    });
  }, 300);
});
