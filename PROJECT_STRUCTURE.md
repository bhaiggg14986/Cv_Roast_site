# CV Roaster - Complete Project Structure

## 📂 Project Layout

```
cv-roaster/
├── app/
│   ├── api/
│   │   ├── upload/
│   │   │   └── route.ts                      # File upload & parsing endpoint
│   │   ├── analyze/
│   │   │   └── route.ts                      # OpenAI CV analysis endpoint
│   │   └── generate-improved-cv/
│   │       └── route.ts                      # Improved CV generation endpoint
│   │
│   ├── globals.css                           # Global styles & design system
│   ├── layout.tsx                            # Root layout with metadata
│   ├── page.tsx                              # Main application page
│   └── favicon.ico                           # App icon
│
├── components/
│   ├── ui/                                   # Shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── badge.tsx
│   │   ├── spinner.tsx
│   │   └── ... (20+ other UI components)
│   │
│   ├── header.tsx                            # Application header
│   ├── upload-zone.tsx                       # Main upload interface
│   ├── progress-indicator.tsx                # Loading progress display
│   ├── roast-results.tsx                     # Results container component
│   ├── section-roast.tsx                     # Individual section feedback
│   ├── overall-score.tsx                     # Score visualization
│   ├── error-display.tsx                     # Error message component
│   ├── features-section.tsx                  # Feature showcase section
│   ├── faq-section.tsx                       # FAQ accordion
│   └── footer.tsx                            # Page footer
│
├── lib/
│   ├── utils.ts                              # Tailwind CSS utilities
│   ├── file-parser.ts                        # PDF/DOCX text extraction
│   ├── file-utils.ts                         # File validation & formatting
│   └── constants.ts                          # App-wide constants
│
├── public/
│   └── (static assets - images, fonts, etc.)
│
├── node_modules/                             # Installed packages
├── .env.local                                # ⚠️ Environment variables (NOT in git)
├── .gitignore                                # Git ignore rules
├── .next/                                    # Next.js build output
├── package.json                              # Project dependencies
├── package-lock.json                         # Dependency lock file
├── tsconfig.json                             # TypeScript configuration
├── next.config.mjs                           # Next.js configuration
├── tailwind.config.ts                        # Tailwind CSS configuration
├── postcss.config.mjs                        # PostCSS configuration
│
└── Documentation/
    ├── README.md                             # Main project documentation
    ├── QUICKSTART.md                         # 2-minute quick start guide
    ├── SETUP.md                              # Detailed setup instructions
    ├── DEPLOYMENT.md                         # Production deployment guide
    ├── BUILD_SUMMARY.md                      # What was built summary
    └── PROJECT_STRUCTURE.md                  # This file
```

---

## 📄 File Descriptions

### Core Application Files

#### `app/page.tsx`
- Main application entry point
- Manages state (roast data, file name, loading)
- Renders upload zone or results based on state
- Shows FAQ and footer on home page

#### `app/layout.tsx`
- Root layout wrapper
- Sets metadata (title, description for SEO)
- Includes fonts and global styles
- Defines HTML structure

#### `app/globals.css`
- Design system variables (colors, fonts, spacing)
- Dark mode support
- Global Tailwind CSS configuration
- Color token definitions

### API Routes

#### `app/api/upload/route.ts`
**Purpose**: Handle CV file uploads
- Accepts multipart form data
- Validates file type and size
- Saves file temporarily
- Extracts text from PDF/DOCX
- Returns file path and parsing status
- Handles errors gracefully

**Request**: POST with file
**Response**: `{ filePath: string, fileName: string }`

#### `app/api/analyze/route.ts`
**Purpose**: OpenAI CV analysis
- Receives extracted CV text
- Sends to GPT-4 with specialized roasting prompt
- Parses AI response for structured feedback
- Returns roasts, scores, and suggestions
- Cleans up temporary files
- Handles API errors

**Request**: `{ filePath: string }`
**Response**: Structured roast analysis JSON

#### `app/api/generate-improved-cv/route.ts`
**Purpose**: Generate improved CV version
- Receives original CV and roast data
- Generates improved version with suggestions
- Creates PDF file
- Returns downloadable file
- Uses pdfkit for PDF generation

**Request**: `{ fileName: string, roastData: object }`
**Response**: PDF file blob

### Components

#### Upload & Input
- **upload-zone.tsx**: Drag-drop upload interface with validation
- **progress-indicator.tsx**: Loading state with spinner and progress
- **error-display.tsx**: User-friendly error messages

#### Results Display
- **roast-results.tsx**: Main results container with layout
- **section-roast.tsx**: Individual section cards with feedback
- **overall-score.tsx**: Score visualization and metrics

#### Layout Components
- **header.tsx**: App title and branding
- **features-section.tsx**: Feature showcase
- **faq-section.tsx**: FAQ accordion
- **footer.tsx**: Links and information

### Utility Libraries

#### `lib/file-parser.ts`
- `extractTextFromPDF(filePath)`: Extracts text from PDF files
- `extractTextFromDOCX(filePath)`: Extracts text from DOCX files
- Error handling and fallbacks
- Uses pdf-parse and adm-zip libraries

#### `lib/file-utils.ts`
- `validateFile(file)`: Validates file type and size
- `formatFileSize(bytes)`: Formats file size for display
- `extractFileName(fileName)`: Gets clean file name
- File constraint constants

