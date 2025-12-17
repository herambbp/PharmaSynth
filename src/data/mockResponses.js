export const mockResponses = {
  "find repurposing opportunities for metformin": {
    thinking_time: 3500,
    agents: [
      { name: "Clinical Trials Agent", status: "analyzing", duration: 1200 },
      { name: "Patent Landscape Agent", status: "searching", duration: 1500 },
      { name: "Market Intelligence Agent", status: "calculating", duration: 1800 },
      { name: "Web Intelligence Agent", status: "researching", duration: 1000 },
    ],
    response: {
      type: "opportunity",
      headline: "High-Potential Repurposing Opportunity Identified",
      title: "Metformin for Cancer Prevention in Pre-Diabetic Population",
      score: 87,
      priority: "high",
      // CHART DATA
      visualizations: {
        marketTrend: [
          { year: '2024', value: 2.8 },
          { year: '2025', value: 3.2 },
          { year: '2026', value: 4.1 },
          { year: '2027', value: 5.8 },
          { year: '2028', value: 8.0 },
        ],
        trialPhases: [
          { name: 'Phase I', value: 5 },
          { name: 'Phase II', value: 12 },
          { name: 'Phase III', value: 6 },
          { name: 'Phase IV', value: 22 },
        ],
        opportunityRadar: [
          { dimension: 'Market Size', value: 85 },
          { dimension: 'Unmet Need', value: 92 },
          { dimension: 'Patent Freedom', value: 88 },
          { dimension: 'Clinical Evidence', value: 90 },
          { dimension: 'Regulatory Path', value: 78 },
          { dimension: 'Competition', value: 65 },
        ],
        patentTimeline: [
          { year: '2024', patents: 2 },
          { year: '2025', patents: 5 },
          { year: '2026', patents: 8 },
          { year: '2027', patents: 3 },
          { year: '2028', patents: 1 },
        ],
        competitiveLandscape: [
          { name: 'Cancer Prev.', competitors: 15 },
          { name: 'Diabetes', competitors: 45 },
          { name: 'Anti-aging', competitors: 8 },
          { name: 'PCOS', competitors: 12 },
        ],
      },
      sections: [
        {
          title: "Clinical Evidence",
          icon: "microscope",
          content: "847 active trials identified, with 45 specifically targeting cancer indications. Recent Nature Medicine study (Oct 2024) shows 31% reduction in colorectal cancer risk. 300% increase in cancer prevention trials since 2020.",
          confidence: 92,
        },
        {
          title: "Patent Freedom",
          icon: "shield-check",
          content: "Original compound patents expired in 2002. Limited formulation IP barriers identified. One competitor filing (Competitor X, Jan 2024) for extended-release cancer indication requires strategic consideration.",
          confidence: 88,
        },
        {
          title: "Market Potential",
          icon: "trending-up",
          content: "Addressable population: 96M pre-diabetic patients (US). No approved preventive cancer therapies in market. Projected market opportunity: $800M over 5-year horizon.",
          confidence: 85,
        },
        {
          title: "Regulatory Pathway",
          icon: "file-check",
          content: "505(b)(2) application feasible due to extensive existing safety database. Biomarker-driven approval strategy recommended. Accelerated pathway potential given prevention indication.",
          confidence: 78,
        },
      ],
      risks: [
        { level: "medium", text: "Generic competition on standard formulation" },
        { level: "medium", text: "Reimbursement challenges for prevention indication" },
        { level: "low", text: "Competitor X IP conflict (avoidable with alternative formulation)" },
      ],
      recommendations: [
        "Develop novel extended-release or transdermal formulation to differentiate from generics",
        "Design biomarker-driven clinical trial for regulatory efficiency",
        "Engage payers early on health economics value proposition",
        "File provisional patents on formulation innovations immediately",
      ],
    },
  },
  
  "which respiratory diseases show high burden but low competition": {
    thinking_time: 2800,
    agents: [
      { name: "Market Intelligence Agent", status: "analyzing", duration: 1200 },
      { name: "Clinical Trials Agent", status: "searching", duration: 1400 },
      { name: "Patent Landscape Agent", status: "reviewing", duration: 1000 },
    ],
    response: {
      type: "comparison",
      headline: "White Space Analysis: Respiratory Therapeutic Areas",
      opportunities: [
        {
          title: "COPD + Asthma Overlap Syndrome",
          score: 87,
          metrics: {
            "Unmet Need": 92,
            "Competition": 23,
            "Market Size": "$2.1B",
            "Patent Risk": "Low",
          },
          insight: "15-25% of COPD patients have asthma features. No approved fixed-dose combinations specifically for overlap syndrome. Only 2 active Phase II trials identified.",
        },
        {
          title: "Pediatric Severe Asthma (Age 2-5)",
          score: 71,
          metrics: {
            "Unmet Need": 85,
            "Competition": 41,
            "Market Size": "$850M",
            "Patent Risk": "Medium",
          },
          insight: "Limited treatment options for very young children. Current biologics not approved for this age group. Formulation challenges present barrier to entry.",
        },
        {
          title: "Smart Inhaler + Digital Therapeutic",
          score: 82,
          metrics: {
            "Unmet Need": 78,
            "Competition": 18,
            "Market Size": "$1.5B",
            "Patent Risk": "Low",
          },
          insight: "Poor medication adherence (40-60%) in respiratory diseases. Digital health integration emerging opportunity. Minimal competitive landscape for comprehensive solutions.",
        },
      ],
    },
  },
  
  "check recent patent filings": {
    thinking_time: 1500,
    agents: [
      { name: "Patent Landscape Agent", status: "searching", duration: 1500 },
    ],
    response: {
      type: "patent_analysis",
      headline: "Recent Patent Activity Analysis (Last 24 Months)",
      patents: [
        {
          id: "US11234567",
          title: "Metformin Extended-Release for Cancer Prevention",
          assignee: "Competitor X",
          filing_date: "Jan 15, 2024",
          status: "Pending",
          risk: "high",
          claims: 23,
          key_claim: "Extended-release formulation specifically for cancer prevention indication",
        },
        {
          id: "US11234568",
          title: "Metformin + Immunotherapy Combination",
          assignee: "Academic Institution",
          filing_date: "Aug 22, 2023",
          status: "Published",
          risk: "medium",
          claims: 15,
          key_claim: "Combination therapy with checkpoint inhibitors",
        },
      ],
      white_spaces: [
        "Transdermal delivery system - no active patents",
        "Pediatric oral suspension formulation - minimal prior art",
        "Subcutaneous depot formulation - unexplored territory",
      ],
      recommendation: "Pivot to transdermal or alternative delivery mechanism to avoid Competitor X IP conflict while maintaining cancer prevention positioning.",
    },
  },
};

export const systemMessages = {
  greeting: "Hello! I'm PharmaSynth AI. I can help you identify pharmaceutical innovation opportunities through comprehensive analysis of clinical trials, patents, market data, and scientific literature. What would you like to explore?",
  
  suggestions: [
    "Find repurposing opportunities for metformin",
    "Which respiratory diseases show high burden but low competition?",
    "Analyze patent landscape for cardiovascular drugs near expiry",
    "Show me pediatric formulation gaps in CNS disorders",
  ],
};