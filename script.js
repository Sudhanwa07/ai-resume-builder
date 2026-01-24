/**
 * AI RESUME BUILDER - VANILLA JAVASCRIPT VERSION
 * 
 * Converted from TypeScript/React to plain JavaScript
 * All functionality preserved exactly as in the original
 */

// ============================================================================
// RESUME OPTIMIZER CLASS
// Converted from: src/services/resumeOptimizer.ts
// ============================================================================

class ResumeOptimizer {
    
    /**
     * Extract contact information with enhanced city/state detection
     * Converted from TypeScript method - TypeScript types removed
     */
    static extractContactInfo(resumeText) {
        const contactInfo = {}; // Was: ContactInfo type
        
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
     * Generate variants of a skill name for better matching
     * Converted from TypeScript method - return type removed
     */
    static generateSkillVariants(skill) {
        const variants = [skill];
        
        // Add common variations
        const variantMap = { // Was: { [key: string]: string[] }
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
     * AI-POWERED: Extract and rank TOP 75+ RELEVANT SKILLS from job description
     * Converted from TypeScript method - return type changed from typed object to plain object
     */
    static extractTop75Skills(jobDescription) {
        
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
        const technicalScores = new Map(); // Was: Map<string, number>
        const softScores = new Map(); // Was: Map<string, number>
        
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
     * Parse resume and preserve ALL content
     * Converted from TypeScript - return type removed, logic preserved
     */
    static parseResume(resumeText) {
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
        let sectionContent = [];
        let foundFirstSection = false;

        lines.forEach((line) => {
            const lowerLine = line.toLowerCase().trim();
            
            // Skip name and contact lines
            if (!foundFirstSection && (
                line.trim() === name || 
                lowerLine.includes('@') || 
                lowerLine.match(/\d{3}[-.\s]?\d{3}/) ||
                lowerLine.includes('linkedin') ||
                lowerLine.includes('github') ||
                lowerLine.includes('portfolio') ||
                lowerLine.match(/[a-z]+,\s*[A-Z]{2}/))) {
                return;
            }
            
            // Detect section headers
            if (lowerLine.match(/^(summary|objective|profile|about|professional\s*summary)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'summary';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(experience|work\s*experience|employment|professional\s*experience)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'experience';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(education|academic|qualification)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'education';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(skills|technical\s*skills|competencies|expertise)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'skills';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(projects|key\s*projects|notable\s*projects)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'projects';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(certifications|certificates|licenses)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'certifications';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(achievements|accomplishments)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'achievements';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(languages|language\s*proficiency)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
                }
                currentSection = 'languages';
                sectionContent = [];
                foundFirstSection = true;
            } else if (lowerLine.match(/^(awards|honors|recognitions)/)) {
                if (sectionContent.length > 0) {
                    sections[currentSection] = sectionContent.join('\n').trim();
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
            sections[currentSection] = sectionContent.join('\n').trim();
        }

        return sections;
    }

    /**
     * Extract existing skills from resume (preserves ALL skills)
     * Converted from TypeScript - return type changed from string[] to plain array
     */
    static extractExistingSkills(skillsSection) {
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
     * Converted from TypeScript - parameter types removed
     */
    static skillsMatch(existingSkill, jobSkill) {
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
     * Converted from TypeScript - return type annotation removed
     */
    static categorizeSkill(skill) {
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
     * Main optimization function - PRESERVES ALL SKILLS, adds job-relevant ones
     * Converted from TypeScript - return type OptimizedResume changed to plain object
     */
    static optimizeResume(resumeText, jobDescription) {
        // Step 1: Extract top 75 skills from job description using AI
        const jobSkills = this.extractTop75Skills(jobDescription);
        const allJobSkills = [...jobSkills.technical, ...jobSkills.soft];
        
        // Step 2: Parse resume and extract ALL content
        const parsedResume = this.parseResume(resumeText);
        
        // Step 3: Extract ALL existing skills from resume (PRESERVE ALL)
        const existingSkills = this.extractExistingSkills(parsedResume.skills);
        
        // Step 4: CORRECTLY categorize ALL EXISTING skills
        const existingTechnical = [];
        const existingSoft = [];
        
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
        const skillCategories = {
            technical: uniqueTechnical,
            soft: uniqueSoft
        };
        
        // Step 8: Create formatted skills string (individual bullet points)
        let formattedSkills = '';
        if (uniqueTechnical.length > 0) {
            formattedSkills += 'Technical / Professional Skills:\n';
            formattedSkills += uniqueTechnical.map(skill => `• ${skill}`).join('\n');
        }
        if (uniqueSoft.length > 0) {
            if (formattedSkills) formattedSkills += '\n\n';
            formattedSkills += 'Soft / Behavioral Skills:\n';
            formattedSkills += uniqueSoft.map(skill => `• ${skill}`).join('\n');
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

// ============================================================================
// PDF GENERATOR CLASS
// Converted from: src/utils/pdfGenerator.ts
// ============================================================================

class PDFGenerator {
    /**
     * Generate PDF from HTML element using html2canvas + jsPDF
     * Converted from TypeScript - async/Promise typing removed
     */
    static async generateFromHTML(elementId, filename = 'resume.pdf') {
        const element = document.getElementById(elementId);
        if (!element) {
            throw new Error('Element not found');
        }

        // Create canvas from HTML
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });

        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf; // Access jsPDF from global window object
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 0;

        pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
        pdf.save(filename);
    }

    /**
     * Fallback PDF generation method
     * Converted from TypeScript - parameter typing removed
     */
    static generatePDF(resume, filename = 'resume.pdf') {
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });

        let yPos = 20;
        const lineHeight = 7;
        const margin = 20;
        const maxWidth = 170;

        // Helper function to add text with word wrap
        const addText = (text, fontSize = 11, isBold = false) => {
            pdf.setFontSize(fontSize);
            if (isBold) {
                pdf.setFont('helvetica', 'bold');
            } else {
                pdf.setFont('helvetica', 'normal');
            }
            
            const lines = pdf.splitTextToSize(text, maxWidth);
            lines.forEach((line) => {
                if (yPos > 280) {
                    pdf.addPage();
                    yPos = 20;
                }
                pdf.text(line, margin, yPos);
                yPos += lineHeight;
            });
        };

        // Add name
        pdf.setFontSize(20);
        pdf.setFont('helvetica', 'bold');
        pdf.text(resume.name, margin, yPos);
        yPos += 10;

        // Add contact info
        const contactParts = [];
        if (resume.contactInfo.email) contactParts.push(resume.contactInfo.email);
        if (resume.contactInfo.phone) contactParts.push(resume.contactInfo.phone);
        if (resume.contactInfo.city && resume.contactInfo.state) {
            contactParts.push(`${resume.contactInfo.city}, ${resume.contactInfo.state}`);
        }
        const contactString = contactParts.join(' • ');
        
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        pdf.text(contactString, margin, yPos);
        yPos += 10;

        // Add sections
        const sections = [
            { title: 'SUMMARY', content: resume.summary },
            { title: 'EXPERIENCE', content: resume.experience },
            { title: 'EDUCATION', content: resume.education },
            { title: 'SKILLS', content: resume.skills },
            { title: 'PROJECTS', content: resume.projects },
            { title: 'CERTIFICATIONS', content: resume.certifications }
        ];

        sections.forEach(section => {
            if (section.content && section.content.trim()) {
                // Add section title
                pdf.setFontSize(14);
                pdf.setFont('helvetica', 'bold');
                pdf.setTextColor(33, 37, 41);
                pdf.text(section.title, margin, yPos);
                yPos += 2;
                
                // Add line under title
                pdf.setDrawColor(59, 130, 246);
                pdf.setLineWidth(0.5);
                pdf.line(margin, yPos, margin + 50, yPos);
                yPos += 8;

                // Add content
                pdf.setTextColor(0, 0, 0);
                addText(section.content, 11, false);
                yPos += 5;
            }
        });

        pdf.save(filename);
    }
}

// ============================================================================
// RESUME PREVIEW RENDERER
// Converted from: src/components/ResumePreview.tsx
// ============================================================================

class ResumePreviewRenderer {
    /**
     * Render resume preview HTML
     * Converted from React component to vanilla JS DOM manipulation
     */
    static render(resume, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Build contact info string
        let contactHTML = '';
        
        if (resume.contactInfo.email) {
            contactHTML += `
                <span class="inline-flex items-center">
                    <svg class="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    ${resume.contactInfo.email}
                </span>
            `;
        }
        
        if (resume.contactInfo.phone) {
            contactHTML += `
                <span class="inline-flex items-center">
                    <svg class="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    ${resume.contactInfo.phone}
                </span>
            `;
        }
        
        if (resume.contactInfo.city && resume.contactInfo.state) {
            contactHTML += `
                <span class="inline-flex items-center">
                    <svg class="w-4 h-4 mr-1 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    ${resume.contactInfo.city}, ${resume.contactInfo.state}
                </span>
            `;
        }
        
        if (resume.contactInfo.linkedin) {
            const linkedinDisplay = resume.contactInfo.linkedin.replace('https://www.linkedin.com/in/', '');
            contactHTML += `
                <span class="inline-flex items-center text-blue-600 hover:text-blue-800">
                    LinkedIn: ${linkedinDisplay}
                </span>
            `;
        }
        
        if (resume.contactInfo.github) {
            const githubDisplay = resume.contactInfo.github.replace('https://github.com/', '');
            contactHTML += `
                <span class="inline-flex items-center text-blue-600 hover:text-blue-800">
                    GitHub: ${githubDisplay}
                </span>
            `;
        }
        
        if (resume.contactInfo.portfolio) {
            contactHTML += `
                <span class="inline-flex items-center text-blue-600 hover:text-blue-800">
                    Portfolio: ${resume.contactInfo.portfolio}
                </span>
            `;
        }

        // Build sections HTML
        let sectionsHTML = '';
        
        // Helper function to render a section
        const renderSection = (title, content) => {
            if (content && content.trim()) {
                return `
                    <section class="mb-6 group">
                        <h2 class="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wide flex items-center">
                            <span class="w-1 h-6 bg-gradient-to-b from-blue-600 to-indigo-600 mr-3 rounded-full"></span>
                            ${title}
                        </h2>
                        <div class="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap pl-4">${content}</div>
                    </section>
                `;
            }
            return '';
        };
        
        sectionsHTML += renderSection('Summary', resume.summary);
        sectionsHTML += renderSection('Experience', resume.experience);
        sectionsHTML += renderSection('Education', resume.education);
        sectionsHTML += renderSection('Skills', resume.skills);
        sectionsHTML += renderSection('Projects', resume.projects);
        sectionsHTML += renderSection('Certifications', resume.certifications);
        sectionsHTML += renderSection('Achievements', resume.achievements);
        sectionsHTML += renderSection('Languages', resume.languages);
        sectionsHTML += renderSection('Awards', resume.awards);

        // Complete HTML
        const html = `
            <div class="border-b-2 border-gradient-to-r from-blue-600 to-indigo-600 pb-4 mb-6">
                <h1 class="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                    ${resume.name}
                </h1>
                <p class="text-gray-600 text-sm flex flex-wrap items-center gap-2">
                    ${contactHTML}
                </p>
            </div>
            ${sectionsHTML}
        `;
        
        container.innerHTML = html;
    }
}

// ============================================================================
// APPLICATION STATE AND EVENT HANDLERS
// Converted from: src/App.tsx (React state and handlers)
// ============================================================================

// Application state (replaces React useState)
let appState = {
    jobDescription: '',
    oldResume: '',
    optimizedResume: null,
    isProcessing: false,
    showPreview: false
};

// DOM element references
let elements = {};

// Initialize application
function initApp() {
    // Get DOM element references
    elements = {
        jobDescriptionInput: document.getElementById('job-description'),
        oldResumeInput: document.getElementById('old-resume'),
        optimizeBtn: document.getElementById('optimize-btn'),
        inputSection: document.getElementById('input-section'),
        previewSection: document.getElementById('preview-section'),
        downloadPdfBtn: document.getElementById('download-pdf-btn'),
        resetBtn: document.getElementById('reset-btn')
    };
    
    // Set up event listeners
    elements.jobDescriptionInput.addEventListener('input', (e) => {
        appState.jobDescription = e.target.value;
    });
    
    elements.oldResumeInput.addEventListener('input', (e) => {
        appState.oldResume = e.target.value;
    });
    
    elements.optimizeBtn.addEventListener('click', handleOptimize);
    elements.downloadPdfBtn.addEventListener('click', handleDownloadPDF);
    elements.resetBtn.addEventListener('click', handleReset);
}

/**
 * Handle optimize button click
 * Converted from React event handler
 */
function handleOptimize() {
    if (!appState.jobDescription.trim() || !appState.oldResume.trim()) {
        alert('Please provide both job description and your current resume.');
        return;
    }
    
    appState.isProcessing = true;
    updateOptimizeButton();
    
    // Simulate processing time (like original)
    setTimeout(() => {
        const result = ResumeOptimizer.optimizeResume(appState.oldResume, appState.jobDescription);
        appState.optimizedResume = result;
        appState.showPreview = true;
        appState.isProcessing = false;
        
        // Update UI
        elements.inputSection.style.display = 'none';
        elements.previewSection.style.display = 'block';
        
        // Render resume preview
        ResumePreviewRenderer.render(result, 'resume-preview');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
}

/**
 * Handle download PDF button click
 * Converted from React async event handler
 */
async function handleDownloadPDF() {
    if (!appState.optimizedResume) return;
    
    try {
        await PDFGenerator.generateFromHTML('resume-preview', 'optimized-resume.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
        PDFGenerator.generatePDF(appState.optimizedResume, 'optimized-resume.pdf');
    }
}

/**
 * Handle reset button click
 * Converted from React event handler
 */
function handleReset() {
    appState.jobDescription = '';
    appState.oldResume = '';
    appState.optimizedResume = null;
    appState.showPreview = false;
    
    // Clear inputs
    elements.jobDescriptionInput.value = '';
    elements.oldResumeInput.value = '';
    
    // Update UI
    elements.inputSection.style.display = 'block';
    elements.previewSection.style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Update optimize button UI based on processing state
 * Replaces React conditional rendering
 */
function updateOptimizeButton() {
    const btn = elements.optimizeBtn;
    const btnContent = btn.querySelector('span');
    
    if (appState.isProcessing) {
        btn.disabled = true;
        btnContent.innerHTML = `
            <svg class="animate-spin -ml-1 mr-3 h-6 w-6 text-white inline-block" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Optimizing Your Resume...
        `;
    } else {
        btn.disabled = false;
        btnContent.innerHTML = `
            <svg class="w-6 h-6 mr-3 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Optimize Resume with AI
        `;
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
