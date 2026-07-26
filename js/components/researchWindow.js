// ResearchWindow Renderer: Renders Research & AI Sharing articles

import { openWindow } from './windowManager.js';

export function renderResearchWindow(data) {
  const { research = [] } = data;

  const itemsHTML = research.map(item => {
    const linksHTML = (item.links || []).map(link => `
      <a href="${link.url}" target="_blank" rel="noopener" class="win-btn active" style="margin-top: 6px; display: inline-flex;">
        🔗 Read Article / Repository
      </a>
    `).join('');

    return `
      <div style="background-color: #f8f9fa; border: 1px solid #c0c0c0; padding: 12px; margin-bottom: 12px; box-shadow: 1px 1px 3px rgba(0,0,0,0.1);">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 4px;">
          <span style="font-size: 9px; font-weight: bold; background-color: #000080; color: #ffffff; padding: 2px 6px; border-radius: 2px;">${item.type}</span>
        </div>
        <h4 style="font-size: 13px; color: #000080; margin-bottom: 6px;">${item.title}</h4>
        
        <p style="font-size: 11px; color: #333; line-height: 1.4; margin-bottom: 6px;">${item.description || ''}</p>
        
        ${item.contribution ? `
          <div style="font-size: 10px; color: #555; background-color: #e0f2fe; border-left: 2px solid #0284c7; padding: 6px; margin-bottom: 6px;">
            <strong>Contribution:</strong> ${item.contribution}
          </div>
        ` : ''}

        ${linksHTML}
      </div>
    `;
  }).join('');

  const contentHTML = `
    <div class="win-content-scroll">
      <h3 style="font-size: 14px; color: #000080; border-bottom: 2px solid #000080; padding-bottom: 4px; margin-bottom: 12px;">
        🧪 Research, Thesis &amp; Tech Sharing
      </h3>
      ${itemsHTML}
    </div>
  `;

  openWindow({
    id: 'research',
    title: 'Research_&_Publications.txt - Notepad',
    icon: 'assets/icons/beaker.svg',
    contentHTML,
    width: 600,
    height: 480
  });
}
