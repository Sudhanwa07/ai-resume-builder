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
   * AI-POWERED: Extract and rank TOP 75+ RELEVANT SKILLS from job description
   * Uses frequency analysis, context scoring, and relevance ranking
   * Includes customer-facing, operations, and process-related skills for relevant roles
   */
  static extractTop75Skills(jobDescription: string): { technical: string[], soft: string[] } {
    
    // Comprehensive technical/professional skills database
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
      'RabbitMQ', 'ActiveMQ', 'Message Queue',
      
      // Customer-facing & Operations Skills
      'Salesforce', 'Zendesk', 'ServiceNow', 'Freshdesk', 'Intercom', 'HubSpot',
      'CRM', 'Customer Support', 'Technical Support', 'Help Desk', 'Ticketing Systems',
      'ITIL', 'SLA Management', 'Incident Management', 'Problem Management', 'Change Management',
      'Service Delivery', 'Service Management', 'Operations Management', 'Process Improvement',
      'Workflow Automation', 'Business Process', 'Root Cause Analysis', 'Escalation Management',
      'Vendor Management', 'Client Onboarding', 'Account Management', 'Relationship Management',
      'Service Level Agreements', 'KPI Tracking', 'Metrics Reporting', 'Quality Assurance',
      'Compliance', 'Audit', 'Risk Management', 'Issue Resolution', 'Customer Success',
      'Customer Experience', 'User Support', 'Training & Documentation', 'Process Documentation'
    ];
    
    // Comprehensive soft/behavioral skills database
    const softSkillsDB = [
      'Leadership', 'Communication', 'Teamwork', 'Collaboration', 'Problem Solving',
      'Critical Thinking', 'Analytical Skills', 'Creativity', 'Adaptability', 'Flexibility',
      'Time Management', 'Project Management', 'Attention to Detail', 'Organizational Skills',
      'Interpersonal Skills', 'Conflict Resolution', 'Decision Making', 'Negotiation',
      'Presentation Skills', 'Public Speaking', 'Active Listening', 'Emotional Intelligence',
      'Mentoring', 'Coaching', 'Strategic Thinking', 'Innovation', 'Initiative',
      'Self-motivated', 'Multitasking', 'Prioritization', 'Customer Service', 'Client Relations',
      'Stakeholder Management', 'Cross-functional Collaboration', 'Remote Work',
      'Written Communication', 'Verbal Communication', 'Documentation', 'Technical Writing',
      'Customer Focus', 'Client Engagement', 'Relationship Building', 'Empathy',
      'Patience', 'Professionalism', 'Work Ethic', 'Accountability', 'Reliability',
      'Proactive', 'Results-driven', 'Detail-oriented', 'Customer-oriented', 'Team Player',
      'Self-starter', 'Fast Learner', 'Continuous Learning', 'Growth Mindset',
      'Stress Management', 'Calm Under Pressure', 'Diplomatic', 'Persuasion',
      'Coordination', 'Scheduling', 'Planning', 'Follow-up', 'Response Time'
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
   * Extract existing skills from resume (preserves ALL skills)
   */
  static extractExistingSkills(skillsSection: string): string[] {
    if (!skillsSection) return [];
    
    // Remove section headers and clean
    const cleaned = skillsSection
      .replace(/^(skills|technical\s*skills|soft\s*skills|competencies|expertise)[:\-]?\s*/gi, '')
      .replace(/technical\s*\/\s*professional\s*skills[:\-]?\s*/gi, '')
      .replace(/soft\s*\/\s*behavioral\s*skills[:\-]?\s*/gi, '')
      .trim();
    
    const skills = cleaned
      .split(/[,•|;\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0 && s.length < 100 && !s.match(/^(skills|technical|soft|professional|behavioral)/i));
    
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
   * Categorize a skill as Technical or Soft
   * Returns 'technical' or 'soft'
   */
  static categorizeSkill(skill: string): 'technical' | 'soft' {
    const skillLower = skill.toLowerCase();
    
    // Comprehensive soft/behavioral skills list (MUST be in soft section)
    const definitiveSoftSkills = [
      'analytical thinking', 'analytical skills', 'analytical',
      'work ethic', 'strong work ethic', 'professional work ethic',
      'communication', 'verbal communication', 'written communication', 'communication skills',
      'follow-up', 'follow up', 'following up',
      'ownership', 'taking ownership', 'accountability',
      'collaboration', 'team collaboration', 'cross-functional collaboration',
      'leadership', 'team leadership', 'leading teams',
      'teamwork', 'team player', 'team work',
      'problem solving', 'problem-solving', 'creative problem solving',
      'critical thinking', 'strategic thinking',
      'creativity', 'creative thinking', 'innovation',
      'adaptability', 'flexibility', 'adapt to change',
      'time management', 'time-management', 'prioritization',
      'project management', 'managing projects',
      'attention to detail', 'detail-oriented', 'meticulous',
      'organizational skills', 'organization', 'organizing',
      'interpersonal skills', 'interpersonal', 'people skills',
      'conflict resolution', 'resolving conflicts',
      'decision making', 'decision-making', 'decisive',
      'negotiation', 'negotiating', 'bargaining',
      'presentation skills', 'presenting', 'presentations',
      'public speaking', 'speaking',
      'active listening', 'listening skills',
      'emotional intelligence', 'empathy', 'understanding',
      'mentoring', 'mentorship', 'coaching',
      'self-motivated', 'self-starter', 'proactive',
      'multitasking', 'multi-tasking', 'juggling priorities',
      'customer service', 'customer focus', 'client service',
      'client relations', 'relationship building', 'building relationships',
      'stakeholder management', 'managing stakeholders',
      'cross-functional', 'cross functional',
      'remote work', 'working remotely', 'distributed teams',
      'documentation', 'documenting',
      'technical writing', 'writing documentation',
      'customer-oriented', 'client-focused',
      'results-driven', 'goal-oriented', 'achievement-oriented',
      'continuous learning', 'learning mindset', 'growth mindset',
      'stress management', 'handling pressure', 'calm under pressure',
      'diplomatic', 'diplomacy', 'tact',
      'persuasion', 'persuasive', 'influencing',
      'coordination', 'coordinating', 'organizing',
      'scheduling', 'planning', 'time planning',
      'patience', 'patient', 'perseverance',
      'professionalism', 'professional', 'professional demeanor',
      'reliability', 'reliable', 'dependable',
      'initiative', 'taking initiative', 'self-initiative',
      'customer engagement', 'engaging customers',
      'response time', 'quick response', 'responsiveness'
    ];
    
    // Check if skill is definitely a soft skill
    for (const softSkill of definitiveSoftSkills) {
      if (skillLower === softSkill || 
          skillLower.includes(softSkill) || 
          softSkill.includes(skillLower)) {
        return 'soft';
      }
    }
    
    // Comprehensive technical/professional skills keywords
    const technicalKeywords = [
      // Programming Languages
      'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'golang',
      'rust', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash', 'dart',
      
      // Frameworks & Libraries
      'react', 'angular', 'vue', 'svelte', 'next.js', 'nuxt', 'redux', 'jquery', 'ember',
      'node.js', 'express', 'nestjs', 'django', 'flask', 'fastapi', 'spring', 'laravel', 'rails',
      
      // Databases
      'mongodb', 'postgresql', 'mysql', 'oracle', 'sqlite', 'redis', 'elasticsearch', 'dynamodb',
      'sql', 'nosql', 'database',
      
      // Cloud & DevOps
      'aws', 'azure', 'gcp', 'google cloud', 'docker', 'kubernetes', 'k8s', 'jenkins',
      'ci/cd', 'terraform', 'ansible', 'devops', 'cloud',
      
      // Web Technologies
      'html', 'css', 'sass', 'scss', 'tailwind', 'bootstrap', 'webpack', 'vite', 'api', 'rest',
      'graphql', 'soap', 'grpc', 'websocket', 'json', 'xml',
      
      // Tools & Software
      'git', 'github', 'gitlab', 'jira', 'confluence', 'postman', 'figma', 'photoshop',
      'salesforce', 'zendesk', 'servicenow', 'crm', 'erp',
      
      // Methodologies
      'agile', 'scrum', 'kanban', 'waterfall', 'oop', 'functional programming', 'tdd', 'bdd',
      'microservices', 'serverless',
      
      // Operations & IT
      'itil', 'sla', 'incident management', 'service delivery', 'ticketing', 'help desk',
      'linux', 'unix', 'windows', 'server', 'network',
      
      // Testing
      'jest', 'mocha', 'cypress', 'selenium', 'testing', 'qa', 'quality assurance',
      
      // Data & AI
      'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'data science', 'pandas',
      'numpy', 'ai', 'nlp', 'computer vision',
      
      // Mobile
      'react native', 'flutter', 'ios', 'android', 'mobile development',
      
      // Security
      'oauth', 'jwt', 'ssl', 'encryption', 'security', 'cybersecurity',
      
      // Other
      'algorithm', 'data structure', 'architecture', 'design pattern', 'performance optimization'
    ];
    
    // Check if skill contains any technical keyword
    for (const techKeyword of technicalKeywords) {
      if (skillLower.includes(techKeyword) || techKeyword.includes(skillLower)) {
        return 'technical';
      }
    }
    
    // Default: treat as technical skill if unsure
    return 'technical';
  }

  /**
   * Main optimization function with CORRECT SKILL CLASSIFICATION
   * 
   * RULES:
   * 1. PRESERVE ALL existing skills - NEVER remove any
   * 2. ADD job-relevant skills that are missing
   * 3. CORRECTLY categorize ALL skills into Technical or Soft
   * 4. Display each skill as individual bullet point
   * 5. NO separate keyword sections
   */
  static optimizeResume(resumeText: string, jobDescription: string): OptimizedResume {
    // Step 1: Extract top 75 skills from job description using AI
    const jobSkills = this.extractTop75Skills(jobDescription);
    const allJobSkills = [...jobSkills.technical, ...jobSkills.soft];
    
    // Step 2: Parse resume and extract ALL content
    const parsedResume = this.parseResume(resumeText);
    
    // Step 3: Extract ALL existing skills from resume (PRESERVE ALL)
    const existingSkills = this.extractExistingSkills(parsedResume.skills);
    
    // Step 4: CORRECTLY categorize ALL EXISTING skills (analytical thinking, work ethic, etc. go to Soft)
    const existingTechnical: string[] = [];
    const existingSoft: string[] = [];
    
    existingSkills.forEach(skill => {
      const category = this.categorizeSkill(skill);
      if (category === 'soft') {
        existingSoft.push(skill);
      } else {
        existingTechnical.push(skill);
      }
    });
    
    // Step 5: ADD job-relevant skills (only if not already present)
    const finalTechnical = [...existingTechnical];
    const finalSoft = [...existingSoft];
    
    // Add new technical skills from job description
    jobSkills.technical.forEach(jobSkill => {
      const alreadyExists = finalTechnical.some(existing => 
        this.skillsMatch(existing, jobSkill)
      );
      if (!alreadyExists) {
        finalTechnical.push(jobSkill);
      }
    });
    
    // Add new soft skills from job description
    jobSkills.soft.forEach(jobSkill => {
      const alreadyExists = finalSoft.some(existing => 
        this.skillsMatch(existing, jobSkill)
      );
      if (!alreadyExists) {
        finalSoft.push(jobSkill);
      }
    });
    
    // Step 6: Remove duplicates and clean up
    const uniqueTechnical = Array.from(new Set(finalTechnical.map(s => s.trim()))).filter(s => s.length > 0);
    const uniqueSoft = Array.from(new Set(finalSoft.map(s => s.trim()))).filter(s => s.length > 0);
    
    // Step 7: Build skill categories
    const skillCategories: SkillCategories = {
      technical: uniqueTechnical,
      soft: uniqueSoft
    };
    
    // Step 8: Create formatted skills string (individual bullet points, NOT merged)
    let formattedSkills = '';
    if (uniqueTechnical.length > 0) {
      formattedSkills += `Technical / Professional Skills:\n`;
      formattedSkills += uniqueTechnical.map(skill => `• ${skill}`).join('\n');
    }
    if (uniqueSoft.length > 0) {
      if (formattedSkills) formattedSkills += '\n\n';
      formattedSkills += `Soft / Behavioral Skills:\n`;
      formattedSkills += uniqueSoft.map(skill => `• ${skill}`).join('\n');
    }
    
    // Return optimized resume with ALL content preserved and skills correctly categorized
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
