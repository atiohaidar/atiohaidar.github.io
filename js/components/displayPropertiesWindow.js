// DisplayPropertiesWindow Renderer: Renders Display Properties dialog (Background Theme)

import { openWindow } from './windowManager.js';
import { playClickSound } from './clickSound.js';

export function renderDisplayPropertiesWindow() {
  const contentHTML = `
    <div class="win-tab-strip">
      <div class="win-tab active">Background</div>
    </div>
    <div class="win-tab-body" style="font-size: 11px;">
      <p style="margin-bottom: 8px;"><strong>Select a desktop background color:</strong></p>
      
      <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px;">
        <button class="win-btn" onclick="document.body.style.backgroundColor='#008080'">Teal Classic (Default)</button>
        <button class="win-btn" onclick="document.body.style.backgroundColor='#000080'">Navy Blue</button>
        <button class="win-btn" onclick="document.body.style.backgroundColor='#408080'">Teal Light</button>
        <button class="win-btn" onclick="document.body.style.backgroundColor='#333333'">Dark Charcoal</button>
        <button class="win-btn" onclick="document.body.style.backgroundColor='#551a8b'">Retro Purple</button>
      </div>

      <div style="border-top: 1px solid #808080; padding-top: 10px; color: #555;">
        <p>Display Resolution: Responsive Viewport</p>
        <p>Colors: True Color (32 bit)</p>
      </div>
    </div>
  `;

  openWindow({
    id: 'display-properties',
    title: 'Display Properties',
    icon: 'assets/icons/document.svg',
    contentHTML,
    width: 440,
    height: 300
  });
}