#### `lib/constants.ts`
- `FILE_CONSTRAINTS`: Size and type limits
- `ROAST_CATEGORIES`: Issue categories
- `ROAST_TONE`: Tone guidelines for AI

---

## 🎨 Component Hierarchy

```
RootLayout
└── Page
    ├── Header
    ├── Main Content
    │   ├── UploadZone
    │   │   ├── Input
    │   │   └── Button
    │   └── OR
    │   └── RoastResults
    │       ├── OverallScore
    │       │   └── Badge
    │       └── SectionRoast[] (mapped)
    │           ├── Badge
    │           ├── Alert
    │           └── Text
    │
    ├── FeaturesSection
    │   └── FeatureCard[] (mapped)
    │
    ├── FAQSection
    │   └── FAQItem[] (accordion)
    │
    └── Footer
        ├── Link[]
        └── Text
```

---

## 🔄 Data Flow

### 1. Upload Flow
```
User selects file
    ↓
UploadZone validates
    ↓
POST /api/upload
    ↓
File parsed → Temp file created
    ↓
Response: { filePath }
    ↓
Continue to analysis...
```

### 2. Analysis Flow
```
filePath received
    ↓
POST /api/analyze
    ↓
Extract text from file
    ↓
Send to GPT-4
    ↓
Parse AI response
    ↓
Delete temp file
    ↓
Response: { sections, score, strengths, improvements }
    ↓
RoastResults component displays
```

### 3. Download Flow
```
User clicks "Download Improved"
    ↓
POST /api/generate-improved-cv
    ↓
Generate improved content
    ↓
Create PDF with pdfkit
    ↓
Return file blob
    ↓
Browser downloads PDF
```

---

## 📦 Dependencies

### Production Dependencies
```json
{
  "next": "^16.0.0",              # React framework
  "react": "^19.0.0",             # UI library
  "react-dom": "^19.0.0",         # DOM rendering
  "typescript": "^5.0.0",         # Type safety
  "tailwindcss": "^4.0.0",        # Styling
  "shadcn-ui": "components",      # UI components
  "lucide-react": "icons",        # Icons
  "pdf-parse": "^1.1.1",          # PDF extraction
  "adm-zip": "^0.5.10",           # DOCX extraction
  "pdfkit": "^0.13.0",            # PDF generation
  "openai": "^4.52.0"             # OpenAI API client
}
```

### Development Dependencies
All TypeScript and linting tools (auto-configured)

---

## 🔐 Environment Variables

### Required
- `OPENAI_API_KEY`: OpenAI API key for GPT-4

### Optional (Future)
- `DATABASE_URL`: For user storage
- `NEXT_PUBLIC_API_URL`: For API calls

---

## 📊 Key Statistics

| Metric | Value |
|--------|-------|
| Custom Components | 10 |
| API Routes | 3 |
| Utility Modules | 3 |
| Total Lines of Code | ~2000+ |
| Total Files | 80+ |
| CSS Custom Properties | 40+ |
| Dependencies | 15+ |
| Supported File Types | 2 (PDF, DOCX) |

---

## 🚀 Build & Deploy

### Development
```bash
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run linting
pnpm type-check       # Check types
```

### File Size Impact
- Initial JS Bundle: ~150KB (gzipped)
- Dependencies: ~300MB (includes all npm packages)
- Build Output: ~50MB

---

## 🔗 Key Technologies

| Category | Technology |
|----------|-----------|
| Framework | Next.js 16 |
| Runtime | Node.js 18+ |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | Shadcn/ui |
| Icons | Lucide React |
| PDF Parse | pdf-parse |
| DOCX Parse | adm-zip |
| PDF Generate | pdfkit |
| AI | OpenAI GPT-4 |
| Hosting | Vercel (recommended) |

---

## 📝 Documentation Files

1. **README.md** - Complete project overview
2. **QUICKSTART.md** - 2-minute getting started
3. **SETUP.md** - Detailed installation guide
4. **DEPLOYMENT.md** - Production deployment
5. **BUILD_SUMMARY.md** - What was built
6. **PROJECT_STRUCTURE.md** - This file

---

## 💡 Tips for Developers

### Adding a New API Endpoint
1. Create file at `app/api/new-feature/route.ts`
2. Implement POST/GET handler
3. Add error handling
4. Test with fetch in components

### Adding a New Component
1. Create file at `components/new-component.tsx`
2. Use TypeScript interfaces for props
3. Import and use in parent components
4. Style with Tailwind CSS classes

### Styling New Sections
1. Use existing color tokens from `globals.css`
2. Follow Tailwind class naming
3. Use responsive prefixes (sm:, md:, lg:)
4. Test on mobile before desktop

### Testing File Uploads
1. Use sample PDF or DOCX files
2. Test with various file sizes
3. Try with corrupted files to test error handling
4. Monitor console for debug messages

---

## 🎯 Success Checklist

- ✅ Dependencies installed
- ✅ Environment variables set
- ✅ Dev server running
- ✅ Application loads in browser
- ✅ File upload works
- ✅ Analysis completes
- ✅ Results display correctly
- ✅ Download functionality works
- ✅ Mobile responsive
- ✅ No console errors

---

**Everything is in place. You're ready to roast CVs!** 🔥
