import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

export async function generatePDFReport(data) {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  
  let yPos = margin;
  
  // Header
  pdf.setFillColor(44, 95, 124);
  pdf.rect(0, 0, pageWidth, 40, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.text('PharmaSynth AI', margin, 20);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Pharmaceutical Innovation Discovery Report', margin, 30);
  
  yPos = 50;
  
  // Title
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text(data.title, margin, yPos);
  yPos += 10;
  
  // Score badge
  pdf.setFillColor(95, 141, 78);
  pdf.roundedRect(margin, yPos, 40, 15, 3, 3, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Score: ${data.score}`, margin + 5, yPos + 10);
  
  yPos += 25;
  
  // Executive Summary
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Executive Summary', margin, yPos);
  yPos += 8;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const summaryText = pdf.splitTextToSize(data.headline, pageWidth - 2 * margin);
  pdf.text(summaryText, margin, yPos);
  yPos += summaryText.length * 5 + 10;
  
  // Key Metrics Table
  if (yPos > pageHeight - 60) {
    pdf.addPage();
    yPos = margin;
  }
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Metrics', margin, yPos);
  yPos += 8;
  
  const metricsData = [
    ['Market Size', data.keyMetrics?.marketSize || 'N/A'],
    ['Target Population', data.keyMetrics?.targetPopulation || 'N/A'],
    ['Investment Required', data.keyMetrics?.investmentRequired || 'N/A'],
    ['Expected ROI', data.keyMetrics?.expectedROI || 'N/A'],
    ['Timeline', data.keyMetrics?.estimatedTimeline || 'N/A'],
    ['Risk Level', data.keyMetrics?.riskLevel || 'N/A'],
  ];
  
  pdf.autoTable({
    startY: yPos,
    head: [['Metric', 'Value']],
    body: metricsData,
    theme: 'striped',
    headStyles: { fillColor: [44, 95, 124], textColor: 255 },
    margin: { left: margin, right: margin },
    styles: { fontSize: 10 },
  });
  
  yPos = pdf.lastAutoTable.finalY + 15;
  
  // Detailed Analysis
  if (data.sections) {
    data.sections.forEach((section, index) => {
      if (yPos > pageHeight - 50) {
        pdf.addPage();
        yPos = margin;
      }
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(44, 95, 124);
      pdf.text(`${index + 1}. ${section.title}`, margin, yPos);
      yPos += 7;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      const contentText = pdf.splitTextToSize(section.content, pageWidth - 2 * margin);
      pdf.text(contentText, margin, yPos);
      yPos += contentText.length * 5 + 3;
      
      // Confidence indicator
      pdf.setFontSize(9);
      pdf.setTextColor(100, 100, 100);
      pdf.text(`Confidence: ${section.confidence}%`, margin, yPos);
      yPos += 10;
    });
  }
  
  // Risks
  if (data.risks && data.risks.length > 0) {
    if (yPos > pageHeight - 60) {
      pdf.addPage();
      yPos = margin;
    }
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(193, 119, 103);
    pdf.text('Risk Assessment', margin, yPos);
    yPos += 8;
    
    data.risks.forEach((risk, index) => {
      if (yPos > pageHeight - 20) {
        pdf.addPage();
        yPos = margin;
      }
      
      const riskColor = risk.level === 'high' ? [193, 119, 103] : 
                        risk.level === 'medium' ? [232, 184, 109] : 
                        [168, 162, 158];
      
      pdf.setFillColor(...riskColor);
      pdf.circle(margin + 2, yPos - 1, 2, 'F');
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      const riskText = pdf.splitTextToSize(risk.text, pageWidth - 2 * margin - 10);
      pdf.text(riskText, margin + 7, yPos);
      yPos += riskText.length * 5 + 5;
    });
    
    yPos += 5;
  }
  
  // Recommendations
  if (data.recommendations && data.recommendations.length > 0) {
    if (yPos > pageHeight - 60) {
      pdf.addPage();
      yPos = margin;
    }
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(95, 141, 78);
    pdf.text('Strategic Recommendations', margin, yPos);
    yPos += 8;
    
    data.recommendations.forEach((rec, index) => {
      if (yPos > pageHeight - 20) {
        pdf.addPage();
        yPos = margin;
      }
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(0, 0, 0);
      pdf.text(`${index + 1}.`, margin, yPos);
      const recText = pdf.splitTextToSize(rec, pageWidth - 2 * margin - 10);
      pdf.text(recText, margin + 7, yPos);
      yPos += recText.length * 5 + 5;
    });
  }
  
  // Footer
  const totalPages = pdf.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setFontSize(9);
    pdf.setTextColor(150, 150, 150);
    pdf.text(
      `Page ${i} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
    pdf.text(
      `Generated on ${new Date().toLocaleDateString()}`,
      margin,
      pageHeight - 10
    );
    pdf.text(
      'PharmaSynth AI',
      pageWidth - margin,
      pageHeight - 10,
      { align: 'right' }
    );
  }
  
  // Save
  const fileName = `PharmaSynth_Report_${data.title.replace(/\s+/g, '_')}_${Date.now()}.pdf`;
  pdf.save(fileName);
  
  return fileName;
}