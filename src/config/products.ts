export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductItem {
  title: string;
  slug: string;
  description: string;
  website: string;
  img: string;
  imgDark?: string;
  latestVersion?: string;
  calendarUrl?: string;
  investorPitch?: string;
  stack?: string[];
  extraImages?: string[];
  features: ProductFeature[];
}

export const productsConfig: {
  title: string;
  items: ProductItem[];
} = {
  title: 'Our Products',
  items: [
    {
      title: 'JobJa',
      slug: 'jobja',
      description:
        'JobJa is an AI-assisted job application workspace that streamlines the entire hiring pipeline. Import any job posting via URL or browser extension, tailor your resume and cover letter in seconds, prepare for interviews, and track every application from saved lead to offer in one place.',
      website: 'https://jobja.org',
      img: '/products/products-jobja.org.png',
      latestVersion: 'V1.0',
      calendarUrl: 'https://calendar.app.google/fRTz3jmXSwMFWy6W7',
      investorPitch:
        'JobJa serves over 4,000 job seekers with an end-to-end AI application workspace. We are seeking strategic partners and investors to accelerate user growth, expand browser-assisted workflows, and launch B2B career-services offerings.',
      stack: [
        'Python',
        'Django',
        'Next.js',
        'PostgreSQL',
        'Redis',
        'Celery',
        'Docker',
        'LLM',
      ],
      features: [
        {
          title: 'Smart Job Import & Requirement Extraction',
          description:
            'Capture job postings directly from URLs or the browser extension to automatically parse role requirements, skills, and company details.',
        },
        {
          title: 'Instant Resume & Cover Letter Tailoring',
          description:
            'Customize your resume and cover letters in seconds for each specific role with structured layout control and keyword alignment.',
        },
        {
          title: 'Targeted Interview Preparation',
          description:
            'Practice role-specific interview questions generated directly from the job description and your tailored profile.',
        },
        {
          title: 'End-to-End Application Tracking',
          description:
            'Manage every stage of your job search from saved opportunities and submitted applications to interviews and offers in a unified dashboard.',
        },
      ],
    },
    {
      title: 'DestinAI',
      slug: 'destinai',
      description:
        'DestinAI is an AI-powered career orientation and skills intelligence platform built on the European ESCO taxonomy. Through natural multi-turn dialogue, it maps individual strengths, interests, and work preferences against over 3,000 standardized European occupations and 13,000+ skills to uncover realistic career and educational pathways.',
      website: 'https://destinai.org',
      img: '/products/products-destinai.org.png',
      latestVersion: 'V1.1 Beta',
      calendarUrl: 'https://calendar.app.google/3UFppN7UNRq4XjjJ8',
      investorPitch:
        'DestinAI brings explainable AI and the European ESCO standard to career guidance and workforce development. We are partnering with schools, universities, public employment initiatives, and investors to scale data-driven career discovery across Europe.',
      stack: [
        'Next.js',
        'Python',
        'PostgreSQL',
        'pgvector',
        'Fine-tuned LLMs',
        'Docker',
      ],
      features: [
        {
          title: 'Conversational Career Orientation',
          description:
            'Replaces static multiple-choice tests with an adaptive multi-turn dialogue that uncovers motivational, cognitive, and work-style signals.',
        },
        {
          title: 'European ESCO Taxonomy Matching',
          description:
            'Evaluates user profiles against 3,000+ standardized occupations and 13,000+ skills using fine-tuned language models and vector similarity search.',
        },
        {
          title: 'Transparent, Evidence-Based Pathways',
          description:
            'Connects recommendations directly to conversational evidence with clear skill-gap analysis and educational alignment.',
        },
        {
          title: 'Built for Individuals, Schools & Workforce Programs',
          description:
            'Supports students, career counselors, and institutions in aligning personal aptitude with European labor market demand.',
        },
      ],
    },
    /*
    {
      title: 'Balcão.online',
      slug: 'balcao',
      description:
        'Balcão.online is an autonomous clinical decision support engine that suggests verified treatments, prevents drug interactions, and empowers pharmacies, doctors, and patients with instant pharmacological precision aligned with national and European healthcare standards.',
      website: 'https://balcao.online',
      img: '/products/products-balcao.online.png',
      latestVersion: 'V1.0 Beta',
      calendarUrl: 'https://calendar.app.google/3UFppN7UNRq4XjjJ8',
      stack: ['Next.js', 'Python', 'PostgreSQL', 'AI', 'Docker'],
      features: [
        {
          title: 'Autonomous Clinical Decision Support',
          description:
            'Suggests verified treatments and flags potential drug interactions with instant pharmacological precision.',
        },
        {
          title: 'European Healthcare Standards Alignment',
          description:
            'Built to align with INFARMED, SNS 24, Medical Association, Pharmaceutical Society, and EMA EU clinical guidance.',
        },
      ],
    },
    {
      title: 'ZeroG',
      slug: 'zerog',
      description:
        'ZeroG is a mobile educational application (available on iOS and Android) focused on optimizing the way people learn and memorize information. It is ideal for learning new languages or prepping for crucial exams.',
      website: 'https://zerog.work',
      img: '/products/products-zerog.work.png',
      latestVersion: 'V1.0',
      calendarUrl: 'https://calendar.app.google/aJ7NuDu5cybYjYt27',
      investorPitch:
        'ZeroG has demonstrated strong retention rates in the mobile education sector. We are looking for investment to scale our content libraries and penetrate international language-learning markets.',
      stack: [
        'Flutter',
        'Python',
        'Django',
        'Golang',
        'Docker',
        'Kubernetes',
        'Celery',
        'Redis',
        'Postgres',
        'AI',
        'LLM',
      ],
      extraImages: [
        '/assets/images/products/zerog/img1.jpg',
        '/assets/images/products/zerog/img2.jpg',
        '/assets/images/products/zerog/img3.jpg',
        '/assets/images/products/zerog/img4.jpg',
        '/assets/images/products/zerog/img5.jpg',
      ],
      features: [
        {
          title: 'Spaced Repetition System (SRS)',
          description:
            'Utilizes scientifically proven spaced repetition algorithms to ensure long-term retention of information.',
        },
        {
          title: 'Gamified Learning',
          description:
            'Combines rigorous study techniques with engaging game mechanics to keep users motivated and prevent study fatigue.',
        },
      ],
    },
    {
      title: 'SubFlow',
      slug: 'subflow',
      description:
        'SubFlow is a professional-grade, privacy-centric subtitle studio that allows creators to translate, edit, and refine video subtitles using local AI processing.',
      website: 'https://subflow.work',
      img: '/products/products-subflow.work.png',
      latestVersion: 'V1.0',
      calendarUrl: 'https://calendar.app.google/49R4NE2bQnXHjrQZA',
      investorPitch:
        'SubFlow targets the booming creator economy with a privacy-first approach. We are seeking partners to help integrate with major video platforms and expand our AI localization models.',
      stack: ['NextJS', 'Wasm', 'FFmpeg', 'LLM', 'AI'],
      extraImages: [
        '/assets/images/products/subflow/img1.jpg',
        '/assets/images/products/subflow/img2.jpg',
        '/assets/images/products/subflow/img3.jpg',
        '/assets/images/products/subflow/img4.jpg',
        '/assets/images/products/subflow/img5.jpg',
      ],
      features: [
        {
          title: '100% Private & Local Processing',
          description:
            "Video files and data never leave the user's device. All AI processing happens directly within the browser, ensuring absolute security for sensitive content.",
        },
        {
          title: 'Advanced AI Integration',
          description:
            'Users can plug in their own API keys for top-tier models like Google Gemini, OpenAI, or Anthropic to generate highly accurate, context-aware translations in multiple languages.',
        },
        {
          title: 'Real-Time Workflow',
          description:
            'Offers instant subtitle previews over the video, smart refinement tools (to rephrase or shorten lines), and instant export to industry-standard formats like .SRT.',
        },
      ],
    },
    {
      title: 'Portugal Tools Hub',
      slug: 'pthub',
      description:
        'Portugal Tools Hub is a comprehensive utility platform designed to simplify the financial and bureaucratic aspects of living and working in Portugal, catering to both locals and expats.',
      website: 'https://pthub.me',
      img: '/products/products-pthub.me.png',
      imgDark: '/products/products-pthub.me-dark.png',
      latestVersion: 'V1.0',
      calendarUrl: 'https://calendar.app.google/f3Fhjh7dbyEUS35x8',
      investorPitch:
        'Portugal Tools Hub addresses a critical pain point for the growing expat community in Portugal. We are seeking investment to develop premium B2B features for accounting and legal firms.',
      stack: [
        'NextJS',
        'Python',
        'Django',
        'Docker',
        'Kubernetes',
        'Celery',
        'Redis',
        'Postgres',
        'AWS',
      ],
      extraImages: [
        '/assets/images/products/pthub/img1.jpg',
        '/assets/images/products/pthub/img2.jpg',
        '/assets/images/products/pthub/img3.jpg',
        '/assets/images/products/pthub/img4.jpg',
        '/assets/images/products/pthub/img5.jpg',
        '/assets/images/products/pthub/img6.jpg',
        '/assets/images/products/pthub/img7.jpg',
      ],
      features: [
        {
          title: 'Financial & Tax Calculators',
          description:
            'Includes highly accurate tools to calculate net salary (factoring in IRS and Social Security), estimate municipal property taxes (IMI), and plan for retirement.',
        },
        {
          title: 'Bureaucracy Management',
          description:
            'Features a real-time NIF (tax identification number) validator and an interactive Tax Calendar to help users track important Portuguese tax deadlines and VAT obligations.',
        },
      ],
    },
    {
      title: 'Namak',
      slug: 'namak',
      description:
        'Namak is an all-in-one event management platform built to streamline the planning and execution of everything from intimate gatherings to large-scale events.',
      website: 'https://namak.me',
      img: '/products/products-namak.me.png',
      latestVersion: 'V1.0',
      calendarUrl: 'https://calendar.app.google/X3Y9hVoK4wSS78hz9',
      investorPitch:
        'Namak modernizes event coordination with a focus on safety and scalability. We are looking for strategic partners in the hospitality industry to drive enterprise adoption.',
      stack: [
        'NextJS',
        'Python',
        'Django',
        'Docker',
        'Kubernetes',
        'Celery',
        'Redis',
        'Postgres',
        'AWS',
      ],
      extraImages: [
        '/assets/images/products/namak/img1.jpg',
        '/assets/images/products/namak/img2.jpg',
        '/assets/images/products/namak/img3.jpg',
        '/assets/images/products/namak/img4.jpg',
      ],
      features: [
        {
          title: 'End-to-End Event Coordination',
          description:
            'Features an intuitive interface for event creation, a smart booking system for managing capacity and waitlists, and comprehensive analytics to track attendance and revenue.',
        },
        {
          title: 'Food & Allergen Management',
          description:
            'A standout feature that allows organizers to manage catering menus while collecting and tracking detailed allergen information, ensuring guest safety.',
        },
        {
          title: 'Team Collaboration',
          description:
            'Enables organizers to assign roles, share responsibilities, and keep the entire event team synced on a mobile-friendly platform.',
        },
      ],
    },
    */
  ],
};
