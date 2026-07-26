// SystemPropertiesWindow Renderer: Renders System Properties dialog for My Computer

import { openWindow } from './windowManager.js';

export function renderSystemPropertiesWindow(data) {
  const { profile = {} } = data;

  const contentHTML = `
    <div class="win-tab-strip">
      <div class="win-tab active">General</div>
    </div>
    <div class="win-tab-body" style="font-size: 11px; line-height: 1.5;">
      <div style="display: flex; gap: 16px; align-items: flex-start; margin-bottom: 16px;">
        <img src="assets/icons/computer.svg" width="48" height="48" alt="System">
        <div>
          <h3 style="color: #000080; font-size: 13px;">System:</h3>
          <p>Microsoft Windows 98 Second Edition</p>
          <p>Portfolio OS Version 4.10.2222 A</p>
          <p style="margin-top: 8px;"><strong>Registered to:</strong></p>
          <p>${profile.name || 'Tio Haidar Hanif'}</p>
          <p>Telkom University — RPL</p>
        </div>
      </div>

      <div style="border-top: 1px solid #808080; padding-top: 12px; margin-top: 12px;">
        <h3 style="color: #000080; font-size: 12px; margin-bottom: 4px;">Computer Specifications:</h3>
        <p>• <strong>Developer Profile:</strong> AI-Augmented Software Engineer</p>
        <p>• <strong>Tagline:</strong> "${profile.heroTagline || 'Driven By Curiosity'}"</p>
        <p>• <strong>Primary Engine:</strong> Vanilla HTML5, CSS3, ES6 JavaScript</p>
        <p>• <strong>Memory (RAM):</strong> 640.0 KB Conventional Memory</p>
        <p>• <strong>Attribution:</strong> ${profile.copyright || 'Proses pembuatan web ini dibantu langsung oleh AI (Antigravity).'}</p>
      </div>
    </div>
  `;

  openWindow({
    id: 'system-properties',
    title: 'System Properties',
    icon: 'assets/icons/computer.svg',
    contentHTML,
    width: 460,
    height: 380
  });
}
