# CV Roaster - Quick Start (2 Minutes)

Get your CV Roaster up and running in just 2 minutes!

## Step 1: Prerequisites ✅
- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- OpenAI API key from https://platform.openai.com/api-keys

## Step 2: Set Environment Variable (30 seconds)

Create a file named `.env.local` in the root directory:

```
OPENAI_API_KEY=sk-...your-key-here...
```

That's it! Just paste your API key.

## Step 3: Install & Run (1 minute)

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Done! ✨

## Step 4: Open in Browser

Visit: **http://localhost:3000**

## Step 5: Test It! 

1. Upload a PDF or DOCX CV file
2. Watch the AI analyze it
3. See your witty roasts
4. Download improved version

---

## Common Issues?

**"OPENAI_API_KEY not found"**
→ Make sure you created `.env.local` file (not `.env`)
→ Restart dev server after creating the file

**"File upload fails"**
→ Make sure file is PDF or DOCX
→ File size must be under 10MB

**"API returns 401 error"**
→ Your OpenAI API key is invalid or expired
→ Generate a new key at https://platform.openai.com/api-keys

---

## Next Steps

1. **Test with a sample CV** (your own or a dummy one)
2. **Try uploading different file formats** (PDF and DOCX)
3. **Share feedback** on the roasts
4. **Deploy to production** (see [DEPLOYMENT.md](./DEPLOYMENT.md))
5. **Share with friends** and let them get roasted!

---

## Want More Details?

- Full setup guide: [SETUP.md](./SETUP.md)
- Project overview: [README.md](./README.md)
- Deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)
- Build summary: [BUILD_SUMMARY.md](./BUILD_SUMMARY.md)

---

**That's it! You're ready to roast CVs with AI-powered wit!** 🔥

Happy roasting! 🚀
