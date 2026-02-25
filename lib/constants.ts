export const FILE_CONSTRAINTS = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ALLOWED_EXTENSIONS: ['.pdf', '.docx'],
}

export const ROAST_CATEGORIES = {
  TYPOS: 'Typos & Grammar',
  FORMATTING: 'Formatting Issues',
  GENERIC: 'Generic Statements',
  INCONSISTENCY: 'Inconsistencies',
  WEAK_CONTENT: 'Weak Content',
  STRUCTURE: 'Structure Issues',
}

export const ROAST_TONE = {
  WITTY: 'Use witty, humorous language',
  CONSTRUCTIVE: 'Provide actionable suggestions',
  PROFESSIONAL: 'Maintain professional tone',
  ENCOURAGING: 'Be encouraging despite the roast',
}
