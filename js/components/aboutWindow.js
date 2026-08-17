// AboutWindow Renderer: Renders About Me content using about.json, profile.json, and PP-Tio.jpg photo

import { openWindow } from './windowManager.js';
import { renderCVWindow } from './cvWindow.js';

export function renderAboutWindow(data) {
  const { profile = {}, about = {} } = data;

  const coreValuesHTML = (about.coreValues || []).map(v => `
    <div style="margin-bottom: 8px;">
      <strong style="color: #000080;">• ${v.title}:</strong>
      <span style="color: #333;">${v.description}</span>
    </div>
  `).join('');

  const interestsHTML = (about.interests || []).map(i => `
    <div style="margin-bottom: 6px;">
      <strong style="color: #000080;">• ${i.title}:</strong>
      <span style="color: #333;">${i.description}</span>
    </div>
  `).join('');

  const paragraphsHTML = (about.description || []).map(p => `
    <p style="margin-bottom: 10px; line-height: 1.5; color: #222;">${p}</p>
  `).join('');

  const contentHTML = `
    <div class="win-content-scroll">
      <div class="profile-header">
        <img src="public/PP-Tio.jpg" alt="${profile.name || 'Tio Haidar Hanif'}" class="profile-avatar">
        <div style="flex: 1;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
            <div>
              <h2 style="font-size: 16px; color: #000080; margin-bottom: 2px;">${profile.name || 'Tio Haidar Hanif'}</h2>
              <p style="font-size: 11px; font-weight: bold; color: #000080; margin-top: 2px;">${profile.heroTagline || 'Driven By Curiosity'}</p>
            </div>
            <button id="about-open-cv-btn" class="win-btn" style="padding: 4px 10px; font-size: 11px; color: #000080; font-weight: bold; display: inline-flex; align-items: center; gap: 6px;">
              <img src="assets/icons/pdf.svg" width="14" height="14" alt="CV"> View CV (PDF)
            </button>
          </div>
          <p style="font-size: 11px; color: #404040; margin-top: 6px; line-height: 1.4;">${profile.heroBio || ''}</p>
        </div>
      </div>

      <div style="margin-bottom: 16px;">
        <h3 style="font-size: 13px; color: #000080; border-bottom: 1px solid #c0c0c0; padding-bottom: 4px; margin-bottom: 10px; font-weight: bold;">
          Professional Overview
        </h3>
        ${paragraphsHTML}
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="win-tab-body">
          <h4 style="font-size: 12px; color: #000080; margin-bottom: 8px; font-weight: bold;">
            Core Values
          </h4>
          ${coreValuesHTML}
        </div>
        <div class="win-tab-body">
          <h4 style="font-size: 12px; color: #000080; margin-bottom: 8px; font-weight: bold;">
            Personal Focus &amp; Interests
          </h4>
          ${interestsHTML}
        </div>
      </div>

      ${profile.contactPitch ? `
        <div style="background-color: #f8f9fa; border-left: 3px solid #000080; padding: 10px; margin-bottom: 16px; font-size: 11px; color: #333; line-height: 1.4;">
          <em>"${profile.contactPitch}"</em>
        </div>
      ` : ''}

      <div style="border-top: 1px solid #c0c0c0; padding-top: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
        <div>
          <span style="font-weight: bold; color: #333; font-size: 11px;">Connect with Tio:</span>
        </div>
        <div style="display: flex; gap: 8px;">
          ${profile.socials?.linkedin ? `
            <a href="${profile.socials.linkedin}" target="_blank" rel="noopener" class="win-btn">
              <img src="assets/icons/linkedin.svg" width="14" height="14" alt="LinkedIn"> LinkedIn
            </a>
          ` : ''}
          ${profile.socials?.github ? `
            <a href="${profile.socials.github}" target="_blank" rel="noopener" class="win-btn">
              <img src="assets/icons/github.svg" width="14" height="14" alt="GitHub"> GitHub
            </a>
          ` : ''}
          ${profile.socials?.instagram ? `
            <a href="${profile.socials.instagram}" target="_blank" rel="noopener" class="win-btn">
              <img src="assets/icons/instagram.svg" width="14" height="14" alt="Instagram"> Instagram
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `;

  const winEl = openWindow({
    id: 'about-me',
    title: 'About_Me.txt - Notepad',
    icon: 'assets/icons/document.svg',
    contentHTML,
    width: 720,
    height: 560
  });

  winEl.querySelector('#about-open-cv-btn')?.addEventListener('click', () => {
    renderCVWindow();
  });
}
