export const fileSystem = {
  'home.json': {
    language: 'json',
    icon: '📄',
    content: `{
  "identity": "Bale Raahul",
  "title": "Software Developer",
  "email": "baleraahul@gmail.com",
  "phone": "+91 9121438920",
  "status": "National-Level Hackathon Winner",
  "stack": ["Java", "SQL", "MERN Stack"],
  "bio": "Passionate Software Developer and National-Level Hackathon Winner. Experienced in building data-driven applications and robotics projects with a strong grasp of the SDLC. Proven problem-solver eager to deliver high-quality technical solutions."
}`
  },
  'projects.js': {
    language: 'javascript',
    icon: '📄',
    content: `export const projects = [
  { 
    name: 'DermalScan – AI Skin Disease Detection', 
    tech: ['TensorFlow', 'Python', 'React'],
    description: 'Developed an AI application to classify skin conditions using a CNN model. Implemented image preprocessing and built a functional interface for real-time diagnostic feedback.',
    liveUrl: '#',
    github: 'https://github.com/Raahul-bale'
  },
  { 
    name: 'AI Ticket Classification System', 
    tech: ['NLP', 'DistilBERT', 'SQL'],
    description: 'Automated support ticket categorization using NLP. Fine-tuned DistilBERT and RNN models to categorize tickets by intent and sentiment, improving operational efficiency.',
    liveUrl: '#',
    github: 'https://github.com/Raahul-bale'
  }
];`
  },
  'skills.ts': {
    language: 'typescript',
    icon: '📄',
    content: `interface DeveloperSkills {
  languages: string[];
  web: string[];
  databases: string[];
  tools: string[];
}

export const mySkills: DeveloperSkills = {
  languages: ['Java', 'SQL'],
  web: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'],
  databases: ['MySQL', 'MongoDB'],
  tools: ['Git', 'VS Code', 'Figma', 'Framer']
};`
  },
  'honors.md': {
    language: 'markdown',
    icon: '📄',
    content: `# Education
- **B-Tech, Computer Science & Engineering** (CGPA: 8.93) | *Malla Reddy University, 2023–2027*
- **Senior Secondary Education** (95%) | *SRI GURU Junior College, 2021–2023*

# Internships
## Infosys Springboard | AI & Software Dev Intern
Successfully deployed 'DermalScan' by integrating Deep Learning models into a functional application, following industry-standard SDLC practices.

# Certifications & Awards
1. 🏆 **1st Place (Top Performer)** - Web Development at Visionova 2k25
2. 📜 **Infosys Springboard** - AI-Enabled Facial Skin Aging Detection
3. 📜 **Infosys Springboard** - Prompt Engineering
4. 📜 **Cambridge** - English empower B2 level certification
5. 📜 **Accenture | Forage** - Software Engineering Virtual Experience`
  },
  'contact.env': {
    language: 'bash',
    icon: '📄',
    isForm: true,
    content: `# Fill out these environment variables to establish a connection.
# Click "EXECUTE SEND" below to dispatch the payload.

SENDER_NAME=""
SENDER_EMAIL=""
MESSAGE=""

# --- SOCIAL LINKS ---
GITHUB_URL="https://github.com/Raahul-bale"
LINKEDIN_URL="https://www.linkedin.com/in/raahul-bale-ns012617/"
`
  }
};
