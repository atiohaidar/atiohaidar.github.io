// ContactWindow Renderer: Renders Contact dialog & Social links

import { openWindow } from './windowManager.js';

export function renderContactWindow(data) {
  const { profile = {} } = data;

  const contentHTML = `
    <div class="win-content-scroll" style="text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 20px;">
      <img src="public/PP-Tio.jpg" alt="${profile.name}" style="width: 64px; height: 64px; border-radius: 50%; border: 2px solid #000080;">
      
      <div>
        <h3 style="font-size: 15px; color: #000080;">${profile.name}</h3>
        <p style="font-size: 11px; color: #666; margin-top: 2px;">${profile.heroTagline || 'Driven By Curiosity'}</p>
      </div>

      <div style="background-color: #f8f9fa; border: 1px stroke #c0c0c0; padding: 10px; font-size: 11px; color: #333; max-width: 360px; line-height: 1.4;">
        "${profile.contactPitch || 'Feel free to get in touch with me via LinkedIn or GitHub!'}"
      </div>

      <div style="display: flex; gap: 10px; margin-top: 8px;">
        <a href="${profile.socials?.linkedin}" target="_blank" rel="noopener" class="win-btn active">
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
