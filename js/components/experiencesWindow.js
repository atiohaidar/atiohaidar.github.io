// ExperiencesWindow Renderer: Renders Work Experience, Education, and Organizations

import { openWindow } from './windowManager.js';

export function renderExperiencesWindow(data) {
  const { experiences = [], education = [], rekamJejak = [] } = data;

  const expHTML = experiences.map(item => `
    <div style="background-color: #f8f9fa; border-left: 3px solid #000080; padding: 12px; margin-bottom: 12px; box-shadow: 1px 1px 2px rgba(0,0,0,0.1);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 4px;">
        <strong style="font-size: 14px; color: #000080;">${item.title}</strong>
        <span style="font-size: 11px; font-weight: bold; background-color: #e0e0e0; padding: 2px 6px; border-radius: 2px;">${item.date}</span>
      </div>
      <div style="font-size: 12px; font-weight: bold; color: #404040; margin-top: 3px;">${item.company}</div>
      <p style="font-size: 13px; color: #222; margin-top: 6px; line-height: 1.45;">${item.description}</p>
    </div>
  `).join('');

  const eduHTML = education.map(item => `
    <div style="background-color: #f8f9fa; border-left: 3px solid #e6ad00; padding: 12px; margin-bottom: 12px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <strong style="font-size: 14px; color: #000080;">${item.degree}</strong>
        <span style="font-size: 11px; font-weight: bold; background-color: #e0e0e0; padding: 2px 6px;">${item.date}</span>
      </div>
      <div style="font-size: 12px; font-weight: bold; color: #404040; margin-top: 3px;">${item.institution}</div>
    </div>
  `).join('');

  const orgHTML = rekamJejak.map(item => `
    <div style="background-color: #ffffff; border: 1px solid #c0c0c0; padding: 10px; margin-bottom: 10px;">
      <strong style="font-size: 13px; color: #000080;">${item.name} (${item.startDate || item['start-date'] || '2021'} - ${item.endDate || item['end-date'] || '2025'})</strong>
      <ul style="padding-left: 20px; margin-top: 6px; font-size: 12px; color: #222; line-height: 1.45;">
        ${(item.participation || []).map(p => `<li>${p}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  const contentHTML = `
    <div class="win-content-scroll">
      <div style="margin-bottom: 16px;">
        <h3 style="font-size: 13px; color: #000080; border-bottom: 2px solid #000080; padding-bottom: 4px; margin-bottom: 10px; font-weight: bold;">
          Education &amp; Degree
        </h3>
        ${eduHTML}
      </div>

      <div style="margin-bottom: 16px;">
        <h3 style="font-size: 13px; color: #000080; border-bottom: 2px solid #000080; padding-bottom: 4px; margin-bottom: 10px; font-weight: bold;">
          Academic &amp; Work Experience
        </h3>
        ${expHTML}
      </div>

      <div>
        <h3 style="font-size: 13px; color: #000080; border-bottom: 2px solid #000080; padding-bottom: 4px; margin-bottom: 10px; font-weight: bold;">
          Organizational Activity / Rekam Jejak
        </h3>
        ${orgHTML}
      </div>
    </div>
  `;

  openWindow({
    id: 'experiences',
    title: 'Experiences.doc - WordPad',
    icon: 'assets/icons/briefcase.svg',
    contentHTML,
    width: 700,
    height: 560
  });
}
