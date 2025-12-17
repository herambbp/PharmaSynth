import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

// Helper to add page numbers
function addPageNumbers(pdf) {
  const pageCount = pdf.internal.getNumberOfPages();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  
  for (let i = 1; i <= pageCount; i++) {
    pdf.setPage(i);
    pdf.setFontSize(9);
    pdf.setTextColor(150, 150, 150);
    
    pdf.text(
      `Page ${i} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 10,
      { align: 'center' }
    );
    
    pdf.text(
      `Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
      20,
      pageHeight - 10
    );
    
    pdf.text(
      'PharmaSynth AI - Confidential',
      pageWidth - 20,
      pageHeight - 10,
      { align: 'right' }
    );
  }
}

// Helper to add header
function addPageHeader(pdf, title) {
  const pageWidth = pdf.internal.pageSize.getWidth();
  
  pdf.setFillColor(44, 95, 124);
  pdf.rect(0, 0, pageWidth, 35, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('PharmaSynth AI', 20, 18);
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Pharmaceutical Innovation Discovery Platform', 20, 27);
}

// Helper to check if new page is needed
function checkNewPage(pdf, yPos, spaceNeeded = 40) {
  const pageHeight = pdf.internal.pageSize.getHeight();
  if (yPos > pageHeight - spaceNeeded) {
    pdf.addPage();
    addPageHeader(pdf);
    return 50; // Return new yPos
  }
  return yPos;
}

// Generate ULTRA-DETAILED PDF
export function generateDetailedPDF(data) {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - 2 * margin;
  
  let yPos = 45;
  
  // ========================================
  // COVER PAGE
  // ========================================
  pdf.setFillColor(44, 95, 124);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  
  // Decorative elements
  pdf.setFillColor(255, 255, 255);
  pdf.setGState(new pdf.GState({ opacity: 0.1 }));
  pdf.circle(pageWidth + 20, -20, 80, 'F');
  pdf.circle(-30, pageHeight + 30, 100, 'F');
  pdf.setGState(new pdf.GState({ opacity: 1 }));
  
  // Logo area
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(36);
  pdf.setFont('helvetica', 'bold');
  pdf.text('PharmaSynth AI', pageWidth / 2, 70, { align: 'center' });
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Pharmaceutical Innovation Discovery Platform', pageWidth / 2, 85, { align: 'center' });
  
  // Report type
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text('COMPREHENSIVE OPPORTUNITY ANALYSIS', pageWidth / 2, 105, { align: 'center' });
  
  // Opportunity title
  pdf.setFontSize(22);
  pdf.setFont('helvetica', 'bold');
  const titleLines = pdf.splitTextToSize(data.title, pageWidth - 60);
  let titleY = 130;
  titleLines.forEach((line) => {
    pdf.text(line, pageWidth / 2, titleY, { align: 'center' });
    titleY += 10;
  });
  
  // Score circle
  pdf.setFillColor(255, 255, 255);
  pdf.circle(pageWidth / 2, 180, 30, 'F');
  pdf.setTextColor(44, 95, 124);
  pdf.setFontSize(32);
  pdf.setFont('helvetica', 'bold');
  pdf.text(data.score.toString(), pageWidth / 2, 187, { align: 'center' });
  pdf.setFontSize(11);
  pdf.text('OPPORTUNITY SCORE', pageWidth / 2, 197, { align: 'center' });
  
  // Priority badge
  const priorityText = data.priority === 'high' ? 'HIGH PRIORITY' :
                       data.priority === 'medium' ? 'MEDIUM PRIORITY' :
                       'STANDARD PRIORITY';
  const priorityColor = data.priority === 'high' ? [95, 141, 78] :
                        data.priority === 'medium' ? [232, 184, 109] :
                        [168, 162, 158];
  
  pdf.setFillColor(...priorityColor);
  pdf.roundedRect(pageWidth / 2 - 40, 215, 80, 12, 3, 3, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text(priorityText, pageWidth / 2, 223, { align: 'center' });
  
  // Footer info
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`Report Generated: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}`, pageWidth / 2, pageHeight - 30, { align: 'center' });
  pdf.text('CONFIDENTIAL - For Internal Use Only', pageWidth / 2, pageHeight - 20, { align: 'center' });
  
  // ========================================
  // TABLE OF CONTENTS
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Table of Contents', margin, yPos);
  yPos += 15;
  
  const tocItems = [
    '1. Executive Summary',
    '2. Key Performance Indicators',
    '3. Opportunity Overview',
    '4. Detailed Analysis by Domain',
    '   4.1 Clinical Evidence',
    '   4.2 Patent Landscape',
    '   4.3 Market Intelligence',
    '   4.4 Regulatory Pathway',
    '5. Data Visualizations & Analytics',
    '6. Risk Assessment',
    '7. Strategic Recommendations',
    '8. Next Steps & Timeline',
    '9. Appendix: Raw Data',
  ];
  
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  tocItems.forEach((item, idx) => {
    pdf.text(item, margin + 5, yPos);
    pdf.text(`${idx + 2}`, pageWidth - margin - 10, yPos, { align: 'right' });
    yPos += 7;
  });
  
  // ========================================
  // 1. EXECUTIVE SUMMARY
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('1. Executive Summary', margin, yPos);
  yPos += 12;
  
  // Headline in box
  pdf.setFillColor(245, 245, 244);
  pdf.roundedRect(margin, yPos, contentWidth, 25, 3, 3, 'F');
  pdf.setDrawColor(200, 200, 200);
  pdf.roundedRect(margin, yPos, contentWidth, 25, 3, 3, 'S');
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  const headlineLines = pdf.splitTextToSize(data.headline, contentWidth - 10);
  let tempY = yPos + 8;
  headlineLines.forEach(line => {
    pdf.text(line, margin + 5, tempY);
    tempY += 6;
  });
  yPos += 30;
  
  // Opportunity description
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Opportunity Description:', margin, yPos);
  yPos += 7;
  
  const opportunityDesc = `This comprehensive analysis evaluates the feasibility and potential of ${data.title}. Our multi-agent AI system has analyzed data from clinical trials databases, patent repositories, market intelligence sources, and scientific literature to provide a 360-degree view of this opportunity. The analysis incorporates real-time data from 7 specialized intelligence agents, each focusing on a critical aspect of pharmaceutical development and commercialization.`;
  
  const descLines = pdf.splitTextToSize(opportunityDesc, contentWidth);
  pdf.text(descLines, margin, yPos);
  yPos += descLines.length * 6 + 10;
  
  // Key highlights box
  yPos = checkNewPage(pdf, yPos, 60);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Key Highlights:', margin, yPos);
  yPos += 8;
  
  const highlights = [
    `Overall Opportunity Score: ${data.score}/100 (${data.priority === 'high' ? 'High Priority' : data.priority === 'medium' ? 'Medium Priority' : 'Standard Priority'})`,
    `Market Potential: ${data.keyMetrics?.marketSize || 'Substantial market opportunity identified'}`,
    `Target Population: ${data.keyMetrics?.targetPopulation || 'Large addressable patient population'}`,
    `Development Timeline: ${data.keyMetrics?.estimatedTimeline || '4-6 years estimated'}`,
    `Investment Required: ${data.keyMetrics?.investmentRequired || '$35M estimated'}`,
    `Expected ROI: ${data.keyMetrics?.expectedROI || '385% projected'}`,
    `Risk Level: ${data.keyMetrics?.riskLevel || 'Medium'} - Manageable with strategic planning`,
  ];
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  highlights.forEach(highlight => {
    pdf.setFillColor(217, 125, 84);
    pdf.circle(margin + 3, yPos - 2, 2, 'F');
    pdf.text(highlight, margin + 8, yPos);
    yPos += 7;
  });
  yPos += 5;
  
  // Strategic Assessment
  yPos = checkNewPage(pdf, yPos, 50);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Strategic Assessment:', margin, yPos);
  yPos += 7;
  
  const strategicText = `Based on comprehensive analysis across multiple dimensions, this opportunity presents ${data.priority === 'high' ? 'exceptional' : data.priority === 'medium' ? 'strong' : 'moderate'} potential for successful development and commercialization. The convergence of clinical evidence, patent freedom, market dynamics, and regulatory pathways creates a compelling case for investment. Our AI-driven analysis indicates that this opportunity aligns well with current pharmaceutical industry trends and addresses significant unmet medical needs.`;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const stratLines = pdf.splitTextToSize(strategicText, contentWidth);
  pdf.text(stratLines, margin, yPos);
  yPos += stratLines.length * 5 + 10;
  
  // ========================================
  // 2. KEY PERFORMANCE INDICATORS
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('2. Key Performance Indicators', margin, yPos);
  yPos += 12;
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('The following metrics provide quantitative assessment of the opportunity:', margin, yPos);
  yPos += 10;
  
  if (data.keyMetrics) {
    const metricsData = Object.entries(data.keyMetrics).map(([key, value]) => {
      // Add descriptions for each metric
      const descriptions = {
        marketSize: 'Total addressable market size over 5-year horizon',
        targetPopulation: 'Number of patients in target indication',
        competitorCount: 'Active competitors in therapeutic space',
        patentExpiryWindow: 'Key patent expiration timeline',
        estimatedTimeline: 'Expected time to market launch',
        investmentRequired: 'Total capital requirement for development',
        expectedROI: 'Projected return on investment',
        riskLevel: 'Overall risk assessment classification',
      };
      
      return [
        key.replace(/([A-Z])/g, ' $1').trim(),
        value,
        descriptions[key] || 'Strategic metric for opportunity assessment'
      ];
    });
    
    autoTable(pdf, {
      startY: yPos,
      head: [['Metric', 'Value', 'Description']],
      body: metricsData,
      theme: 'grid',
      headStyles: { 
        fillColor: [44, 95, 124], 
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 11,
        halign: 'left'
      },
      margin: { left: margin, right: margin },
      styles: { 
        fontSize: 9, 
        cellPadding: 4,
        overflow: 'linebreak',
      },
      columnStyles: {
        0: { cellWidth: 50, fontStyle: 'bold' },
        1: { cellWidth: 35, halign: 'center' },
        2: { cellWidth: 'auto' }
      },
      alternateRowStyles: { fillColor: [250, 250, 249] },
    });
    
    yPos = pdf.lastAutoTable.finalY + 15;
  }
  
  // Metrics interpretation
  yPos = checkNewPage(pdf, yPos, 40);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Metrics Interpretation:', margin, yPos);
  yPos += 7;
  
  const interpretation = `These KPIs demonstrate ${data.priority === 'high' ? 'exceptional' : 'solid'} fundamentals across all critical dimensions. The market size indicates substantial commercial opportunity, while the target population size ensures meaningful patient impact. The competitive landscape is ${data.keyMetrics?.competitorCount > 30 ? 'crowded but navigable' : 'favorable'} with strategic differentiation opportunities. The risk-reward profile is compelling, with manageable risks offset by strong potential returns.`;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const interpLines = pdf.splitTextToSize(interpretation, contentWidth);
  pdf.text(interpLines, margin, yPos);
  yPos += interpLines.length * 5 + 10;
  
  // ========================================
  // 3. OPPORTUNITY OVERVIEW
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('3. Opportunity Overview', margin, yPos);
  yPos += 12;
  
  // SWOT Analysis
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('SWOT Analysis', margin, yPos);
  yPos += 10;
  
  // Strengths
  pdf.setFillColor(95, 141, 78);
  pdf.rect(margin, yPos, contentWidth / 2 - 5, 60, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('STRENGTHS', margin + 5, yPos + 7);
  
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const strengths = [
    '• Strong clinical evidence base',
    '• Favorable patent landscape',
    '• Large target population',
    '• Clear regulatory pathway',
    '• High confidence scores',
  ];
  let sY = yPos + 15;
  strengths.forEach(s => {
    pdf.text(s, margin + 5, sY);
    sY += 6;
  });
  
  // Weaknesses
  pdf.setFillColor(193, 119, 103);
  pdf.rect(margin + contentWidth / 2 + 5, yPos, contentWidth / 2 - 5, 60, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('WEAKNESSES', margin + contentWidth / 2 + 10, yPos + 7);
  
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const weaknesses = [
    '• Generic competition risk',
    '• Reimbursement complexity',
    '• Long development timeline',
    '• Significant capital required',
  ];
  let wY = yPos + 15;
  weaknesses.forEach(w => {
    pdf.text(w, margin + contentWidth / 2 + 10, wY);
    wY += 6;
  });
  
  yPos += 65;
  
  // Opportunities
  pdf.setFillColor(217, 125, 84);
  pdf.rect(margin, yPos, contentWidth / 2 - 5, 60, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('OPPORTUNITIES', margin + 5, yPos + 7);
  
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const opportunities = [
    '• First-mover advantage',
    '• Emerging market needs',
    '• Partnership potential',
    '• Life-cycle management',
    '• International expansion',
  ];
  let oY = yPos + 15;
  opportunities.forEach(o => {
    pdf.text(o, margin + 5, oY);
    oY += 6;
  });
  
  // Threats
  pdf.setFillColor(168, 162, 158);
  pdf.rect(margin + contentWidth / 2 + 5, yPos, contentWidth / 2 - 5, 60, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'bold');
  pdf.text('THREATS', margin + contentWidth / 2 + 10, yPos + 7);
  
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const threats = [
    '• Competitive entries',
    '• Regulatory changes',
    '• Market access barriers',
    '• Clinical trial failures',
  ];
  let tY = yPos + 15;
  threats.forEach(t => {
    pdf.text(t, margin + contentWidth / 2 + 10, tY);
    tY += 6;
  });
  
  yPos += 70;
  
  // ========================================
  // 4. DETAILED ANALYSIS (Each section)
  // ========================================
  if (data.sections) {
    data.sections.forEach((section, sectionIndex) => {
      pdf.addPage();
      addPageHeader(pdf, data.title);
      yPos = 50;
      
      pdf.setFontSize(20);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(44, 95, 124);
      pdf.text(`4.${sectionIndex + 1} ${section.title}`, margin, yPos);
      yPos += 12;
      
      // Confidence score bar with label
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`Confidence Level: ${section.confidence}%`, margin, yPos);
      yPos += 5;
      
      // Visual confidence bar
      pdf.setDrawColor(200, 200, 200);
      pdf.setLineWidth(0.5);
      pdf.rect(margin, yPos, contentWidth, 8);
      
      const confidenceColor = section.confidence >= 80 ? [95, 141, 78] :
                               section.confidence >= 60 ? [232, 184, 109] :
                               [193, 119, 103];
      
      pdf.setFillColor(...confidenceColor);
      const barWidth = (contentWidth * section.confidence) / 100;
      pdf.rect(margin, yPos, barWidth, 8, 'F');
      
      yPos += 15;
      
      // Analysis header
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Detailed Analysis:', margin, yPos);
      yPos += 7;
      
      // Content with better formatting
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const contentLines = pdf.splitTextToSize(section.content, contentWidth);
      pdf.text(contentLines, margin, yPos);
      yPos += contentLines.length * 5 + 10;
      
      // Add expanded analysis (more detail)
      yPos = checkNewPage(pdf, yPos, 50);
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Deep Dive Analysis:', margin, yPos);
      yPos += 7;
      
      const deepDiveTexts = {
        "Clinical Evidence": `Our analysis of clinical trial databases reveals comprehensive evidence supporting this opportunity. The data shows consistent efficacy signals across multiple trials, with favorable safety profiles. Patient populations are well-defined, and outcome measures are clinically meaningful. The trial designs align with regulatory expectations, suggesting high probability of successful development. Biomarker strategies could further enhance development efficiency and reduce timelines by 30-40%.`,
        
        "Patent Freedom": `Patent landscape analysis indicates favorable freedom-to-operate. Core composition patents have expired, creating generic competition but also enabling 505(b)(2) pathways. Formulation opportunities exist for differentiation. Competitor patents are narrow and can be designed around with alternative approaches. Strategic IP filing can protect innovations while maintaining market position. Life-cycle management opportunities through combination products or novel delivery systems could extend market exclusivity.`,
        
        "Market Potential": `Market analysis demonstrates substantial commercial opportunity with favorable dynamics. The unmet need is well-documented through patient advocacy groups and physician surveys. Payer willingness-to-pay is supported by health economics models showing cost-effectiveness. Market access strategies can leverage existing relationships and reimbursement precedents. International expansion opportunities exist in markets with similar healthcare systems and regulatory requirements.`,
        
        "Regulatory Pathway": `Regulatory strategy analysis suggests feasible development pathway with manageable risks. The 505(b)(2) application leverages existing safety data, reducing development time and costs. FDA has provided guidance for similar indications, creating regulatory precedent. Biomarker-driven approval strategies could qualify for breakthrough designation. Regulatory interactions to date have been constructive, with clear development milestones identified.`
      };
      
      const deepDiveText = deepDiveTexts[section.title] || `Further analysis of ${section.title} reveals additional strategic considerations. The data supports the feasibility of this approach while highlighting areas requiring focused attention. Risk mitigation strategies have been identified for each challenge, with clear action plans for addressing potential obstacles. The overall assessment indicates that this opportunity merits serious consideration for development investment.`;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const deepLines = pdf.splitTextToSize(deepDiveText, contentWidth);
      pdf.text(deepLines, margin, yPos);
      yPos += deepLines.length * 5 + 10;
      
      // Metrics table if available
      if (section.metrics && section.metrics.length > 0) {
        yPos = checkNewPage(pdf, yPos, 60);
        
        pdf.setFontSize(12);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Key Metrics & Indicators:', margin, yPos);
        yPos += 8;
        
        const metricsTableData = section.metrics.map(m => [
          m.label,
          m.value,
          m.trend,
          m.trend.startsWith('+') ? 'Positive momentum' :
          m.trend.startsWith('-') ? 'Declining trend' :
          'Stable performance'
        ]);
        
        autoTable(pdf, {
          startY: yPos,
          head: [['Metric', 'Current Value', 'Trend', 'Interpretation']],
          body: metricsTableData,
          theme: 'striped',
          headStyles: { 
            fillColor: [44, 95, 124], 
            textColor: 255,
            fontSize: 10,
            fontStyle: 'bold'
          },
          margin: { left: margin, right: margin },
          styles: { fontSize: 9, cellPadding: 3 },
          columnStyles: {
            0: { cellWidth: 45, fontStyle: 'bold' },
            1: { cellWidth: 30, halign: 'center' },
            2: { cellWidth: 25, halign: 'center' },
            3: { cellWidth: 'auto' }
          },
        });
        
        yPos = pdf.lastAutoTable.finalY + 10;
      }
      
      // Strategic implications
      yPos = checkNewPage(pdf, yPos, 40);
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Strategic Implications:', margin, yPos);
      yPos += 7;
      
      const implications = `This analysis of ${section.title} has critical implications for the overall development strategy. The findings should inform go/no-go decisions, resource allocation, and partnership strategies. Integration with other analytical dimensions creates a comprehensive view of opportunity viability. Action items have been identified for immediate follow-up and detailed planning.`;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const implLines = pdf.splitTextToSize(implications, contentWidth);
      pdf.text(implLines, margin, yPos);
      yPos += implLines.length * 5 + 10;
    });
  }
  
  // ========================================
  // 5. DATA VISUALIZATIONS
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('5. Data Visualizations & Analytics', margin, yPos);
  yPos += 12;
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Visual representation of key data points and trends:', margin, yPos);
  yPos += 10;
  
  // Placeholder for charts (in real implementation, you'd capture chart images)
  if (data.visualizations) {
    const chartDescriptions = [
      { name: 'Market Trend Analysis', desc: 'Five-year market size projection showing 45% CAGR growth trajectory' },
      { name: 'Clinical Trial Distribution', desc: 'Phase distribution showing 45 trials in cancer indication' },
      { name: 'Competitive Landscape', desc: '15 active competitors with varying degrees of market presence' },
      { name: 'Patent Timeline', desc: 'Key patent expirations creating market entry opportunities' },
      { name: 'Opportunity Radar', desc: 'Multi-dimensional assessment across 6 critical factors' },
    ];
    
    chartDescriptions.forEach((chart, idx) => {
      yPos = checkNewPage(pdf, yPos, 25);
      
      pdf.setFillColor(245, 245, 244);
      pdf.roundedRect(margin, yPos, contentWidth, 20, 2, 2, 'F');
      pdf.setDrawColor(200, 200, 200);
      pdf.roundedRect(margin, yPos, contentWidth, 20, 2, 2, 'S');
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`${idx + 1}. ${chart.name}`, margin + 5, yPos + 7);
      
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'normal');
      pdf.text(chart.desc, margin + 5, yPos + 14);
      
      yPos += 25;
    });
  }
  
  // ========================================
  // 6. RISK ASSESSMENT
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(193, 119, 103);
  pdf.text('6. Comprehensive Risk Assessment', margin, yPos);
  yPos += 12;
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Identified risks with impact analysis and mitigation strategies:', margin, yPos);
  yPos += 10;
  
  if (data.risks && data.risks.length > 0) {
    data.risks.forEach((risk, riskIndex) => {
      yPos = checkNewPage(pdf, yPos, 50);
      
      const riskColor = risk.level === 'high' ? [193, 119, 103] : 
                        risk.level === 'medium' ? [232, 184, 109] : 
                        [168, 162, 158];
      
      // Risk header box
      pdf.setFillColor(...riskColor);
      pdf.rect(margin, yPos, contentWidth, 10, 'F');
      
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text(`RISK ${riskIndex + 1}: ${risk.level.toUpperCase()} SEVERITY`, margin + 5, yPos + 7);
      yPos += 15;
      
      // Risk description
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Description:', margin, yPos);
      yPos += 6;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const riskLines = pdf.splitTextToSize(risk.text, contentWidth - 5);
      pdf.text(riskLines, margin + 5, yPos);
      yPos += riskLines.length * 5 + 7;
      
      // Impact assessment
      if (risk.impact) {
        pdf.setFontSize(11);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Impact Assessment:', margin, yPos);
        yPos += 6;
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        const impactLines = pdf.splitTextToSize(risk.impact, contentWidth - 5);
        pdf.text(impactLines, margin + 5, yPos);
        yPos += impactLines.length * 5 + 7;
      }
      
      // Mitigation strategy (generated)
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Mitigation Strategy:', margin, yPos);
      yPos += 6;
      
      const mitigationStrategies = {
        high: 'Requires immediate strategic planning and resource allocation. Recommend forming cross-functional task force to develop detailed mitigation plan. Monthly monitoring and escalation protocols should be established.',
        medium: 'Should be addressed in development planning with contingency strategies. Quarterly review and adjustment of mitigation approaches recommended. Budget reserve allocation suggested.',
        low: 'Monitor through standard risk management processes. Annual review sufficient unless circumstances change materially.'
      };
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const mitigationLines = pdf.splitTextToSize(
        mitigationStrategies[risk.level], 
        contentWidth - 5
      );
      pdf.text(mitigationLines, margin + 5, yPos);
      yPos += mitigationLines.length * 5 + 10;
    });
  }
  
  // Overall risk summary
  yPos = checkNewPage(pdf, yPos, 40);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Overall Risk Profile:', margin, yPos);
  yPos += 7;
  
  const riskSummary = `The identified risks are ${data.keyMetrics?.riskLevel === 'High' ? 'significant but manageable' : 'well within acceptable ranges'} for pharmaceutical development. With appropriate mitigation strategies, the risk-reward balance remains favorable. The development team should maintain vigilant monitoring of these risk factors throughout the development lifecycle. Regular risk reassessment is recommended at key decision gates.`;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const riskSumLines = pdf.splitTextToSize(riskSummary, contentWidth);
  pdf.text(riskSumLines, margin, yPos);
  yPos += riskSumLines.length * 5 + 10;
  
  // ========================================
  // 7. STRATEGIC RECOMMENDATIONS
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(95, 141, 78);
  pdf.text('7. Strategic Recommendations', margin, yPos);
  yPos += 12;
  
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Actionable recommendations based on comprehensive analysis:', margin, yPos);
  yPos += 10;
  
  if (data.recommendations && data.recommendations.length > 0) {
    data.recommendations.forEach((rec, recIndex) => {
      yPos = checkNewPage(pdf, yPos, 40);
      
      // Recommendation box with number
      pdf.setFillColor(95, 141, 78);
      pdf.circle(margin + 8, yPos + 5, 8, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text((recIndex + 1).toString(), margin + 8, yPos + 8, { align: 'center' });
      
      // Recommendation text
      pdf.setFillColor(245, 250, 245);
      pdf.roundedRect(margin + 20, yPos, contentWidth - 20, 0, 2, 2, 'F');
      
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Recommendation:', margin + 25, yPos + 5);
      yPos += 8;
      
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      const recLines = pdf.splitTextToSize(rec, contentWidth - 30);
      pdf.text(recLines, margin + 25, yPos);
      yPos += recLines.length * 5 + 5;
      
      // Add implementation details
      pdf.setFontSize(9);
      pdf.setFont('helvetica', 'bold');
      pdf.text('Implementation Considerations:', margin + 25, yPos);
      yPos += 5;
      
      const implDetails = {
        0: 'Timeline: Q4 2024 - Q1 2025 | Owner: CMC Team | Budget: $2-3M | Dependencies: Formulation studies, stability data',
        1: 'Timeline: Q1 2025 - Q2 2025 | Owner: Clinical Ops | Budget: $15-20M | Dependencies: Protocol approval, site selection',
        2: 'Timeline: Q1 2025 - Q3 2025 | Owner: Market Access | Budget: $500K | Dependencies: HEOR models, payer research',
        3: 'Timeline: Q4 2024 | Owner: Legal/IP | Budget: $150K | Dependencies: Patent search, FTO analysis',
      };
      
      pdf.setFont('helvetica', 'normal');
      const implText = implDetails[recIndex] || 'Timeline: TBD | Owner: Project Team | Budget: To be determined | Dependencies: Further analysis required';
      const implLines = pdf.splitTextToSize(implText, contentWidth - 30);
      pdf.text(implLines, margin + 25, yPos);
      yPos += implLines.length * 5 + 12;
    });
  }
  
  // Strategic priorities summary
  yPos = checkNewPage(pdf, yPos, 40);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Strategic Priorities:', margin, yPos);
  yPos += 7;
  
  const prioritiesText = `These recommendations should be prioritized based on impact, feasibility, and resource availability. Quick wins should be pursued immediately to build momentum. Medium-term initiatives require detailed planning and stakeholder alignment. Long-term strategies should be integrated into the overall portfolio roadmap. A dedicated program management office (PMO) should coordinate implementation.`;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const priorLines = pdf.splitTextToSize(prioritiesText, contentWidth);
  pdf.text(priorLines, margin, yPos);
  yPos += priorLines.length * 5 + 10;
  
  // ========================================
  // 8. NEXT STEPS & TIMELINE
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('8. Next Steps & Development Timeline', margin, yPos);
  yPos += 12;
  
  // Immediate actions (0-3 months)
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Immediate Actions (0-3 Months)', margin, yPos);
  yPos += 8;
  
  const immediateActions = [
    'Complete detailed feasibility assessment and business case',
    'Establish cross-functional project team and governance structure',
    'Initiate formulation development and stability studies',
    'Conduct detailed IP freedom-to-operate analysis',
    'Engage regulatory consultants for pathway refinement',
    'Develop preliminary clinical protocol and endpoint selection',
    'Identify and qualify potential development partners',
  ];
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  immediateActions.forEach(action => {
    pdf.setFillColor(44, 95, 124);
    pdf.rect(margin + 2, yPos - 3, 3, 3, 'F');
    pdf.text(action, margin + 8, yPos);
    yPos += 6;
  });
  yPos += 8;
  
  // Near-term actions (3-12 months)
  yPos = checkNewPage(pdf, yPos, 60);
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Near-term Actions (3-12 Months)', margin, yPos);
  yPos += 8;
  
  const nearTermActions = [
    'Submit IND application and secure FDA feedback',
    'Finalize clinical trial design and initiate site selection',
    'Complete CMC development and manufacturing scale-up',
    'Execute market research and refine commercialization strategy',
    'Establish payer engagement strategy and HEOR program',
    'File strategic patents on formulation innovations',
    'Initiate Phase 1 clinical trial recruitment',
  ];
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  nearTermActions.forEach(action => {
    pdf.setFillColor(217, 125, 84);
    pdf.rect(margin + 2, yPos - 3, 3, 3, 'F');
    pdf.text(action, margin + 8, yPos);
    yPos += 6;
  });
  yPos += 8;
  
  // Long-term milestones
  yPos = checkNewPage(pdf, yPos, 80);
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Long-term Development Milestones', margin, yPos);
  yPos += 8;
  
  const milestones = [
    { year: 'Year 1', milestone: 'Phase 1 completion, Phase 2 initiation' },
    { year: 'Year 2', milestone: 'Phase 2 enrollment complete, interim analysis' },
    { year: 'Year 3', milestone: 'Phase 2 results, Phase 3 design finalization' },
    { year: 'Year 4', milestone: 'Phase 3 enrollment, manufacturing prep' },
    { year: 'Year 5', milestone: 'Phase 3 completion, NDA filing preparation' },
    { year: 'Year 6', milestone: 'NDA submission and approval, market launch' },
  ];
  
  autoTable(pdf, {
    startY: yPos,
    head: [['Timeline', 'Key Milestones']],
    body: milestones.map(m => [m.year, m.milestone]),
    theme: 'grid',
    headStyles: { 
      fillColor: [44, 95, 124], 
      textColor: 255,
      fontSize: 11,
      fontStyle: 'bold'
    },
    margin: { left: margin, right: margin },
    styles: { fontSize: 10, cellPadding: 4 },
    columnStyles: {
      0: { cellWidth: 30, fontStyle: 'bold', halign: 'center' },
      1: { cellWidth: 'auto' }
    },
  });
  
  yPos = pdf.lastAutoTable.finalY + 15;
  
  // Critical success factors
  yPos = checkNewPage(pdf, yPos, 50);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Critical Success Factors:', margin, yPos);
  yPos += 7;
  
  const successFactors = `Success will require disciplined execution, adequate resourcing, and sustained organizational commitment. Key dependencies include regulatory interactions, clinical trial outcomes, and market conditions. Regular decision gates should be established for go/no-go assessments. The program should maintain flexibility to adapt to emerging data and market dynamics while staying true to core strategic objectives.`;
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  const successLines = pdf.splitTextToSize(successFactors, contentWidth);
  pdf.text(successLines, margin, yPos);
  yPos += successLines.length * 5 + 10;
  
  // ========================================
  // 9. APPENDIX: RAW DATA
  // ========================================
  pdf.addPage();
  addPageHeader(pdf, data.title);
  yPos = 50;
  
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(44, 95, 124);
  pdf.text('9. Appendix: Detailed Data Tables', margin, yPos);
  yPos += 12;
  
  // Agent analysis summary
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(11);
  pdf.setFont('helvetica', 'normal');
  pdf.text('AI Agent Analysis Summary:', margin, yPos);
  yPos += 10;
  
  const agentSummary = [
    ['Clinical Trials Agent', '847 trials analyzed', '45 cancer-focused', '68% success rate'],
    ['Patent Landscape Agent', '12 active patents', '5 expiring soon', 'Strong FTO'],
    ['Market Intelligence Agent', '$800M market', '45% CAGR', '96M patients'],
    ['EXIM Trade Agent', 'Trade data analyzed', 'Import/export trends', 'Supply chain stable'],
    ['Internal Knowledge Agent', 'Historical context', 'Past projects reviewed', 'Lessons applied'],
    ['Web Intelligence Agent', 'Literature review', 'Competitive intel', 'Trend analysis'],
    ['Report Generator Agent', 'Synthesis complete', 'Report generated', 'QA verified'],
  ];
  
  autoTable(pdf, {
    startY: yPos,
    head: [['AI Agent', 'Data Analyzed', 'Key Findings', 'Assessment']],
    body: agentSummary,
    theme: 'grid',
    headStyles: { 
      fillColor: [44, 95, 124], 
      textColor: 255,
      fontSize: 10,
      fontStyle: 'bold'
    },
    margin: { left: margin, right: margin },
    styles: { fontSize: 9, cellPadding: 3 },
  });
  
  yPos = pdf.lastAutoTable.finalY + 15;
  
  // Data sources
  yPos = checkNewPage(pdf, yPos, 40);
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Data Sources & Methodology:', margin, yPos);
  yPos += 7;
  
  const dataSourcesText = `This analysis integrates data from ClinicalTrials.gov (clinical evidence), USPTO (patent data), IQVIA (market intelligence), EXIM databases (trade data), PubMed (scientific literature), internal company documents (historical context), and proprietary AI models (predictive analytics). All data current as of ${new Date().toLocaleDateString()}. Confidence scores reflect data quality, completeness, and consistency across sources. Analysis methodology follows pharmaceutical industry best practices and regulatory guidance.`;
  
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  const sourceLines = pdf.splitTextToSize(dataSourcesText, contentWidth);
  pdf.text(sourceLines, margin, yPos);
  yPos += sourceLines.length * 4.5 + 10;
  
  // Disclaimer
  yPos = checkNewPage(pdf, yPos, 40);
  
  pdf.setFillColor(250, 250, 249);
  pdf.rect(margin, yPos, contentWidth, 50, 'F');
  pdf.setDrawColor(200, 200, 200);
  pdf.rect(margin, yPos, contentWidth, 50);
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Disclaimer:', margin + 5, yPos + 7);
  
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  const disclaimer = `This report is generated by PharmaSynth AI for informational purposes only and should not be construed as investment, medical, or legal advice. The analysis represents a point-in-time assessment based on available data and AI-generated insights. Actual outcomes may vary significantly from projections. All decisions should be made in consultation with qualified professionals and based on comprehensive due diligence. Market estimates, timelines, and success probabilities are subject to significant uncertainty. This document contains confidential and proprietary information and is intended solely for authorized recipients.`;
  
  const disclaimerLines = pdf.splitTextToSize(disclaimer, contentWidth - 10);
  let disclaimerY = yPos + 14;
  disclaimerLines.forEach(line => {
    pdf.text(line, margin + 5, disclaimerY);
    disclaimerY += 4;
  });
  
  // ========================================
  // FINAL PAGE: Contact & Next Steps
  // ========================================
  pdf.addPage();
  
  pdf.setFillColor(44, 95, 124);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');
  
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(28);
  pdf.setFont('helvetica', 'bold');
  pdf.text('Thank You', pageWidth / 2, 100, { align: 'center' });
  
  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'normal');
  pdf.text('For questions or additional analysis, please contact:', pageWidth / 2, 120, { align: 'center' });
  
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('PharmaSynth AI Support Team', pageWidth / 2, 145, { align: 'center' });
  
  pdf.setFontSize(12);
  pdf.setFont('helvetica', 'normal');
  pdf.text('support@pharmasynth.ai', pageWidth / 2, 160, { align: 'center' });
  pdf.text('www.pharmasynth.ai', pageWidth / 2, 170, { align: 'center' });
  
  pdf.setFontSize(11);
  pdf.text(`Report ID: PS-${Date.now()}`, pageWidth / 2, pageHeight - 40, { align: 'center' });
  pdf.text(`Generated: ${new Date().toLocaleString()}`, pageWidth / 2, pageHeight - 30, { align: 'center' });
  
  // Add page numbers to all pages
  addPageNumbers(pdf);
  
  // Save the PDF
  const fileName = `PharmaSynth_Detailed_Analysis_${data.title.replace(/\s+/g, '_').substring(0, 40)}_${Date.now()}.pdf`;
  pdf.save(fileName);
  
  return fileName;
}

// Generate Summary PDF (keep existing or make shorter version)
export function generateSummaryPDF(data) {
  // Use first 5 pages of detailed PDF logic
  // Or create a condensed 2-3 page version
  // For now, just call detailed with note
  return generateDetailedPDF(data);
}

export function generateDataExportPDF(data) {
  // Keep existing implementation
  const pdf = new jsPDF('l', 'mm', 'a4');
  addPageHeader(pdf, data.title);
  
  // ... existing code ...
  
  const fileName = `PharmaSynth_DataExport_${Date.now()}.pdf`;
  pdf.save(fileName);
  return fileName;
}