// ContactWindow Renderer: Renders Contact dialog & Social links

import { openWindow } from './windowManager.js';

export function renderContactWindow(data) {
  const { profile = {} } = data;

  const contentHTML = `
    <div class="win-content-scroll" style="text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 20px;">
      <img src="public/PP-Tio.jpg" alt="${profile.name}" style="width: 72px; height: 72px; border-radius: 50%; border: 2px solid #5c6063;">
      
      <div>
        <h3 style="font-size: 17px; color: #5c6063;">${profile.name}</h3>
        <p style="font-size: 13px; font-weight: bold; color: #5c6063; margin-top: 3px;">${profile.heroTagline || 'Driven By Curiosity'}</p>
      </div>

      <div style="background-color: #f3f3f2; border: 1px solid #e5e5e3; padding: 12px; font-size: 13px; color: #28292b; max-width: 400px; line-height: 1.45;">
        "${profile.contactPitch || 'Feel free to get in touch with me via LinkedIn or GitHub!'}"
      </div>

      <div style="display: flex; gap: 10px; margin-top: 8px;">
        <a href="${profile.socials?.linkedin}" target="_blank" rel="noopener" class="win-btn">
          <img src="assets/icons/linkedin.svg" width="16" height="16" alt="LinkedIn"> LinkedIn
        </a>
        <a href="${profile.socials?.github}" target="_blank" rel="noopener" class="win-btn">
          <img src="assets/icons/github.svg" width="16" height="16" alt="GitHub"> GitHub
        </a>
        <a href="${profile.socials?.instagram}" target="_blank" rel="noopener" class="win-btn">
          <img src="assets/icons/instagram.svg" width="16" height="16" alt="Instagram"> Instagram
        </a>
      </div>
    </div>
  `;

  openWindow({
    id: 'contact',
    title: 'Contact_&_Socials.msg',
    icon: 'assets/icons/envelope.svg',
    contentHTML,
    width: 440,
    height: 360
  });
}
