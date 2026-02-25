import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: NextRequest) {
  try {
    const { cvText } = (await req.json()) as { cvText?: string }

    if (!cvText || !cvText.trim()) {
      return NextResponse.json({ error: 'Missing cvText' }, { status: 400 })
    }

    // Guardrail: avoid sending extremely long CVs to the model
    const MAX_CHARS = 12000
    const trimmedCv =
      cvText.length > MAX_CHARS ? `${cvText.slice(0, MAX_CHARS)}\n\n[CV truncated for analysis]` : cvText

    const prompt = `
You are a professional career coach and witty AI reviewer. 
Your job is to analyze a CV text and provide a structured, professional evaluation.

Tasks:
1. Roast the CV humorously but constructively:
   - Point out weak language, vague descriptions, missing info, formatting issues, and lack of impact.
   - Keep the roast funny, engaging, but actionable.

2. Score the CV:
   - Give a professionalism & readiness score from 1 to 10.
   - Base the score on completeness, impact, clarity, and relevance to a software development role.

3. Improvement Suggestions:
   - Provide 3–5 actionable suggestions to improve the CV.
   - Include guidance on Objective, Experience, Projects, Skills, Achievements, and Formatting.

4. Approval/Status:
   - If score ≥ 7, output: "CV Approved — Good to Apply"
   - If score < 7, output: "CV Needs Improvement"

Output Format (strictly):
1. Roast (Funny + Constructive)
<Roast text here>

2. Score (1–10)
Score: <score>
Approval: <CV Approved — Good to Apply / CV Needs Improvement>

3. Improvement Suggestions
- <suggestion 1>
- <suggestion 2>
- <suggestion 3>
- <suggestion 4> (optional)
- <suggestion 5> (optional)

CV Text:
${trimmedCv}
`.trim()

    const response = await client.responses.create({
      model: 'gpt-4.1-mini',
      input: prompt,
    })

    const firstOutput = (response as any).output?.[0]
    const firstContent = firstOutput?.content?.[0]

    const text =
      firstContent && firstContent.type === 'output_text'
        ? firstContent.text?.value ?? JSON.stringify(response.output)
        : JSON.stringify(response.output)

    return NextResponse.json({ resultText: text })
  } catch (error: any) {
    console.error('cv-review error', error)

    const message: string =
      error?.error?.message ||
      error?.message ||
      'Failed to generate CV review. Please try again with a smaller or simpler CV.'

    if (
      typeof message === 'string' &&
      /context length|too long|too large|maximum input length/i.test(message)
    ) {
      return NextResponse.json(
        {
          error:
            'Your CV is too long for a single roast. Please shorten it (remove very old roles, heavy formatting, or repeated sections) and try again.',
        },
        { status: 400 },
      )
    }

    return NextResponse.json({ error: message }, { status: 500 })
  }
}

