import { NextRequest, NextResponse } from 'next/server'
import pdf from 'pdf-parse'

export async function POST(req: NextRequest) {
  try {
    const { pdfBase64 } = (await req.json()) as { pdfBase64?: string }

    if (!pdfBase64) {
      return NextResponse.json({ error: 'Missing PDF data' }, { status: 400 })
    }

    const base64 = pdfBase64.startsWith('data:')
      ? pdfBase64.split(',')[1] ?? ''
      : pdfBase64

    if (!base64) {
      return NextResponse.json({ error: 'Invalid PDF data' }, { status: 400 })
    }

    const buffer = Buffer.from(base64, 'base64')
    const data = await pdf(buffer)

    const text = (data.text || '').trim()

    if (!text) {
      return NextResponse.json(
        { error: 'Could not extract text from this PDF. Please try a text-based CV.' },
        { status: 400 },
      )
    }

    return NextResponse.json({ text })
  } catch (error: any) {
    console.error('cv-extract error', error)
    return NextResponse.json(
      { error: 'Failed to read PDF. Please try again with a simpler file.' },
      { status: 500 },
    )
  }
}

