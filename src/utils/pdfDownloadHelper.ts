import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface GeneratePdfOptions {
  filename?: string;
  title?: string;
  orientation?: 'portrait' | 'landscape';
}

const DEFAULT_PRINT_STYLES = `
  box-sizing: border-box;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  color: #000000;
  background: #ffffff;
  font-size: 11px;
  line-height: 1.35;
`;

const EMBEDDED_TABLE_STYLES = `
  <style>
    * {
      box-sizing: border-box !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body, div, table {
      color: #000000;
      background-color: #ffffff;
    }
    table {
      width: 100% !important;
      border-collapse: collapse !important;
      margin-bottom: 8px !important;
    }
    th, td {
      border: 1px solid #000000 !important;
      padding: 4px 6px !important;
      vertical-align: top !important;
      color: #000000 !important;
    }
    .bg-slate-100 { background-color: #f1f5f9 !important; }
    .bg-slate-200 { background-color: #e2e8f0 !important; }
    .bg-slate-50 { background-color: #f8fafc !important; }
    .border-black { border-color: #000000 !important; }
    .border-2 { border-width: 2px !important; }
    .border-b-2 { border-bottom-width: 2px !important; }
    .border-t-2 { border-top-width: 2px !important; }
    .font-black { font-weight: 900 !important; }
    .font-bold { font-weight: 700 !important; }
    .font-semibold { font-weight: 600 !important; }
    .text-center { text-align: center !important; }
    .text-right { text-align: right !important; }
    .text-left { text-align: left !important; }
    .whitespace-pre-wrap { white-space: pre-wrap !important; }
    .h-20 { height: 5rem !important; }
    .min-h-\\[60px\\] { min-height: 60px !important; }
    .no-print { display: none !important; }
  </style>
`;

/**
 * Downloads an HTMLElement directly as a multi-page high-resolution PDF.
 */
export async function downloadElementAsPdf(
  element: HTMLElement,
  options: GeneratePdfOptions = {}
): Promise<boolean> {
  const {
    filename = 'Document.pdf',
    orientation = 'portrait',
  } = options;

  try {
    const isLandscape = orientation === 'landscape';

    // Wait for any pending images
    const images = element.querySelectorAll('img');
    const imagePromises = Array.from(images).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      });
    });
    await Promise.all(imagePromises);

    // High resolution canvas capture
    const canvas = await html2canvas(element, {
      scale: 2, // 2x retina sharpness
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: Math.max(element.scrollWidth, 900),
    });

    const pdf = new jsPDF({
      orientation: isLandscape ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = isLandscape ? 297 : 210;
    const pageHeight = isLandscape ? 210 : 297;
    const margin = 8; // 8mm margin
    const contentWidth = pageWidth - margin * 2;
    const contentHeight = pageHeight - margin * 2;

    const imgHeight = (canvas.height * contentWidth) / canvas.width;

    if (imgHeight <= contentHeight) {
      // Single page document
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      pdf.addImage(imgData, 'JPEG', margin, margin, contentWidth, imgHeight, undefined, 'FAST');
    } else {
      // Multi-page document
      const canvasPageHeight = (canvas.width * contentHeight) / contentWidth;
      const totalPages = Math.ceil(canvas.height / canvasPageHeight);

      for (let page = 0; page < totalPages; page++) {
        const sourceY = page * canvasPageHeight;
        const sourceHeight = Math.min(canvasPageHeight, canvas.height - sourceY);
        
        // Skip tiny remaining slivers (< 10px) that result in blank trailing pages
        if (sourceHeight < 15 && page > 0) continue;

        if (page > 0) {
          pdf.addPage('a4', isLandscape ? 'landscape' : 'portrait');
        }

        const actualPageContentHeight = (sourceHeight * contentWidth) / canvas.width;

        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = canvasPageHeight;
        const ctx = pageCanvas.getContext('2d');

        if (ctx) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
          ctx.drawImage(
            canvas,
            0,
            sourceY,
            canvas.width,
            sourceHeight,
            0,
            0,
            canvas.width,
            sourceHeight
          );

          const pageImgData = pageCanvas.toDataURL('image/jpeg', 0.95);
          pdf.addImage(
            pageImgData,
            'JPEG',
            margin,
            margin,
            contentWidth,
            actualPageContentHeight,
            undefined,
            'FAST'
          );
        }
      }
    }

    const cleanFilename = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
    pdf.save(cleanFilename);
    return true;
  } catch (error) {
    console.error('Failed to download element as PDF:', error);
    return false;
  }
}

/**
 * Downloads raw HTML content as a PDF directly to user's device.
 */
export async function downloadHtmlAsPdf(
  htmlContent: string,
  options: GeneratePdfOptions = {}
): Promise<boolean> {
  let container: HTMLDivElement | null = null;
  try {
    container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '-99999px';
    container.style.top = '0';
    container.style.width = options.orientation === 'landscape' ? '1120px' : '820px';
    container.style.backgroundColor = '#ffffff';
    container.style.color = '#000000';
    container.style.zIndex = '-9999';
    container.style.cssText += DEFAULT_PRINT_STYLES;
    
    container.innerHTML = `
      ${EMBEDDED_TABLE_STYLES}
      <div style="padding: 16px; background: #ffffff; color: #000000;">
        ${htmlContent}
      </div>
    `;
    document.body.appendChild(container);

    // Allow browser layout engine to paint DOM tree
    await new Promise((resolve) => setTimeout(resolve, 80));

    const success = await downloadElementAsPdf(container, options);
    return success;
  } finally {
    if (container && document.body.contains(container)) {
      document.body.removeChild(container);
    }
  }
}
