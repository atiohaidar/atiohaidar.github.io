// WindowManager Engine: Handles creation, dragging, focus, minimize, maximize, and taskbar sync

import { playClickSound } from './clickSound.js';

let highestZIndex = 10;
const openWindows = new Map();
let cascadeOffset = 0;

export function openWindow({ id, title, icon, contentHTML, width = 640, height = 480 }) {
  playClickSound();

  // If window already exists, bring it to front and un-minimize
  if (openWindows.has(id)) {
    const winEl = openWindows.get(id);
    winEl.classList.remove('minimized');
    focusWindow(id);
    return winEl;
  }

  // Create Window Element
  const winEl = document.createElement('div');
  winEl.className = 'win-window win-bevel-out';
  winEl.id = `window-${id}`;

  // Check mobile / tablet mode
  const isMobile = window.innerWidth <= 768;
  if (isMobile) {
    winEl.classList.add('maximized');
  } else {
    // Cascade window position
    const topPos = 40 + (cascadeOffset % 120);
    const leftPos = 120 + (cascadeOffset % 160);
    cascadeOffset += 24;

    winEl.style.width = `${Math.min(width, window.innerWidth - 40)}px`;
    winEl.style.height = `${Math.min(height, window.innerHeight - 80)}px`;
    winEl.style.top = `${topPos}px`;
    winEl.style.left = `${leftPos}px`;
  }

  // Build Window Inner HTML
  winEl.innerHTML = `
    <div class="win-titlebar" id="drag-handle-${id}">
      <div class="win-titlebar-title">
        <img src="${icon}" width="14" height="14" alt="icon">
        <span>${title}</span>
      </div>
      <div class="win-titlebar-controls">
        <button class="win-titlebar-btn btn-min" title="Minimize">_</button>
        <button class="win-titlebar-btn btn-max" title="Maximize">□</button>
        <button class="win-titlebar-btn btn-close" title="Close">×</button>
      </div>
    </div>
    <div class="win-body">
      ${contentHTML}
    </div>
  `;

  // Append to Desktop
  document.getElementById('desktop').appendChild(winEl);
  openWindows.set(id, winEl);

  // Bind Window Controls
  const minBtn = winEl.querySelector('.btn-min');
  const maxBtn = winEl.querySelector('.btn-max');
  const closeBtn = winEl.querySelector('.btn-close');

  minBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound();
    winEl.classList.add('minimized');
    updateTaskbarTabs();
  });

  maxBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound();
    winEl.classList.toggle('maximized');
  });

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    playClickSound();
    closeWindow(id);
  });

  // Click inside window brings to focus
  winEl.addEventListener('mousedown', () => {
    focusWindow(id);
  });

  // Make Titlebar Draggable
  makeDraggable(winEl, winEl.querySelector(`#drag-handle-${id}`));

  // Focus newly opened window & sync taskbar
  focusWindow(id);
  updateTaskbarTabs();

  return winEl;
}

export function focusWindow(id) {
  const winEl = openWindows.get(id);
  if (!winEl) return;

  highestZIndex += 1;
  winEl.style.zIndex = highestZIndex;

  // Set active class on window
  document.querySelectorAll('.win-window').forEach(w => w.classList.add('inactive'));
  winEl.classList.remove('inactive');

  updateTaskbarTabs(id);
}

export function closeWindow(id) {
  const winEl = openWindows.get(id);
  if (winEl) {
    winEl.remove();
    openWindows.delete(id);
    updateTaskbarTabs();
  }
}

export function getOpenWindows() {
  return openWindows;
}

// Enable Draggable Titlebar
function makeDraggable(winEl, handleEl) {
  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  handleEl.addEventListener('mousedown', (e) => {
    if (winEl.classList.contains('maximized') || window.innerWidth <= 768) return;
    isDragging = true;
    offsetX = e.clientX - winEl.offsetLeft;
    offsetY = e.clientY - winEl.offsetTop;

    const onMouseMove = (moveEvent) => {
      if (!isDragging) return;
      let newLeft = moveEvent.clientX - offsetX;
      let newTop = moveEvent.clientY - offsetY;

      // Keep within viewport bounds
      newTop = Math.max(0, Math.min(newTop, window.innerHeight - 80));
      newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - 100));

      winEl.style.left = `${newLeft}px`;
      winEl.style.top = `${newTop}px`;
    };

    const onMouseUp = () => {
      isDragging = false;
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });
}

// Update Taskbar Tabs
function updateTaskbarTabs(activeId = null) {
  const container = document.getElementById('taskbar-items');
  if (!container) return;

  container.innerHTML = '';

  openWindows.forEach((winEl, id) => {
    const titleText = winEl.querySelector('.win-titlebar-title span')?.textContent || id;
    const iconSrc = winEl.querySelector('.win-titlebar-title img')?.src || 'assets/icons/document.svg';
    const isMinimized = winEl.classList.contains('minimized');
    const isFocused = !isMinimized && (activeId === id || winEl.style.zIndex == highestZIndex);

    const btn = document.createElement('button');
    btn.className = `win-btn taskbar-item ${isFocused ? 'active' : ''}`;
    btn.innerHTML = `<img src="${iconSrc}" alt="icon"><span>${titleText}</span>`;

    btn.addEventListener('click', () => {
      playClickSound();
      if (isMinimized) {
        winEl.classList.remove('minimized');
        focusWindow(id);
      } else if (isFocused) {
        winEl.classList.add('minimized');
        updateTaskbarTabs();
      } else {
        focusWindow(id);
      }
    });

    container.appendChild(btn);
  });
}
