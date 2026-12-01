// ResearchWindow Renderer: Renders Research & AI Sharing articles

import { openWindow } from './windowManager.js';

export function renderResearchWindow(data) {
  const { research = [] } = data;

  const itemsHTML = research.map(item => {
    const typeBadges = {
      'Proceeding': 'Proceeding',
      'Skripsi': 'Skripsi / Thesis',
      'Sharing': 'Tech Sharing'
    };
    const badgeText = typeBadges[item.type] || item.type;

    const linksHTML = (item.links || []).map(link => {
      const isDoi = link.type?.toLowerCase() === 'doi';
      const icon = isDoi ? 'assets/icons/document.svg' : 'assets/icons/globe.svg';
      const labelText = isDoi ? 'Read DOI Publication' : 'Read Article / Repository';

      return `
        <a href="${link.url}" target="_blank" rel="noopener" class="win-btn" style="text-decoration: none; margin-top: 10px; display: inline-flex; align-items: center; gap: 8px;">
          <img src="${icon}" width="14" height="14" alt="icon">
          <span>${labelText}</span>
        </a>
      `;
    }).join('');

    return `
      <div style="background-color: #f3f3f2; border: 1px solid #e5e5e3; padding: 16px; margin-bottom: 16px; box-shadow: 1px 1px 3px rgba(0,0,0,0.08); display: flex; flex-direction: column; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 11px; font-weight: bold; background-color: #5c6063; color: #ffffff; padding: 3px 10px; border-radius: 2px;">
            ${badgeText}
          </span>
        </div>

        <h4 style="font-size: 16px; color: #5c6063; line-height: 1.4; margin-top: 2px; font-weight: bold;">
          ${item.title}
        </h4>
        
        <p style="font-size: 13px; color: #28292b; line-height: 1.5;">
          ${item.description || ''}
        </p>
        
        ${item.contribution ? `
          <div style="font-size: 12.5px; color: #28292b; background-color: #eceeef; border-left: 4px solid #0284c7; padding: 10px 12px; margin-top: 4px; line-height: 1.45;">
            <strong style="color: #0369a1;">Contribution:</strong> ${item.contribution}
          </div>
        ` : ''}

        <div style="margin-top: 4px;">
          ${linksHTML}
        </div>
      </div>
    `;
  }).join('');

  const contentHTML = `
    <div class="win-content-scroll" style="padding: 20px;">
      <h3 style="font-size: 16px; color: #5c6063; border-bottom: 2px solid #5c6063; padding-bottom: 6px; margin-bottom: 16px; font-weight: bold;">
        Research, Publications &amp; Tech Sharing
      </h3>
      ${itemsHTML}
    </div>
  `;

  openWindow({
    id: 'research',
    title: 'Research_&_Publications.txt - Notepad',
    icon: 'assets/icons/beaker.svg',
    contentHTML,
    width: 720,
    height: 560
  });
}
