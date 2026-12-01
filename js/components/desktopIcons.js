// DesktopIcons Renderer: Renders desktop icons grid, context menu, and click interactions
import { playClickSound } from './clickSound.js';
import { renderAboutWindow } from './aboutWindow.js';
import { renderProjectsWindow } from './projectsWindow.js';
import { renderExperiencesWindow } from './experiencesWindow.js';
import { renderResearchWindow } from './researchWindow.js';
import { renderContactWindow } from './contactWindow.js';
import { renderDisplayPropertiesWindow } from './displayPropertiesWindow.js';
import { renderCVWindow } from './cvWindow.js';

let wallpaperImageCache = null;
let wallpaperContrastObserversInitialized = false;

function relativeLuminance([red, green, blue]) {
  const linearize = value => {
    const normalized = value / 255;
    return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * linearize(red) + 0.7152 * linearize(green) + 0.0722 * linearize(blue);
}

function parseCssColor(color) {
  const values = color.match(/[\d.]+/g)?.slice(0, 3).map(Number);
  return values?.length === 3 ? values : [41, 43, 45];
}

function getWallpaperPixels(backgroundImage) {
  const match = backgroundImage.match(/url\(["']?(.*?)["']?\)/);
  if (!match) return null;

  let source;
  try {
    source = new URL(match[1], document.baseURI).href;
  } catch {
    return null;
  }

  if (wallpaperImageCache?.source === source) return wallpaperImageCache.pixels || null;

  wallpaperImageCache = { source, pixels: null, loading: true };
  const image = new Image();
  image.onload = () => {
    try {
      const scale = Math.min(128 / image.naturalWidth, 128 / image.naturalHeight);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d', { willReadFrequently: true });
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      wallpaperImageCache = {
        source,
        pixels: context.getImageData(0, 0, canvas.width, canvas.height),
        loading: false,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight
      };
    } catch {
      wallpaperImageCache = { source, pixels: null, loading: false };
    }
    updateDesktopLabelContrast();
  };
  image.onerror = () => {
    wallpaperImageCache = { source, pixels: null, loading: false };
    updateDesktopLabelContrast();
  };
  image.src = source;
  return null;
}

function sampleWallpaper(pixels, naturalWidth, naturalHeight, x, y, style) {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const sizing = style.backgroundSize.split(/\s+/)[0];
  const scale = sizing === 'cover'
    ? Math.max(viewportWidth / naturalWidth, viewportHeight / naturalHeight)
    : Math.min(viewportWidth / naturalWidth, viewportHeight / naturalHeight);
  const renderedWidth = naturalWidth * scale;
  const renderedHeight = naturalHeight * scale;
  const position = style.backgroundPosition.split(/\s+/);
  const offsetFor = (value, freeSpace) => {
    if (value === 'center' || value === '50%') return freeSpace / 2;
    if (value === 'right' || value === 'bottom') return freeSpace;
    if (value === 'left' || value === 'top') return 0;
    return value?.endsWith('%') ? freeSpace * parseFloat(value) / 100 : parseFloat(value) || 0;
  };
  const left = offsetFor(position[0], viewportWidth - renderedWidth);
  const top = offsetFor(position[1] || '50%', viewportHeight - renderedHeight);
  const sourceX = Math.floor((x - left) / renderedWidth * pixels.width);
  const sourceY = Math.floor((y - top) / renderedHeight * pixels.height);

  if (sourceX < 0 || sourceX >= pixels.width || sourceY < 0 || sourceY >= pixels.height) return null;
  const index = (sourceY * pixels.width + sourceX) * 4;
  return [pixels.data[index], pixels.data[index + 1], pixels.data[index + 2]];
}

function updateDesktopLabelContrast() {
  const labels = document.querySelectorAll('.desktop-icon-label');
  if (!labels.length) return;

  const bodyStyle = getComputedStyle(document.body);
  const fallbackColor = parseCssColor(bodyStyle.backgroundColor);
  const imagePixels = getWallpaperPixels(bodyStyle.backgroundImage);
  const background = imagePixels?.pixels ? imagePixels : null;

  labels.forEach(label => {
    if (label.closest('.desktop-icon.selected')) {
      label.dataset.backgroundTone = 'light';
      return;
    }

    const rect = label.getBoundingClientRect();
    const colors = [];
    for (const xRatio of [0.2, 0.5, 0.8]) {
      for (const yRatio of [0.2, 0.5, 0.8]) {
        const point = background
          ? sampleWallpaper(background.pixels, background.naturalWidth, background.naturalHeight,
            rect.left + rect.width * xRatio, rect.top + rect.height * yRatio, bodyStyle)
          : null;
        colors.push(point || fallbackColor);
      }
    }

    const luminance = colors.reduce((sum, color) => sum + relativeLuminance(color), 0) / colors.length;
    label.dataset.backgroundTone = luminance < 0.18 ? 'dark' : 'light';
  });
}

function scheduleDesktopLabelContrast() {
  requestAnimationFrame(updateDesktopLabelContrast);
}

function watchWallpaperContrast() {
  if (wallpaperContrastObserversInitialized) return;
  wallpaperContrastObserversInitialized = true;

  new MutationObserver(scheduleDesktopLabelContrast).observe(document.body, {
    attributes: true,
    attributeFilter: ['style']
  });
  window.addEventListener('resize', scheduleDesktopLabelContrast, { passive: true });
}

export function initDesktopIcons(portfolioData) {
  const desktopContainer = document.getElementById('desktop');
  if (!desktopContainer) return;

  desktopContainer.innerHTML = '';
  watchWallpaperContrast();

  // Core System Icons Configuration
  const systemIcons = [
    {
      id: 'cv',
      label: 'Curriculum Vitae',
      icon: 'assets/icons/pdf.svg',
      action: () => renderCVWindow()
    },
    {
      id: 'projects',
      label: 'My Projects',
      icon: 'assets/icons/folder.svg',
      action: () => renderProjectsWindow(portfolioData)
    },
    {
      id: 'about',
      label: 'About Me',
      icon: 'assets/icons/user.svg',
      action: () => renderAboutWindow(portfolioData)
    },
    {
      id: 'experiences',
      label: 'Experiences',
      icon: 'assets/icons/briefcase.svg',
      action: () => renderExperiencesWindow(portfolioData)
    },
    {
      id: 'research',
      label: 'Research',
      icon: 'assets/icons/beaker.svg',
      action: () => renderResearchWindow(portfolioData)
    },
    {
      id: 'contact',
      label: 'Contact Me',
      icon: 'assets/icons/envelope.svg',
      action: () => renderContactWindow(portfolioData)
    }
  ];

  // Render System Icons
  systemIcons.forEach(cfg => {
    const iconEl = document.createElement('div');
    iconEl.className = 'desktop-icon system-icon';
    iconEl.id = `icon-${cfg.id}`;
    iconEl.innerHTML = `
      <div class="desktop-icon-img-wrapper">
        <img src="${cfg.icon}" class="desktop-icon-img" alt="${cfg.label}">
      </div>
      <span class="desktop-icon-label">${cfg.label}</span>
    `;

    // Click / Tap handler
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      playClickSound();
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      iconEl.classList.add('selected');
      scheduleDesktopLabelContrast();

      // On mobile, single click triggers action
      if (window.innerWidth <= 768) {
        cfg.action();
      }
    });

    iconEl.addEventListener('dblclick', () => {
      cfg.action();
    });

    desktopContainer.appendChild(iconEl);
  });

  scheduleDesktopLabelContrast();

  // Click desktop canvas to deselect icons
  desktopContainer.addEventListener('click', (e) => {
    if (e.target === desktopContainer) {
      document.querySelectorAll('.desktop-icon').forEach(el => el.classList.remove('selected'));
      scheduleDesktopLabelContrast();
      closeContextMenu();
    }
  });

  // Desktop Right-Click Context Menu (Empty area)
  desktopContainer.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    closeContextMenu();

    const menu = document.createElement('div');
    menu.id = 'desktop-context-menu';
    menu.className = 'desktop-context-menu win-bevel-out';
    menu.style.top = `${Math.min(e.clientY, window.innerHeight - 180)}px`;
    menu.style.left = `${Math.min(e.clientX, window.innerWidth - 220)}px`;

    menu.innerHTML = `
      <div class="context-menu-item" id="ctx-arrange">
        <img src="assets/icons/folder.svg" width="14" height="14" alt="icon">
        <span>Arrange Icons</span>
      </div>
      <div class="context-menu-item" id="ctx-refresh">
        <img src="assets/icons/properties.svg" width="14" height="14" alt="icon">
        <span>Refresh Desktop</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-about">
        <img src="assets/icons/user.svg" width="14" height="14" alt="icon">
        <span>About Me (Profile)</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" id="ctx-properties">
        <img src="assets/icons/properties.svg" width="14" height="14" alt="icon">
        <span>Properties (Display)</span>
      </div>
    `;

    document.body.appendChild(menu);

    menu.querySelector('#ctx-arrange')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
    });

    menu.querySelector('#ctx-refresh')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      initDesktopIcons(portfolioData);
    });

    menu.querySelector('#ctx-about')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      renderAboutWindow(portfolioData);
    });

    menu.querySelector('#ctx-properties')?.addEventListener('click', () => {
      playClickSound();
      closeContextMenu();
      renderDisplayPropertiesWindow();
    });
  });

  document.addEventListener('click', closeContextMenu);

  function closeContextMenu() {
    document.getElementById('desktop-context-menu')?.remove();
  }
}
