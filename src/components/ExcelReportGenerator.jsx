import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

export async function generateExcelReport(data) {
  const workbook = XLSX.utils.book_new();

  // Sheet 1: Executive Summary
  const summaryData = [
    ['PharmaSynth AI - Opportunity Analysis Report'],
    [''],
    ['Opportunity Title', data.title],
    ['Overall Score', data.score],
    ['Priority Level', data.priority],
    ['Generated On', new Date().toLocaleDateString()],
    [''],
    ['Key Metrics'],
    ...Object.entries(data.keyMetrics || {}).map(([key, value]) => [
      key.replace(/([A-Z])/g, ' $1').trim(),
      value
    ])
  ];

  const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
  XLSX.utils.book_append_sheet(workbook, summarySheet, 'Executive Summary');

  // Sheet 2: Detailed Analysis
  const analysisData = [
    ['Section', 'Content', 'Confidence %']
  ];
  
  data.sections?.forEach(section => {
    analysisData.push([
      section.title,
      section.content,
      section.confidence
    ]);
    
    if (section.metrics) {
      section.metrics.forEach(metric => {
        analysisData.push([
          `  - ${metric.label}`,
          metric.value,
          metric.trend
        ]);
      });
    }
  });

  const analysisSheet = XLSX.utils.aoa_to_sheet(analysisData);
  XLSX.utils.book_append_sheet(workbook, analysisSheet, 'Detailed Analysis');

  // Sheet 3: Market Data
  if (data.visualizations?.marketTrend) {
    const marketData = [
      ['Year', 'Market Size ($B)'],
      ...data.visualizations.marketTrend.map(d => [d.year, d.value])
    ];
    const marketSheet = XLSX.utils.aoa_to_sheet(marketData);
    XLSX.utils.book_append_sheet(workbook, marketSheet, 'Market Trend');
  }

  // Sheet 4: Clinical Trials
  if (data.visualizations?.trialPhases) {
    const trialsData = [
      ['Phase', 'Count'],
      ...data.visualizations.trialPhases.map(d => [d.name, d.value])
    ];
    const trialsSheet = XLSX.utils.aoa_to_sheet(trialsData);
    XLSX.utils.book_append_sheet(workbook, trialsSheet, 'Clinical Trials');
  }

  // Sheet 5: Risks
  if (data.risks) {
    const risksData = [
      ['Risk Level', 'Description', 'Impact'],
      ...data.risks.map(r => [r.level.toUpperCase(), r.text, r.impact || 'N/A'])
    ];
    const risksSheet = XLSX.utils.aoa_to_sheet(risksData);
    XLSX.utils.book_append_sheet(workbook, risksSheet, 'Risk Assessment');
  }

  // Sheet 6: Recommendations
  if (data.recommendations) {
    const recsData = [
      ['#', 'Recommendation'],
      ...data.recommendations.map((rec, idx) => [idx + 1, rec])
    ];
    const recsSheet = XLSX.utils.aoa_to_sheet(recsData);
    XLSX.utils.book_append_sheet(workbook, recsSheet, 'Recommendations');
  }

  // Generate and download
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, `PharmaSynth_Report_${data.title.replace(/\s+/g, '_')}_${Date.now()}.xlsx`);
}