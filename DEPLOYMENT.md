# CV Roaster - Deployment Guide

This guide will help you deploy CV Roaster to production.

## Prerequisites

- Deployed GitHub repository with your code
- Vercel account (or another hosting platform)
- Active OpenAI API key with credits

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Push to GitHub
```bash
git add .
git commit -m "Initial CV Roaster setup"
git push origin main
```

### Step 2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository
5. Click "Import"

### Step 3: Configure Environment Variables
1. In Vercel project settings, go to "Environment Variables"
2. Add:
   - **Key**: `OPENAI_API_KEY`
   - **Value**: Your OpenAI API key
3. Select environments: Production, Preview, Development
4. Click "Save"

### Step 4: Deploy
1. Vercel will automatically deploy from your Git repository
2. Your app will be live at `https://your-project.vercel.app`

### Step 5: Custom Domain (Optional)
1. Go to "Settings" → "Domains"
2. Add your custom domain
3. Follow DNS configuration instructions

## Option 2: Deploy to Other Platforms

### Platform Requirements
- Node.js 18+ support
- Environment variable support
- File system access (for temporary files)
- At least 30s timeout for API calls

### Recommended Platforms
- **Netlify**: Great alternative with good Node.js support
- **Railway**: Simple deployment with environment variables
- **Render**: Good for full-stack Node.js apps
- **DigitalOcean App Platform**: More control and scalability

### General Deployment Steps
1. Connect your GitHub repository to your chosen platform
2. Set Node.js version to 18 or higher
3. Set build command: `pnpm install && pnpm build`
4. Set start command: `pnpm start`
5. Add environment variable: `OPENAI_API_KEY`
6. Deploy

## Environment Variables

### Required
- `OPENAI_API_KEY` - Your OpenAI API key
  - Get it from: https://platform.openai.com/api-keys
  - Model used: `gpt-4-turbo`

### Optional
None currently required for basic functionality.

## Monitoring & Logging

### Check Deployment Status
- **Vercel**: Dashboard → Project → Deployments
- **Other platforms**: Check provider's deployment logs

### View Application Logs
- **Vercel**: Dashboard → Project → Functions
- **Other platforms**: Use provider's logging interface

### Common Issues

**Issue**: "Cannot find OPENAI_API_KEY"
- **Solution**: Verify environment variable is set correctly in your platform's settings
- **Note**: Restart deployment after adding env vars

**Issue**: "PDF parsing failed"
- **Solution**: Ensure sufficient server memory for pdf-parse library
- **Note**: Most platforms provide 512MB+ by default

**Issue**: "API call timeout"
- **Solution**: Increase timeout settings if available, or split large CVs
- **Note**: OpenAI API can take 10-30s for analysis

## Performance Optimization

### Build Optimization
```bash
# Current setup already includes optimizations
# Next.js handles:
# - Code splitting
# - Image optimization
# - CSS minification
```

### Runtime Optimization
- Large CV files are truncated to 8000 characters before API call
- PDF parsing is optimized for typical CV sizes
- Results are not cached (fresh analysis each time)

## Security Best Practices

### Before Production

1. **Environment Variables**
   - Never commit `.env.local` to version control
   - Use platform's environment variable system
   - Rotate API keys periodically

2. **API Key Management**
   - Use separate API key for production
   - Set up usage limits in OpenAI dashboard
   - Monitor API costs

3. **Rate Limiting** (Optional for future)
   - Consider adding rate limiting if public
   - Implement user authentication if needed
   - Monitor abuse patterns

4. **Data Privacy**
   - Ensure no logging of CV content
   - Regular cleanup of temporary files
   - Comply with data protection regulations (GDPR, CCPA, etc.)

### CORS & Security Headers
The app uses Next.js default security headers. For additional security:
- Set `X-Content-Type-Options: nosniff`
- Set `X-Frame-Options: DENY`
- Set `Content-Security-Policy` headers as needed

## Cost Estimation

### OpenAI API Costs
- **GPT-4 Turbo**: ~$0.02-0.06 per CV analysis
- **Monitoring**: Use OpenAI dashboard to track usage
- **Budget**: Set spending limits in OpenAI account

### Hosting Costs
- **Vercel Free Tier**: $0/month (includes generous free tier)
- **Vercel Pro**: $20/month (if exceeding free tier)
- **Other platforms**: Typically $5-30/month

## Scaling Considerations

### When to Scale
- Receiving 100+ requests/day
- API response times slow down
- Need database for user history

### Scaling Options
1. **Add Database**
   - Supabase PostgreSQL
   - MongoDB Atlas
   - Any PostgreSQL/MySQL service

2. **Add Authentication**
   - Auth.js (next-auth)
   - Supabase Auth
   - Clerk

3. **Add Caching**
   - Redis (Upstash)
   - In-memory caching
   - CDN caching for static assets

4. **Increase Resources**
   - Vercel Pro or higher tier
   - Dedicated server on other platforms

## Rollback Procedure

### Vercel
1. Go to Deployments
2. Click on previous working deployment
3. Click "Redeploy"

### Other Platforms
1. Deploy previous version from Git tag
2. Or manually upload previous build

## Monitoring & Maintenance

### Regular Tasks
- Check OpenAI API usage weekly
- Monitor error logs for patterns
- Update Node.js dependencies monthly
- Test PDF/DOCX file parsing with sample files

### Useful Commands
```bash
# Check for security vulnerabilities
pnpm audit

# Update dependencies
pnpm upgrade

# Build locally before deployment
pnpm build

# Run production build locally
pnpm start
```

## Support & Troubleshooting

### Getting Help
- **Vercel Issues**: https://vercel.com/help
- **OpenAI Issues**: https://community.openai.com
- **Next.js Issues**: https://github.com/vercel/next.js

### Common Deployment Issues

**White screen on load**
- Check browser console for errors
- Verify environment variables
- Check build logs for errors

**API calls fail with 401**
- Verify OpenAI API key is correct
- Check API key is in correct environment
- Ensure API key has sufficient permissions

**File upload fails**
- Check file size (max 10MB)
- Verify file format (PDF or DOCX)
- Check server logs for errors

## Next Steps

1. ✅ Deploy to Vercel or your platform
2. ✅ Test with sample CVs
3. ✅ Monitor initial usage and costs
4. ✅ Gather user feedback
5. ✅ Plan future enhancements

---

**Need help?** Check the main [README.md](./README.md) or [SETUP.md](./SETUP.md) for more information.
