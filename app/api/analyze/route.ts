import { NextRequest, NextResponse } from 'next/server'
import { parseCV } from '@/lib/file-parser'
import { unlink } from 'fs/promises'
import { OpenAI } from 'openai'

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured on the server.' },
        { status: 500 }
      )
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    const { filePath } = await request.json()

    if (!filePath) {
      return NextResponse.json(
        { error: 'File path is required' },
        { status: 400 }
      )
    }

    // Extract file type from path
    const fileType = filePath.endsWith('.pdf') ? 'pdf' : 'docx'

    // Parse the CV file
    let cvContent: string
    try {
      cvContent = await parseCV(filePath, fileType)
    } catch (parseError) {
      console.error('Parse error:', parseError)
      return NextResponse.json(
        { error: 'Failed to parse the CV file. Please ensure it is a valid PDF or DOCX file.' },
        { status: 400 }
      )
    }

    // Limit content length for API
    const truncatedContent = cvContent.substring(0, 8000)

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'user',
          content: `You are a witty CV roaster. Analyze the following CV and provide humorous yet constructive feedback ONLY on sections with issues, mistakes, or areas for improvement.

IMPORTANT RULES:
1. ONLY roast sections that have actual problems (typos, weak statements, unclear formatting, generic descriptions, etc.)
2. Do NOT roast well-written sections - they don't need feedback
3. Make your roasts witty and humorous but ultimately constructive and helpful
4. Format your response as a JSON object with this structure:
{
  "sections": [
    {
      "section": "section name (e.g., 'Professional Summary')",
      "status": "roasted" or "good",
      "roast": "your witty roast here - ONLY include if there's an actual issue",
      "improvement": "specific, actionable suggestion for improvement",
      "severity": "minor" or "major"
    }
  ],
  "overallScore": number between 1-10,
  "keyStrengths": ["strength 1", "strength 2"],
  "topImprovements": ["improvement 1", "improvement 2"]
}

Be specific about what needs improvement. Focus on common CV mistakes like:
- Typos and grammatical errors
- Generic descriptions (e.g., "responsible for various tasks")
- Lack of specific achievements and metrics
- Unclear job titles or responsibilities
- Inconsistent formatting
- Weak action verbs
- Missing quantifiable results

CV Content:
${truncatedContent}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const content = response.choices[0].message.content
    if (!content) {
      throw new Error('No response from OpenAI')
    }

    // Parse JSON response
    let analysisData
    try {
      // Extract JSON from markdown code blocks if present
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/) || content.match(/(\{[\s\S]*\})/)
      const jsonString = jsonMatch ? jsonMatch[1] : content
      analysisData = JSON.parse(jsonString)
    } catch (parseJsonError) {
      console.error('JSON parse error:', parseJsonError, 'Content:', content)
      return NextResponse.json(
        { error: 'Failed to process AI response' },
        { status: 500 }
      )
    }

    // Clean up the temp file
    try {
      await unlink(filePath)
    } catch (unlinkError) {
      console.warn('Failed to delete temp file:', unlinkError)
    }

    return NextResponse.json(analysisData)
  } catch (error) {
    console.error('Analyze error:', error)

    if (error instanceof Error && error.message.includes('OPENAI_API_KEY')) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured. Please set OPENAI_API_KEY environment variable.' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to analyze CV' },
      { status: 500 }
    )
  }
}
