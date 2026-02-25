import { NextRequest, NextResponse } from 'next/server'
import PDFDocument from 'pdfkit'
import { Readable } from 'stream'
import { OpenAI } from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

interface RoastData {
  sections: Array<{
    section: string
    status: 'roasted' | 'good'
    improvement?: string
  }>
  topImprovements: string[]
}

export async function POST(request: NextRequest) {
  try {
    const { fileName, roastData } = await request.json() as { fileName: string; roastData: RoastData }

    if (!fileName || !roastData) {
      return NextResponse.json(
        { error: 'Missing required data' },
        { status: 400 }
      )
    }

    // Generate improvement suggestions using OpenAI
    const improvementPrompt = `Based on these CV roasting feedback, generate a summary of key improvements to make:

${roastData.sections
  .filter((s) => s.status === 'roasted' && s.improvement)
  .map((s) => `${s.section}: ${s.improvement}`)
  .join('\n')}

Top priorities: ${roastData.topImprovements.join(', ')}

Provide a concise, actionable summary (max 500 words) of how to improve the CV.`

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'user',
          content: improvementPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const improvementSummary = response.choices[0].message.content || ''

    // Generate PDF
    const doc = new PDFDocument()

    // Set up response headers
    const responseHeaders = new Headers()
    responseHeaders.set('Content-Type', 'application/pdf')
    responseHeaders.set('Content-Disposition', `attachment; filename="improved_cv.pdf"`)

    // Create a buffer to collect PDF data
    const chunks: Buffer[] = []

    return new Promise((resolve) => {
      doc.on('data', (chunk: Buffer) => {
        chunks.push(chunk)
      })

      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(chunks)
        resolve(
          new NextResponse(pdfBuffer, {
            status: 200,
            headers: responseHeaders,
          })
        )
      })

      // Build PDF content
      doc.fontSize(28).font('Helvetica-Bold').text('Your Improved CV', { align: 'center' })

      doc.fontSize(10).font('Helvetica').fillColor('#666666').text('Updated with AI-Powered Feedback', {
        align: 'center',
      })

      doc.moveDown(0.5)
      doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke('#3498db')

      doc.moveDown(1)

      // Overall feedback section
      doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('Improvement Summary')
      doc.fontSize(11).font('Helvetica').fillColor('#333333')
      doc.text(improvementSummary, { align: 'left', width: 495 })

      doc.moveDown(1)
      doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke('#ecf0f1')

      // Key improvements
      doc.moveDown(1)
      doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('Key Areas to Update')

      roastData.topImprovements.forEach((improvement, index) => {
        doc.fontSize(11).fillColor('#333333')
        doc.text(`${index + 1}. ${improvement}`, { width: 475 })
      })

      doc.moveDown(1)
      doc.moveTo(50, doc.y).lineTo(545, doc.y).stroke('#ecf0f1')

      // Section-specific improvements
      const roastedSections = roastData.sections.filter((s) => s.status === 'roasted' && s.improvement)

      if (roastedSections.length > 0) {
        doc.moveDown(1)
        doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('Section-by-Section Guidance')

        roastedSections.forEach((section) => {
          doc.fontSize(12).font('Helvetica-Bold').fillColor('#3498db').text(section.section)
          doc.fontSize(10).font('Helvetica').fillColor('#555555').text(section.improvement || '', {
            width: 475,
          })
          doc.moveDown(0.5)
        })
      }

      // Footer
      doc.moveDown(2)
      doc.fontSize(9)
        .fillColor('#999999')
        .text('This improved CV outline was generated based on AI analysis and feedback.', { align: 'center' })
      doc.text('Remember to personalize and verify all content before submitting.', { align: 'center' })

      // End document
      doc.end()
    })
  } catch (error) {
    console.error('Generate improved CV error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate improved CV' },
      { status: 500 }
    )
  }
}
