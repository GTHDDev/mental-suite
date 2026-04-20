
/**
 * Sistema de Exportación Clínica (Nativo)
 * Genera un PDF de alta fidelidad mediante el motor de impresión del navegador.
 * Compatible con colores OKLCH y renderizado vectorial de texto.
 */
export const printClinicalReport = (elementId: string) => {
  const content = document.getElementById(elementId);
  if (!content) return;

  const printWindow = window.open('', '_blank', 'width=1000,height=800');
  if (!printWindow) {
    alert('Por favor, permita las ventanas emergentes para generar el reporte.');
    return;
  }

  // Estilos CSS Inline con colores RGB/HEX para máxima compatibilidad
  const styles = `
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
      body { 
        font-family: 'Inter', sans-serif; 
        color: #0f172a; 
        padding: 20px;
        line-height: 1.5;
      }
      .report-container { max-width: 800px; margin: 0 auto; }
      .header { border-bottom: 4px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: flex-end; }
      .title { font-size: 32px; font-weight: 900; letter-spacing: -1px; margin: 0; color: #1e1b4b; }
      .subtitle { font-size: 10px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 2px; }
      .section-title { font-size: 12px; font-weight: 900; text-transform: uppercase; background: #f1f5f9; padding: 8px 12px; border-left: 4px solid #0f172a; margin: 25px 0 15px 0; }
      table { width: 100%; border-collapse: collapse; margin: 15px 0; font-size: 12px; }
      th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
      th { background: #f8fafc; font-weight: 900; color: #475569; }
      .risk-badge { font-weight: 900; text-transform: uppercase; font-size: 10px; padding: 4px 8px; border-radius: 4px; color: white; }
      .risk-Bajo { background: #10b981; }
      .risk-Moderado { background: #f59e0b; }
      .risk-Alto { background: #ef4444; }
      .risk-Crítico { background: #7f1d1d; }
      .footer-notice { margin-top: 50px; font-size: 9px; color: #94a3b8; font-style: italic; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 20px; }
      @media print {
        body { padding: 0; }
        .no-print { display: none; }
      }
    </style>
  `;

  printWindow.document.write('<html><head><title>Reporte Clínico - Mental Suite</title>');
  printWindow.document.write(styles);
  printWindow.document.write('</head><body>');
  printWindow.document.write('<div class="report-container">');
  printWindow.document.write(content.innerHTML);
  printWindow.document.write('<div class="footer-notice">Este documento es un reporte técnico generado por el Protocolo de Intervención en Adicciones. Su contenido es confidencial.</div>');
  printWindow.document.write('</div>');
  printWindow.document.write('</body></html>');

  printWindow.document.close();
  
  // Esperar a que carguen las fuentes/estilos antes de imprimir
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 500);
};
