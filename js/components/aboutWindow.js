// AboutWindow Renderer: Renders About Me content using about.json, profile.json, and PP-Tio.jpg photo

import { openWindow } from './windowManager.js';

export function renderAboutWindow(data) {
  const { profile, about } = data;

  const coreValuesHTML = about.coreValues.map(v => `
    <div style="margin-bottom: 8px;">
      <strong style="color: #000080;">• ${v.title}:</strong>
      <span style="color: #333;">${v.description}</span>
    </div>
  `).join('');

  const interestsHTML = about.interests.map(i => `
    <div style="margin-bottom: 6px;">
      <strong style="color: #000080;">• ${i.title}:</strong>
      <span style="color: #333;">${i.description}</span>
    </div>
  `).join('');

  const paragraphsHTML = about.description.map(p => `
    <p style="margin-bottom: 10px; line-height: 1.5; color: #222;">${p}</p>
  `).join('');

  const contentHTML = `
    <div class="win-content-scroll">
      <div class="profile-header">
        <img src="public/PP-Tio.jpg" alt="${profile.name}" class="profile-avatar">
        <div>
          <h2 style="font-size: 16px; color: #000080; margin-bottom: 2px;">${profile.name}</h2>
          <p style="font-size: 11px; font-weight: bold; color: #e6ad00;">${profile.heroTagline}</p>
          <p style="font-size: 11px; color: #666; margin-top: 4px;">${profile.heroBio}</p>
        </div>
      </div>

      <div style="margin-bottom: 16px;">
        <h3 style="font-size: 13px; color: #000080; border-bottom: 1px solid #c0c0c0; padding-bottom: 4px; margin-bottom: 8px;">
          👨‍💻 About Me
        </h3>
        ${paragraphsHTML}
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="win-tab-body">
          <h4 style="font-size: 12px; color: #000080; margin-bottom: 8px; font-weight: bold;">
            💡 Core Values
          </h4>
          ${coreValuesHTML}
        </div>
        <div class="win-tab-body">
          <h4 style="font-size: 12px; color: #000080; margin-bottom: 8px; font-weight: bold;">
            🎯 Personal Interests
          </h4>
          ${interestsHTML}
        </div>
      </div>

      <div style="border-top: 1px solid #c0c0c0; padding-top: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
        <div>
          <span style="font-weight: bold; color: #333;">Connect with me:</span>
        </div>
        <div style="display: flex; gap: 8px;">
          <a href="${profile.socials.linkedin}" target="_blank" rel="noopener" class="win-btn">
            <img src="assets/icons/linkedin.svg" width="14" height="14" alt="LinkedIn"> LinkedIn
          </a>
          <a href="${profile.socials.github}" target="_blank" rel="noopener" class="win-btn">
            <img src="assets/icons/github.svg" width="14" height="14" alt="GitHub"> GitHub
          </a>
          <a href="${profile.socials.instagram}" target="_blank" rel="noopener" class="win-btn">
            <img src="assets/icons/instagram.svg" width="14" height="14" alt="Instagram"> Instagram
          </a>
        </div>
      </div>
    </div>
  `;

  openWindow({
    id: 'about-me',
    title: 'About_Me.txt - Notepad',
    icon: 'assets/icons/document.svg',
    contentHTML,
    width: 620,
    height: 500
  });
}
