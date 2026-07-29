// CVWindow Renderer: Displays CV.pdf inside a Windows 98 floating document window

import { openWindow } from './windowManager.js';

export function renderCVWindow() {
  const cvPath = 'public/CV.pdf';

  const contentHTML = `
    <div style="display: flex; flex-direction: column; height: 100%; width: 100%; gap: 6px; box-sizing: border-box;">
      <!-- Toolbar Header -->
      <div class="win-bevel-out" style="padding: 6px 10px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; background-color: #c0c0c0; flex-shrink: 0;">
        <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; font-weight: bold; color: #000080;">
          <img src="assets/icons/pdf.svg" width="16" height="16" alt="PDF Icon">
          <span>Tio_Haidar_Hanif_CV.pdf</span>
        </div>
        
        <div style="display: flex; align-items: center; gap: 8px;">
          <a href="${cvPath}" target="_blank" rel="noopener" class="win-btn" style="text-decoration: none; padding: 4px 10px; font-size: 11px; display: inline-flex; align-items: center; gap: 4px;">
            ↗️ Open Fullscreen
          </a>
          <a href="${cvPath}" download="Tio_Haidar_Hanif_CV.pdf" class="win-btn" style="text-decoration: none; padding: 4px 10px; font-size: 11px; display: inline-flex; align-items: center; gap: 4px; font-weight: bold; color: #000080;">
            📥 Download PDF
          </a>
        </div>
      </div>

      <!-- Embedded PDF Viewer Container -->
      <div class="win-bevel-in" style="flex: 1; min-height: 380px; position: relative; background-color: #525659; overflow: hidden; display: flex; flex-direction: column;">
        <iframe 
          src="${cvPath}#toolbar=1&navpanes=0" 
          title="Tio Haidar Hanif CV PDF"
          style="width: 100%; height: 100%; border: none; flex: 1;"
        ></iframe>
        
        <!-- Mobile/Fallback Notice -->
        <div style="background-color: #fff8e1; border-top: 1px solid #ffe082; padding: 6px 12px; font-size: 11px; color: #5d4037; text-align: center; flex-shrink: 0;">
          💡 PDF preview not displaying? <a href="${cvPath}" target="_blank" style="color: #000080; font-weight: bold;">Click here to open CV in new tab</a> or download it directly.
        </div>
      </div>
    </div>
  `;

  return openWindow({
    id: 'cv-viewer',
    title: 'CV_Tio_Haidar_Hanif.pdf - Acrobat PDF Viewer',
    icon: 'assets/icons/pdf.svg',
    contentHTML,
    width: 820,
    height: 620
  });
}
