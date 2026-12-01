// ProjectsWindow Renderer: Windows Explorer view of 30+ projects

import { openWindow } from './windowManager.js';
import { renderProjectDetailWindow } from './projectDetailWindow.js';
import { playClickSound } from './clickSound.js';

export function renderProjectsWindow(data) {
  const projects = data.projects || [];

  // Separate projects with screenshot (top grid) and without (bottom list)
  const featuredProjects = projects.filter(p => p.screenshot);
  const compactProjects = projects.filter(p => !p.screenshot);

  // Build Top Featured Grid HTML
  const featuredHTML = featuredProjects.map((p, index) => {
    const techTags = (p.tech || []).slice(0, 3).map(t => `<span class="tech-tag">${t}</span>`).join('');
    return `
      <div class="project-card win-bevel-out" data-project-idx="${projects.indexOf(p)}">
        <img src="public/${p.screenshot}" alt="${p.name}" class="project-card-thumb" loading="lazy">
        <div class="project-card-title">${p.name}</div>
        <div class="project-card-desc">${p.description}</div>
        <div class="project-tech-tags">${techTags}</div>
      </div>
    `;
  }).join('');

  // Build Bottom Compact List HTML
  const compactHTML = compactProjects.map((p) => {
    const techTags = (p.tech || []).slice(0, 3).join(', ');
    return `
      <div class="compact-project-row" data-project-idx="${projects.indexOf(p)}">
        <div style="display: flex; align-items: center; gap: 8px;">
          <img src="assets/icons/document.svg" width="14" height="14" alt="doc">
          <strong style="font-size: 13px;">${p.name}</strong>
          <span style="font-size: 11px; color: #5f6265; margin-left: 4px;">[${techTags}]</span>
        </div>
        <span style="font-size: 11px; font-weight: bold; color: #5c6063;">Properties...</span>
      </div>
    `;
  }).join('');

  const contentHTML = `
    <div class="win-explorer-layout">
      <!-- Left Web View Sidebar -->
      <div class="win-explorer-sidebar">
        <h3>My Projects</h3>
        <p>Explore ${projects.length} software projects, applications, &amp; research experiments.</p>
        
        <div style="background: rgba(0,0,0,0.2); padding: 10px; border-radius: 3px; font-size: 11px; margin-top: auto; line-height: 1.45;">
          <strong>Explorer Guide:</strong><br>
          • Featured projects with screenshots are displayed at the top.<br>
          • Click any item to open its full properties dialog.
        </div>
      </div>

      <!-- Right Explorer Content Grid -->
      <div class="win-explorer-content">
        <div>
          <div class="projects-section-title">Featured Projects (${featuredProjects.length})</div>
          <div class="projects-grid" style="margin-top: 8px;">
            ${featuredHTML}
          </div>
        </div>

        <div style="margin-top: 12px;">
          <div class="projects-section-title">Other Repositories &amp; Projects (${compactProjects.length})</div>
          <div class="compact-projects-list" style="margin-top: 8px;">
            ${compactHTML}
          </div>
        </div>
      </div>
    </div>
  `;

  const winEl = openWindow({
    id: 'my-projects',
    title: 'C:\\Users\\atiohaidar\\Desktop\\My Projects',
    icon: 'assets/icons/folder.svg',
    contentHTML,
    width: 980,
    height: 660
  });

  // Attach Click Handlers to project items
  winEl.querySelectorAll('[data-project-idx]').forEach(el => {
    el.addEventListener('click', () => {
      playClickSound();
      const idx = parseInt(el.getAttribute('data-project-idx'), 10);
      if (projects[idx]) {
        renderProjectDetailWindow(projects[idx]);
      }
    });
  });
}
