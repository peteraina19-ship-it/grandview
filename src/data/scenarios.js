export const scenarios = {
  delivery: {
    shortLabel: 'Deliver to an exact business unit',
    label: 'DELIVER TO AN EXACT BUSINESS UNIT',
    code: 'DEMO-UNT-02',
    place: 'Exact delivery point distinguished',
    type: 'Multi-unit business space',
    ref: 'DEMO-UNT-02',
    outcome: 'Precise delivery handover',
    next: 'Logistics integration'
  },
  trader: {
    shortLabel: 'Find a trader in an open-air market',
    label: 'FIND A TRADER IN AN OPEN-AIR MARKET',
    code: 'DEMO-MKT-17',
    place: 'Trader position resolved within market zone',
    type: 'Open-air market stall',
    ref: 'DEMO-MKT-17',
    outcome: 'Findable informal trader',
    next: 'Customer discovery'
  },
  insurance: {
    shortLabel: 'Verify a specific insured premises',
    label: 'VERIFY A SPECIFIC INSURED PREMISES',
    code: 'DEMO-INS-09',
    place: 'Premises differentiated from neighbouring units',
    type: 'Commercial premises',
    ref: 'DEMO-INS-09',
    outcome: 'Risk-linked location record',
    next: 'Claims verification'
  },
  farm: {
    shortLabel: 'Reference a non-building farm location',
    label: 'REFERENCE A NON-BUILDING FARM LOCATION',
    code: 'DEMO-FRM-04',
    place: 'Agricultural plot referenced without building',
    type: 'Non-building agricultural land',
    ref: 'DEMO-FRM-04',
    outcome: 'Field-level spatial reference',
    next: 'Agricultural services'
  },
  natural: {
    shortLabel: 'Natural-language location description',
    label: 'NATURAL-LANGUAGE LOCATION DESCRIPTION',
    code: 'DEMO-NLP-11',
    place: 'Description resolved to geographic context',
    type: 'Natural language reference',
    ref: 'DEMO-NLP-11',
    outcome: 'Usable spatial context',
    next: 'Service routing'
  }
}
