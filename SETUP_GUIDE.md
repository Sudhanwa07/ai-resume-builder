# Quick Setup Guide for VS Code

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- VS Code (or any code editor)

## Step 1: Create New Vite + React + TypeScript Project

```bash
npm create vite@latest ai-resume-builder -- --template react-ts
cd ai-resume-builder
```

## Step 2: Install Dependencies

```bash
# Install base dependencies (should already be there)
npm install

# Install additional required packages
npm install jspdf html2canvas
npm install --save-dev @types/jspdf

# Install Tailwind CSS
npm install -D tailwindcss @tailwindcss/vite
npm install clsx tailwind-merge
```

## Step 3: Project Structure

Create the following folder structure:
```
src/
├── components/
│   ├── ResumePreview.tsx
│   └── KeywordsDisplay.tsx
├── services/
│   └── resumeOptimizer.ts
├── types/
│   └── resume.ts
├── utils/
│   ├── pdfGenerator.ts
│   └── cn.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Step 4: Copy Files

Copy the contents of each file from this project to your new project:

### 1. index.html
Update the title to "AI Resume Builder"

### 2. src/index.css
```css
@import "tailwindcss";
```

### 3. src/types/resume.ts
Create this file and copy the type definitions

### 4. src/services/resumeOptimizer.ts
Create this file and copy the optimizer service

### 5. src/utils/pdfGenerator.ts
Create this file and copy the PDF generator

### 6. src/utils/cn.ts
Create this file and copy the className utility

### 7. src/components/ResumePreview.tsx
Create this file and copy the preview component

### 8. src/components/KeywordsDisplay.tsx
Create this file and copy the keywords component

### 9. src/App.tsx
Replace the default App.tsx with the new version

### 10. src/main.tsx
Should already be correct, but verify it imports App correctly

## Step 5: Configure Vite

Make sure your `vite.config.ts` includes the Tailwind plugin:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

## Step 6: Run the Application

```bash
# Development mode
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Step 7: Access the Application

Open your browser and navigate to:
- Development: http://localhost:5173
- Production: Open `dist/index.html` after building

## Troubleshooting

### TypeScript Errors
- Make sure all dependencies are installed
- Run `npm install` again
- Check that @types/jspdf is installed

### Tailwind Not Working
- Verify `@tailwindcss/vite` is installed
- Check that `index.css` imports tailwindcss
- Restart the dev server

### PDF Download Not Working
- Check browser console for errors
- Ensure jsPDF and html2canvas are installed
- Try the fallback PDF generation method

### Build Errors
- Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Update dependencies: `npm update`

## File List (Copy in Order)

1. ✅ src/types/resume.ts
2. ✅ src/utils/cn.ts
3. ✅ src/services/resumeOptimizer.ts
4. ✅ src/utils/pdfGenerator.ts
5. ✅ src/components/KeywordsDisplay.tsx
6. ✅ src/components/ResumePreview.tsx
7. ✅ src/App.tsx
8. ✅ src/index.css
9. ✅ index.html (just update title)

## Testing the Application

1. Paste a job description (e.g., from LinkedIn, Indeed)
2. Paste your resume text
3. Click "Generate Optimized Resume"
4. Review the extracted keywords
5. Check the optimized resume preview
6. Click "Download PDF" to save

## Sample Inputs for Testing

### Sample Job Description:
```
Senior Software Engineer

We are seeking an experienced Software Engineer with expertise in React, 
TypeScript, and Node.js. The ideal candidate will have strong experience 
in building scalable web applications, working with REST APIs, and 
implementing CI/CD pipelines.

Requirements:
- 5+ years of experience in software development
- Proficiency in JavaScript, React, TypeScript
- Experience with Node.js and Express
- Knowledge of Docker and Kubernetes
- Familiarity with AWS or Azure cloud platforms
- Strong problem-solving and communication skills
```

### Sample Resume:
```
John Doe
john.doe@email.com | (555) 123-4567 | linkedin.com/in/johndoe

Summary
Software engineer with 6 years of experience in web development and 
full-stack applications.

Experience
Software Developer | Tech Company | 2019-Present
- Built web applications using modern frameworks
- Collaborated with cross-functional teams
- Implemented new features and improvements

Junior Developer | Startup Inc | 2017-2019
- Developed frontend components
- Worked on API integrations

Education
Bachelor of Science in Computer Science
State University | 2013-2017

Skills
JavaScript, HTML, CSS, Git, SQL
```

## Notes

- The application works entirely in the browser
- No backend server required
- All processing happens client-side
- Resume data is not stored or transmitted anywhere
- Completely private and secure

## Next Steps

After setup, you can:
- Customize the styling in components
- Modify the keyword extraction algorithm
- Add more resume templates
- Integrate with cloud storage
- Add authentication for saving resumes

---

Happy resume building! 🚀
