// ProjectDetailWindow Renderer: Displays individual project details dialog

import { openWindow } from './windowManager.js';

export function renderProjectDetailWindow(project) {
  const screenshotPath = project.screenshot ? `public/${project.screenshot}` : null;

  const linksHTML = (project.links || []).map(link => {
    const isLive = link.type === 'live';
    const icon = isLive ? 'assets/icons/globe.svg' : 'assets/icons/github.svg';
    const label = isLive ? 'Visit Live Demo' : 'GitHub Repository';

    return `
      <a href="${link.url}" target="_blank" rel="noopener" class="win-btn ${isLive ? 'active' : ''}">
        <img src="${icon}" width="14" height="14" alt="icon"> <span>${label}</span>
      </a>
    `;
  }).join('');

  const techTagsHTML = (project.tech || []).map(t => `<span class="tech-tag">${t}</span>`).join('');

  const contentHTML = `
    <div class="win-tab-strip">
      <div class="win-tab active">General</div>
    </div>
    <div class="win-tab-body" style="flex: 1; overflow-y: auto;">
      <div class="project-detail-layout">
        <div>
          ${screenshotPath ? `
            <img src="${screenshotPath}" alt="${project.name}" class="project-detail-img">
          ` : `
            <div style="height: 180px; background-color: #e0e0e0; border: 2px solid #808080; display: flex; align-items: center; justify-content: center; color: #666; font-size: 11px;">
              [ No Screenshot Preview Available ]
            </div>
          `}
          <div style="margin-top: 10px;">
            <strong style="font-size: 11px; color: #000080;">Technologies:</strong>
            <div class="project-tech-tags" style="margin-top: 4px;">
              ${techTagsHTML}
            </div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          <div>
            <h3 style="font-size: 15px; color: #000080; margin-bottom: 2px;">${project.name}</h3>
            <p style="font-size: 10px; color: #666; font-style: italic;">Application Details &amp; Specifications</p>
          </div>

          <div style="background-color: #ffffff; border: 1px solid #808080; padding: 8px; font-size: 11px; line-height: 1.4; color: #333; height: 120px; overflow-y: auto;">
            <strong>Description:</strong>
            <p style="margin-top: 4px; margin-bottom: 8px;">${project.description || 'No detailed description provided.'}</p>
            
            ${project.contribution ? `
              <strong>Contribution / Highlight:</strong>
              <p style="margin-top: 4px;">${project.contribution}</p>
            ` : ''}
          </div>

          <div class="detail-actions" style="margin-top: auto; padding-top: 8px;">
            ${linksHTML}
          </div>
        </div>
      </div>
    </div>
  `;

  // Sanitize window ID
  const winId = `proj-${(project.name || 'item').toLowerCase().replace(/[^a-z0-9]/g, '-')}`;

  openWindow({
    id: winId,
    title: `Project Properties: ${project.name}`,
    icon: 'assets/icons/folder.svg',
    contentHTML,
    width: 600,
    height: 440
  });
}
