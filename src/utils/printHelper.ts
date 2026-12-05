/**
 * Reliable isolated iframe printing utility
 * Solves parent viewport clipping, overflow-hidden restrictions, and iframe sandbox issues.
 */
export const printHtmlContent = (htmlContent: string, title: string = 'KRA_KPI_Chart_DYPCOE') => {
  try {
    let iframe = document.getElementById('kra-kpi-print-frame') as HTMLIFrameElement;
    if (iframe) {
      iframe.remove();
    }

    iframe = document.createElement('iframe');
    iframe.id = 'kra-kpi-print-frame';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      window.print();
      return;
    }

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <title>${title}</title>
          <style>
            @page {
              size: A4 portrait;
              margin: 8mm 8mm 8mm 8mm;
            }
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            body {
              font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              color: #000000;
              background: #ffffff;
              margin: 0;
              padding: 0;
              font-size: 11px;
              line-height: 1.35;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              page-break-inside: auto;
              margin-bottom: 8px;
            }
            tr {
              page-break-inside: avoid;
              page-break-after: auto;
            }
            th, td {
              border: 1px solid #000000;
              padding: 4px 6px;
              vertical-align: top;
            }
            .bg-slate-100 {
              background-color: #f1f5f9 !important;
            }
            .bg-slate-200 {
              background-color: #e2e8f0 !important;
            }
            .bg-slate-50 {
              background-color: #f8fafc !important;
            }
            .grid { display: grid; }
            .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
            .gap-8 { gap: 2rem; }
            .gap-6 { gap: 1.5rem; }
            .gap-4 { gap: 1rem; }
            .gap-2 { gap: 0.5rem; }
            .flex { display: flex; }
            .flex-col { flex-direction: column; }
            .items-center { align-items: center; }
            .items-end { align-items: flex-end; }
            .justify-between { justify-content: space-between; }
            .justify-end { justify-content: flex-end; }
            .flex-1 { flex: 1 1 0%; }
            .h-20 { height: 5rem; }
            .min-h-\[60px\] { min-height: 60px; }
            .border { border: 1px solid #000000; }
            .border-2 { border: 2px solid #000000; }
            .border-b { border-bottom: 1px solid #000000; }
            .border-b-2 { border-bottom: 2px solid #000000; }
            .border-t { border-top: 1px solid #000000; }
            .border-t-2 { border-top: 2px solid #000000; }
            .border-r { border-right: 1px solid #000000; }
            .border-black { border-color: #000000 !important; }
            .p-1 { padding: 0.25rem; }
            .p-1\.5 { padding: 0.375rem; }
            .p-2 { padding: 0.5rem; }
            .p-3 { padding: 0.75rem; }
            .p-4 { padding: 1rem; }
            .p-6 { padding: 1.5rem; }
            .pt-1 { padding-top: 0.25rem; }
            .pt-2 { padding-top: 0.5rem; }
            .pt-4 { padding-top: 1rem; }
            .pt-8 { padding-top: 2rem; }
            .pb-0\.5 { padding-bottom: 0.125rem; }
            .pb-1 { padding-bottom: 0.25rem; }
            .space-y-1 > * + * { margin-top: 0.25rem; }
            .space-y-2 > * + * { margin-top: 0.5rem; }
            .space-y-4 > * + * { margin-top: 1rem; }
            .space-y-5 > * + * { margin-top: 1.25rem; }
            .space-y-6 > * + * { margin-top: 1.5rem; }
            .space-y-8 > * + * { margin-top: 2rem; }
            .whitespace-pre-wrap { white-space: pre-wrap; }
            .font-serif { font-family: Georgia, Cambria, "Times New Roman", Times, serif; }
            .italic { font-style: italic; }
            .text-sm { font-size: 0.875rem; }
            .text-xs { font-size: 0.75rem; }
            .text-\[11px\] { font-size: 11px; }
            .text-\[10px\] { font-size: 10px; }
            .no-print { display: none !important; }
          </style>
        </head>
        <body>
          ${htmlContent}
        </body>
      </html>
    `);
    doc.close();

    // Trigger printing after assets/DOM render
    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch (err) {
        console.warn('Iframe print failed, falling back to window.print', err);
        window.print();
      }
    }, 200);
  } catch (err) {
    console.warn('Print helper error, invoking window.print', err);
    window.print();
  }
};
