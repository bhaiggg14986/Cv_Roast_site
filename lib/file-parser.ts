import { readFile } from 'fs/promises'

let pdfParse: any = null
let AdmZip: any = null

// Lazy load pdf-parse and adm-zip
async function getPdfParse() {
  if (!pdfParse) {
    pdfParse = (await import('pdf-parse')).default
  }
  return pdfParse
}

async function getAdmZip() {
  if (!AdmZip) {
    AdmZip = (await import('adm-zip')).default
  }
  return AdmZip
}

export async function extractTextFromPDF(filePath: string): Promise<string> {
  try {
    const fileBuffer = await readFile(filePath)
    const pdfParser = await getPdfParse()
    const pdfData = await pdfParser(fileBuffer)
    return pdfData.text || ''
  } catch (error) {
    console.error('PDF parsing error:', error)
    throw new Error('Failed to parse PDF file. Please ensure it is a valid PDF.')
  }
}

export async function extractTextFromDOCX(filePath: string): Promise<string> {
  try {
    const fileBuffer = await readFile(filePath)
    const text = await extractTextFromDocxBuffer(fileBuffer)
    return text
  } catch (error) {
    console.error('DOCX parsing error:', error)
    throw new Error('Failed to parse DOCX file. Please ensure it is a valid DOCX.')
  }
}

// Simple text extraction from DOCX buffer
// DOCX files are ZIP archives, so we parse the XML content
async function extractTextFromDocxBuffer(buffer: Buffer): Promise<string> {
  try {
    const AdmZipClass = await getAdmZip()
    const zip = new AdmZipClass(buffer)
    const xmlData = zip.readAsText('word/document.xml')
    
    // Remove XML tags and decode entities
    let text = xmlData.replace(/<[^>]*>/g, '')
    text = text
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'")
    
    return text.trim() || 'No text content found'
  } catch (error) {
    console.error('DOCX buffer parsing error:', error)
    // Fallback: return raw text
    const rawText = buffer.toString('utf-8', 0, Math.min(10000, buffer.length))
    return rawText || 'Unable to extract text from file'
  }
}

export async function parseCV(filePath: string, fileType: string): Promise<string> {
  if (fileType === 'pdf') {
    return extractTextFromPDF(filePath)
  } else if (fileType === 'docx') {
    return extractTextFromDOCX(filePath)
  } else {
    throw new Error('Unsupported file type')
  }
}
