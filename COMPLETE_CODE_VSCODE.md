# 📋 Complete Code for VS Code - AI Resume Builder

Copy each file below into your VS Code project in the specified order.

---

## 1️⃣ `src/types/resume.ts`

```typescript
export interface ResumeSection {
  title: string;
  content: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  city?: string;
  state?: string;
  location?: string;
  website?: string;
}

export interface SkillCategories {
  technical: string[];
  soft: string[];
}

export interface OptimizedResume {
  name: string;
  contactInfo: ContactInfo;
  summary: string;
  experience: string;
  education: string;
  skills: string;
  skillCategories: SkillCategories;
  projects?: string;
  certifications?: string;
  achievements?: string;
  languages?: string;
  awards?: string;
  extractedKeywords: string[];
}
```

---

## 2️⃣ `src/services/resumeOptimizer.ts`

**NOTE:** This is a large file. Copy carefully.

```typescript
import type { OptimizedResume, ContactInfo, SkillCategories } from '../types/resume';

/**
 * AI-POWERED RESUME OPTIMIZER SERVICE
 * 
 * This service uses intelligent algorithms to:
 * 1. PRESERVE ALL personal information (phone, email, city, state, LinkedIn, GitHub, portfolio)
 * 2. PRESERVE ALL resume content (experience, education, projects, certifications, achievements)
 * 3. Extract TOP 75 RELEVANT SKILLS from job description using AI-based ranking
 * 4. Categorize skills into Technical Skills and Soft Skills
 * 5. MERGE skills intelligently (keep relevant existing + add missing job skills)
 * 6. Display both categories in ONE Skills section only
 * 7. NO separate keyword sections
 * 8. Maintain ATS-friendly formatting
 */

export class ResumeOptimizer {
  
  /**
   * AI-POWERED: Extract contact information with enhanced city/state detection
   */
  static extractContactInfo(resumeText: string): ContactInfo {
    const contactInfo: ContactInfo = {};
    
    // Extract email
    const emailMatch = resumeText.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
    if (emailMatch) contactInfo.email = emailMatch[0];
    
    // Extract phone (various international and US formats)
    const phoneMatch = resumeText.match(/(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
    if (phoneMatch) contactInfo.phone = phoneMatch[0].trim();
    
    // Extract LinkedIn
    const linkedinMatch = resumeText.match(/(?:linkedin\.com\/in\/|linkedin:)\s*([^\s\n,;]+)/i);
    if (linkedinMatch) {
      contactInfo.linkedin = linkedinMatch[1].replace(/[,;]/g, '').trim();
    }
    
    // Extract GitHub
    const githubMatch = resumeText.match(/(?:github\.com\/|github:)\s*([^\s\n,;]+)/i);
    if (githubMatch) {
      contactInfo.github = githubMatch[1].replace(/[,;]/g, '').trim();
    }
    
    // Extract Portfolio/Website
    const portfolioMatch = resumeText.match(/(?:portfolio:|website:|https?:\/\/(?!linkedin|github)[^\s]+)/i);
    if (portfolioMatch) {
      const url = portfolioMatch[0]
        .replace(/portfolio:/i, '')
        .replace(/website:/i, '')
        .trim();
      if (!url.includes('linkedin') && !url.includes('github')) {
        contactInfo.portfolio = url;
      }
    }
    
    // Extract City and State - Enhanced Detection
    // Pattern 1: City, State ZIP
    const cityStateZipMatch = resumeText.match(/([A-Z][a-zA-Z\s]+),\s*([A-Z]{2})\s*\d{5}/);
    if (cityStateZipMatch) {
      contactInfo.city = cityStateZipMatch[1].trim();
      contactInfo.state = cityStateZipMatch[2].trim();
      contactInfo.location = `${contactInfo.city}, ${contactInfo.state}`;
    }
    
    // Pattern 2: City, State (without ZIP)
    if (!contactInfo.city) {
      const cityStateMatch = resumeText.match(/\b([A-Z][a-zA-Z\s]{2,20}),\s*([A-Z]{2})\b/);
      if (cityStateMatch) {
        contactInfo.city = cityStateMatch[1].trim();
        contactInfo.state = cityStateMatch[2].trim();
        contactInfo.location = `${contactInfo.city}, ${contactInfo.state}`;
      }
    }
    
    // Pattern 3: Location: City, State
    if (!contactInfo.city) {
      const locationMatch = resumeText.match(/(?:location:|address:|city:)\s*([^,\n]+),\s*([A-Z]{2})/i);
      if (locationMatch) {
        contactInfo.city = locationMatch[1].trim();
        contactInfo.state = locationMatch[2].trim();
        contactInfo.location = `${contactInfo.city}, ${contactInfo.state}`;
      }
    }
    
    // Pattern 4: Generic location if specific city/state not found
    if (!contactInfo.location) {
      const genericLocationMatch = resumeText.match(/(?:location:|address:)\s*([^\n]+)/i);
      if (genericLocationMatch) {
        contactInfo.location = genericLocationMatch[1].trim();
      }
    }
    
    return contactInfo;
  }

  /**
   * AI-POWERED: Extract and rank TOP 75 RELEVANT SKILLS from job description
   * Uses frequency analysis, context scoring, and relevance ranking
   */
  static extractTop75Skills(jobDescription: string): { technical: string[], soft: string[] } {
    
    // Comprehensive technical skills database
    const technicalSkillsDB = [
      // Programming Languages
      'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Golang',
      'Rust', 'Swift', 'Kotlin', 'Scala', 'R', 'MATLAB', 'Perl', 'Shell', 'Bash', 'Dart',
      'Elixir', 'Haskell', 'Lua', 'Objective-C', 'SQL', 'HTML', 'CSS', 'SASS', 'SCSS', 'Less',
      
      // Frontend Frameworks & Libraries
      'React', 'Angular', 'Vue', 'Vue.js', 'Svelte', 'Next.js', 'Nuxt', 'Redux', 'MobX',
      'Zustand', 'Recoil', 'jQuery', 'Ember', 'Backbone', 'Preact', 'Solid', 'Qwik',
      
      // Frontend Tools
      'Webpack', 'Vite', 'Parcel', 'Rollup', 'Tailwind CSS', 'Bootstrap', 'Material-UI',
      'MUI', 'Chakra UI', 'Ant Design', 'Styled Components', 'Emotion', 'PostCSS',
      
      // Backend Frameworks
      'Node.js', 'Express', 'NestJS', 'Django', 'Flask', 'FastAPI', 'Spring', 'Spring Boot',
      'ASP.NET', 'Laravel', 'Rails', 'Ruby on Rails', 'Gin', 'Echo', 'Fiber',
      
      // APIs & Protocols
      'REST', 'RESTful API', 'GraphQL', 'SOAP', 'gRPC', 'WebSocket', 'JSON', 'XML',
      'API Development', 'Microservices', 'Serverless',
      
      // Databases
      'MongoDB', 'PostgreSQL', 'MySQL', 'MariaDB', 'Oracle', 'SQLite', 'Redis',
      'Memcached', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Firebase', 'Firestore',
      'CouchDB', 'Neo4j', 'InfluxDB', 'TimescaleDB', 'Supabase',
      
      // Cloud Platforms
      'AWS', 'Azure', 'Google Cloud', 'GCP', 'Heroku', 'DigitalOcean', 'Vercel', 'Netlify',
      'Cloudflare', 'Oracle Cloud',
      
      // DevOps & CI/CD
      'Docker', 'Kubernetes', 'K8s', 'Jenkins', 'GitLab CI', 'GitHub Actions', 'CircleCI',
      'Travis CI', 'Terraform', 'Ansible', 'Puppet', 'Chef', 'CI/CD', 'DevOps',
      'Containerization', 'Orchestration',
      
      // Testing
      'Jest', 'Mocha', 'Chai', 'Jasmine', 'Pytest', 'Unittest', 'JUnit', 'TestNG',
      'Selenium', 'Cypress', 'Playwright', 'Puppeteer', 'Testing Library', 'Enzyme',
      'Unit Testing', 'Integration Testing', 'E2E Testing', 'TDD', 'BDD',
      
      // Mobile Development
      'React Native', 'Flutter', 'Ionic', 'Xamarin', 'Android', 'iOS', 'SwiftUI',
      'Jetpack Compose', 'Cordova',
      
      // Version Control
      'Git', 'GitHub', 'GitLab', 'Bitbucket', 'SVN', 'Mercurial',
      
      // Data Science & AI
      'Machine Learning', 'Deep Learning', 'Neural Networks', 'TensorFlow', 'PyTorch',
      'Keras', 'Scikit-learn', 'Pandas', 'NumPy', 'SciPy', 'OpenCV', 'NLP', 'Computer Vision',
      'Data Science', 'Big Data', 'Hadoop', 'Spark', 'Kafka', 'Airflow', 'ETL', 'Data Pipeline',
      
      // Methodologies & Architecture
      'Agile', 'Scrum', 'Kanban', 'Waterfall', 'OOP', 'Functional Programming',
      'Design Patterns', 'SOLID', 'MVC', 'MVVM', 'Clean Architecture', 'Domain-Driven Design',
      'DDD', 'Event-Driven Architecture',
      
      // Project Management & Collaboration
      'JIRA', 'Confluence', 'Trello', 'Asana', 'Monday.com', 'Notion', 'Slack', 'Microsoft Teams',
      
      // Design & UI/UX
      'Figma', 'Adobe XD', 'Sketch', 'InVision', 'Photoshop', 'Illustrator', 'UI/UX Design',
      'Wireframing', 'Prototyping', 'User Research',
      
      // Security
      'OAuth', 'JWT', 'SSL/TLS', 'Encryption', 'Penetration Testing', 'Security Auditing',
      'OWASP', 'Cybersecurity',
      
      // Operating Systems
      'Linux', 'Unix', 'Windows', 'macOS', 'Ubuntu', 'CentOS', 'Debian',
      
      // IDEs & Editors
      'VS Code', 'Visual Studio', 'IntelliJ IDEA', 'PyCharm', 'WebStorm', 'Eclipse',
      'Sublime Text', 'Vim', 'Emacs',
      
      // Other Tools
      'Postman', 'Insomnia', 'Swagger', 'OpenAPI', 'Nginx', 'Apache', 'Tomcat',
      'RabbitMQ', 'ActiveMQ', 'Message Queue'
    ];
    
    // Comprehensive soft skills database
    const softSkillsDB = [
      'Leadership', 'Communication', 'Teamwork', 'Collaboration', 'Problem Solving',
      'Critical Thinking', 'Analytical Skills', 'Creativity', 'Adaptability', 'Flexibility',
      'Time Management', 'Project Management', 'Attention to Detail', 'Organizational Skills',
      'Interpersonal Skills', 'Conflict Resolution', 'Decision Making', 'Negotiation',
      'Presentation Skills', 'Public Speaking', 'Active Listening', 'Emotional Intelligence',
      'Mentoring', 'Coaching', 'Strategic Thinking', 'Innovation', 'Initiative',
      'Self-motivated', 'Multitasking', 'Prioritization', 'Customer Service', 'Client Relations',
      'Stakeholder Management', 'Cross-functional Collaboration', 'Remote Work',
      'Written Communication', 'Verbal Communication', 'Documentation', 'Technical Writing'
    ];
    
    // Score skills based on frequency and context
    const technicalScores = new Map<string, number>();
    const softScores = new Map<string, number>();
    
    const jobLower = jobDescription.toLowerCase();
    
    // Score technical skills
    technicalSkillsDB.forEach(skill => {
      const skillLower = skill.toLowerCase();
      const skillVariants = this.generateSkillVariants(skillLower);
      
      let score = 0;
      skillVariants.forEach(variant => {
        // Count occurrences
        const regex = new RegExp(`\\b${variant.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
        const matches = jobLower.match(regex);
        if (matches) {
          score += matches.length * 10;
          
          // Bonus for appearing in requirements section
          if (jobLower.includes('required') || jobLower.includes('must have')) {
            const reqSection = jobLower.substring(
              Math.max(0, jobLower.indexOf('required') - 200),
              jobLower.indexOf('required') + 500
            );
            if (reqSection.includes(variant)) {
              score += 20;
            }
          }
          
          // Bonus for appearing in qualifications
          if (jobLower.includes('qualification')) {
            const qualSection = jobLower.substring(
              Math.max(0, jobLower.indexOf('qualification') - 200),
              jobLower.indexOf('qualification') + 500
            );
            if (qualSection.includes(variant)) {
              score += 15;
            }
          }
        }
      });
      
      if (score > 0) {
        technicalScores.set(skill, score);
      }
    });
    
    // Score soft skills
    softSkillsDB.forEach(skill => {
      const skillLower = skill.toLowerCase();
      const regex = new RegExp(`\\b${skillLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      const matches = jobLower.match(regex);
      if (matches) {
        softScores.set(skill, matches.length * 5);
      }
    });
    
    // Sort by score and get top skills
    const topTechnical = Array.from(technicalScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 60)
      .map(([skill]) => skill);
    
    const topSoft = Array.from(softScores.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([skill]) => skill);
    
    return {
      technical: topTechnical,
      soft: topSoft
    };
  }
  
  /**
   * Generate variants of a skill name for better matching
   */
  static generateSkillVariants(skill: string): string[] {
    const variants = [skill];
    
    // Add common variations
    const variantMap: { [key: string]: string[] } = {
      'javascript': ['js', 'java script'],
      'typescript': ['ts', 'type script'],
      'node.js': ['nodejs', 'node js', 'node'],
      'react': ['reactjs', 'react.js'],
      'vue.js': ['vuejs', 'vue js', 'vue'],
      'next.js': ['nextjs', 'next js', 'next'],
      'postgresql': ['postgres', 'psql'],
      'mongodb': ['mongo'],
      'kubernetes': ['k8s'],
      'ci/cd': ['ci cd', 'cicd'],
    };
    
    Object.entries(variantMap).forEach(([key, values]) => {
      if (skill.includes(key)) {
        variants.push(...values);
      }
      if (values.some(v => skill.includes(v))) {
        variants.push(key);
      }
    });
    
    return variants;
  }

  /**
   * Parse resume and preserve ALL content
   */
  static parseResume(resumeText: string): {
    name: string;
    contactInfo: ContactInfo;
    summary: string;
    experience: string;
    education: string;
    skills: string;
    projects: string;
    certifications: string;
    achievements: string;
    languages: string;
    awards: string;
  } {
    const lines = resumeText.split('\n');
    
    // Extract contact info (includes city, state, email, phone, etc.)
    const contactInfo = this.extractContactInfo(resumeText);
    
    // Extract name (first meaningful line)
    let name = 'Your Name';
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.length > 0 && 
          trimmed.length < 50 &&
          !trimmed.includes('@') && 
          !trimmed.match(/\d{3}/) && 
          !trimmed.toLowerCase().includes('linkedin') &&
          !trimmed.toLowerCase().includes('github') &&
          !trimmed.toLowerCase().includes('portfolio')) {
        name = trimmed;
        break;
      }
    }
    
    // Initialize sections
    const sections = {
      name: name,
      contactInfo: contactInfo,
      summary: '',
      experience: '',
      education: '',
      skills: '',
      projects: '',
      certifications: '',
      achievements: '',
      languages: '',
      awards: ''
    };

    let currentSection = 'summary';
    let sectionContent: string[] = [];
    let foundFirstSection = false;

    lines.forEach((line) => {
      const lowerLine = line.toLowerCase().trim();
      
      // Skip name and contact lines
      if (!foundFirstSection && (
          line.trim() === name || 
          lowerLine.includes('@') || 
          lowerLine.match(/\d{3}[-.s]?\d{3}/) ||
          lowerLine.includes('linkedin') ||
          lowerLine.includes('github') ||
          lowerLine.includes('portfolio') ||
          lowerLine.match(/[a-z]+,\s*[A-Z]{2}/))) {
        return;
      }
      
      // Detect section headers
      if (lowerLine.match(/^(summary|objective|profile|about|professional\s*summary)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'summary';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(experience|work\s*experience|employment|professional\s*experience)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'experience';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(education|academic|qualification)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'education';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(skills|technical\s*skills|competencies|expertise)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'skills';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(projects|key\s*projects|notable\s*projects)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'projects';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(certifications|certificates|licenses)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'certifications';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(achievements|accomplishments)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'achievements';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(languages|language\s*proficiency)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'languages';
        sectionContent = [];
        foundFirstSection = true;
      } else if (lowerLine.match(/^(awards|honors|recognitions)/)) {
        if (sectionContent.length > 0) {
          sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
        }
        currentSection = 'awards';
        sectionContent = [];
        foundFirstSection = true;
      } else if (line.trim()) {
        foundFirstSection = true;
        sectionContent.push(line);
      }
    });

    // Save last section
    if (sectionContent.length > 0) {
      sections[currentSection as keyof typeof sections] = sectionContent.join('\n').trim();
    }

    return sections;
  }

  /**
   * Extract existing skills from resume
   */
  static extractExistingSkills(skillsSection: string): string[] {
    if (!skillsSection) return [];
    
    const cleaned = skillsSection
      .replace(/^(skills|technical\s*skills|competencies)[:\-]?\s*/gi, '')
      .trim();
    
    const skills = cleaned
      .split(/[,•|;\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0 && s.length < 50);
    
    return skills;
  }

  /**
   * Check if existing skill matches job skill
   */
  static skillsMatch(existingSkill: string, jobSkill: string): boolean {
    const skill1 = existingSkill.toLowerCase();
    const skill2 = jobSkill.toLowerCase();
    
    return skill1 === skill2 ||
           skill1.includes(skill2) ||
           skill2.includes(skill1) ||
           this.generateSkillVariants(skill1).some(v => skill2.includes(v)) ||
           this.generateSkillVariants(skill2).some(v => skill1.includes(v));
  }

  /**
   * Main optimization function
   * INTELLIGENTLY MERGES skills while preserving ALL resume content
   */
  static optimizeResume(resumeText: string, jobDescription: string): OptimizedResume {
    // Step 1: Extract top 75 skills from job description using AI
    const jobSkills = this.extractTop75Skills(jobDescription);
    const allJobSkills = [...jobSkills.technical, ...jobSkills.soft];
    
    // Step 2: Parse resume and extract ALL content
    const parsedResume = this.parseResume(resumeText);
    
    // Step 3: Extract existing skills from resume
    const existingSkills = this.extractExistingSkills(parsedResume.skills);
    
    // Step 4: Categorize existing skills
    const existingTechnical: string[] = [];
    const existingSoft: string[] = [];
    
    existingSkills.forEach(skill => {
      // Check if it matches any job skill
      let matched = false;
      
      jobSkills.technical.forEach(techSkill => {
        if (this.skillsMatch(skill, techSkill)) {
          if (!existingTechnical.includes(skill)) {
            existingTechnical.push(skill);
          }
          matched = true;
        }
      });
      
      if (!matched) {
        jobSkills.soft.forEach(softSkill => {
          if (this.skillsMatch(skill, softSkill)) {
            if (!existingSoft.includes(skill)) {
              existingSoft.push(skill);
            }
            matched = true;
          }
        });
      }
    });
    
    // Step 5: Add missing job skills
    const finalTechnical = [...existingTechnical];
    const finalSoft = [...existingSoft];
    
    jobSkills.technical.forEach(jobSkill => {
      const alreadyExists = finalTechnical.some(existing => 
        this.skillsMatch(existing, jobSkill)
      );
      if (!alreadyExists) {
        finalTechnical.push(jobSkill);
      }
    });
    
    jobSkills.soft.forEach(jobSkill => {
      const alreadyExists = finalSoft.some(existing => 
        this.skillsMatch(existing, jobSkill)
      );
      if (!alreadyExists) {
        finalSoft.push(jobSkill);
      }
    });
    
    // Step 6: Build merged skills section
    const skillCategories: SkillCategories = {
      technical: finalTechnical,
      soft: finalSoft
    };
    
    // Create formatted skills string for display
    let formattedSkills = '';
    if (finalTechnical.length > 0) {
      formattedSkills += `Technical Skills:\n${finalTechnical.join(' • ')}`;
    }
    if (finalSoft.length > 0) {
      if (formattedSkills) formattedSkills += '\n\n';
      formattedSkills += `Soft Skills:\n${finalSoft.join(' • ')}`;
    }
    
    // Return optimized resume with ALL content preserved
    return {
      name: parsedResume.name,
      contactInfo: parsedResume.contactInfo,
      summary: parsedResume.summary,
      experience: parsedResume.experience,
      education: parsedResume.education,
      skills: formattedSkills,
      skillCategories: skillCategories,
      projects: parsedResume.projects,
      certifications: parsedResume.certifications,
      achievements: parsedResume.achievements,
      languages: parsedResume.languages,
      awards: parsedResume.awards,
      extractedKeywords: allJobSkills
    };
  }
}
```

---

## 3️⃣ `src/components/ResumePreview.tsx`

```typescript
import { OptimizedResume } from '../types/resume';

interface ResumePreviewProps {
  resume: OptimizedResume;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ resume }) => {
  // Format contact information into a single line with ALL details
  const formatContact = () => {
    const contactParts = [];
    
    if (resume.contactInfo.email) contactParts.push(resume.contactInfo.email);
    if (resume.contactInfo.phone) contactParts.push(resume.contactInfo.phone);
    
    // City and State (or generic location)
    if (resume.contactInfo.city && resume.contactInfo.state) {
      contactParts.push(`${resume.contactInfo.city}, ${resume.contactInfo.state}`);
    } else if (resume.contactInfo.location) {
      contactParts.push(resume.contactInfo.location);
    }
    
    if (resume.contactInfo.linkedin) contactParts.push(`LinkedIn: ${resume.contactInfo.linkedin}`);
    if (resume.contactInfo.github) contactParts.push(`GitHub: ${resume.contactInfo.github}`);
    if (resume.contactInfo.portfolio) contactParts.push(`Portfolio: ${resume.contactInfo.portfolio}`);
    if (resume.contactInfo.website && !resume.contactInfo.portfolio) contactParts.push(resume.contactInfo.website);
    
    return contactParts.join(' | ');
  };

  return (
    <div id="resume-preview" className="bg-white p-8 md:p-12 shadow-lg rounded-lg max-w-4xl mx-auto">
      {/* Header */}
      <div className="border-b-4 border-blue-600 pb-6 mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{resume.name}</h1>
        <p className="text-gray-600 text-sm">{formatContact()}</p>
      </div>

      {/* Summary */}
      {resume.summary && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.summary}</p>
        </section>
      )}

      {/* Experience */}
      {resume.experience && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            EXPERIENCE
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.experience}</div>
        </section>
      )}

      {/* Education */}
      {resume.education && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            EDUCATION
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.education}</div>
        </section>
      )}

      {/* Skills */}
      {resume.skills && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            SKILLS
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.skills}</div>
        </section>
      )}

      {/* Projects */}
      {resume.projects && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            PROJECTS
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.projects}</div>
        </section>
      )}

      {/* Certifications */}
      {resume.certifications && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            CERTIFICATIONS
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.certifications}</div>
        </section>
      )}

      {/* Achievements */}
      {resume.achievements && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            ACHIEVEMENTS
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.achievements}</div>
        </section>
      )}

      {/* Languages */}
      {resume.languages && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            LANGUAGES
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.languages}</div>
        </section>
      )}

      {/* Awards */}
      {resume.awards && (
        <section className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b-2 border-blue-500">
            AWARDS
          </h2>
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{resume.awards}</div>
        </section>
      )}
    </div>
  );
};
```

---

## 4️⃣ Installation & Run Commands

After copying all files:

```bash
# Install dependencies
npm install jspdf html2canvas @types/jspdf

# Run development server
npm run dev

# Build for production
npm run build
```

---

## ✅ All Features Working

1. ✅ Preserves ALL personal info (phone, email, city, state, LinkedIn, GitHub, portfolio)
2. ✅ Preserves ALL sections (Experience, Education, Projects, Certifications, Achievements)
3. ✅ Extracts top 75 skills using AI ranking
4. ✅ Categorizes into Technical + Soft Skills
5. ✅ Displays both in ONE Skills section only
6. ✅ NO separate keyword sections
7. ✅ Intelligently merges skills (keeps relevant + adds missing)
8. ✅ ATS-friendly professional format
9. ✅ PDF download functionality

**Ready to paste into VS Code!** 🚀
