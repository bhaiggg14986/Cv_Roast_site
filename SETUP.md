# CV Roaster - Setup Guide

Welcome to CV Roaster, a witty AI-powered CV analysis tool that provides humorous yet constructive feedback!

## Prerequisites

- Node.js 18+ and pnpm
- OpenAI API key (for GPT-4 access)

## Installation

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   To get an OpenAI API key:
   - Go to [OpenAI Platform](https://platform.openai.com)
   - Sign up or log in
   - Navigate to API keys section
   - Create a new API key
   - Copy it to your `.env.local` file

3. **Run the development server**
   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Upload Your CV
- Supports PDF and DOCX formats
- Maximum file size: 10MB
- Drag and drop or click to upload

### AI-Powered Analysis
- OpenAI GPT-4 analyzes your CV
- Only roasts sections with actual issues (typos, weak statements, etc.)
- Witty, constructive feedback
- Overall score from 1-10

### Download Improved CV
- Generates a PDF with improvement suggestions
- Section-by-section guidance
- Actionable recommendations

## File Structure

```
/app
  /api
    /upload          - Handles file uploads
    /analyze         - Analyzes CV with OpenAI
    /generate-improved-cv - Generates improved CV PDF
  page.tsx           - Main application page
  layout.tsx         - Root layout
  globals.css        - Design tokens and styling

/components
  header.tsx         - Page header
  upload-zone.tsx    - File upload interface
  roast-results.tsx  - Results display
  section-roast.tsx  - Individual section feedback
  overall-score.tsx  - Score visualization

/lib
  file-parser.ts     - PDF/DOCX text extraction
```

## API Routes

### POST /api/upload
Uploads and stores a CV file temporarily.

**Request:**
- Body: FormData with `file` field

**Response:**
```json
{
  "filePath": "path/to/temp/file",
  "fileName": "my-cv.pdf",
  "fileType": "pdf"
}
```

### POST /api/analyze
Analyzes CV using OpenAI and returns roasting feedback.

**Request:**
```json
{
  "filePath": "path/to/temp/file"
}
```

**Response:**
```json
{
  "sections": [
    {
      "section": "Professional Summary",
      "status": "roasted",
      "roast": "Your witty roast here...",
      "improvement": "Specific improvement suggestion",
      "severity": "major"
    }
  ],
  "overallScore": 7,
  "keyStrengths": ["strength 1", "strength 2"],
  "topImprovements": ["improvement 1", "improvement 2"]
}
```

### POST /api/generate-improved-cv
Generates a PDF with improvement suggestions.

**Request:**
```json
{
  "fileName": "my-cv.pdf",
  "roastData": { /* roast data from /analyze */ }
}
```

**Response:**
- PDF file stream

## Customization

### Design System
Edit `/app/globals.css` to customize:
- Color scheme
- Typography
- Spacing

### Roasting Tone
Modify the analysis prompt in `/app/api/analyze/route.ts` to adjust:
- Roasting style
- Feedback tone
- Analysis focus areas

## Troubleshooting

### "OPENAI_API_KEY is not set"
- Ensure your `.env.local` file has the correct OpenAI API key
- Restart the development server after adding the key

### "Failed to parse PDF/DOCX"
- Ensure the file is not corrupted
- Try converting your CV to a different format
- Maximum file size is 10MB

### Slow Analysis
- OpenAI API calls may take 10-20 seconds
- This is normal; the progress bar will show the status

### "Rate limit exceeded"
- You've hit OpenAI API rate limits
- Wait a moment and try again
- Check your OpenAI account usage

## Deployment

### To Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add `OPENAI_API_KEY` environment variable in Vercel settings
4. Deploy!

### To Other Platforms
1. Build: `pnpm build`
2. Start: `pnpm start`
3. Set the `OPENAI_API_KEY` environment variable on your platform

## Notes

- Temporary uploaded files are deleted after analysis
- The improved CV is generated on-demand and not stored
- All analysis happens server-side for security
- No CV content is logged or stored permanently

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Verify your OpenAI API key and rate limits
3. Check browser console and server logs for error details

Enjoy your witty CV feedback!
