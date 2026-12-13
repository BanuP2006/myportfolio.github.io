export interface EducationItem {
  number: string;
  level: string;
  institution: string;
  details?: string;
  photoKey: string;
  photoAlt: string;
}

export interface SkillRow {
  category: string;
  items: string[];
}

export interface ActivityItem {
  text: string;
  photoKey?: string;
  photoAlt?: string;
}

export interface ActivityGroup {
  id: string;
  title: string;
  subtitle?: string;
  items: ActivityItem[];
}

export const PROFILE = {
  fullName:
    'Mabula Marapperuma Arachchilage Banu Pankaja Maneesha Gunathilaka',
  nameWithInitials: 'GUNATHILAKA M.M.A.B.P.M.',
  phoneDisplay: '+94 718 832 213',
  phoneHref: 'tel:+94718832213',
  whatsappHref: 'https://wa.me/94718832213',
  email: 'banu.pankaja25@gmail.com',
  emailHref: 'mailto:banu.pankaja25@gmail.com',
  instagramHref: 'https://www.instagram.com/maneesha_bp/',
  linkedinHref:
    'https://www.linkedin.com/in/maneesha-gunathilaka-ab294a325/',
  heroHeading: 'Hi, i\u2019m maneesha',
  heroTagline: 'Creative Medical Student & Designer, Gampaha, Sri Lanka',
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Activities', href: '#activities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT = {
  welcomeNote:
    'Welcome to my personal portfolio. I am a dedicated student passionate about learning, research, innovation and continuous personal development. This platform showcases my educational journey, academic achievements, projects, skills and professional interests.',
  biography:
    'I am an MBBS undergraduate of the 37th Batch, Faculty of Medicine, University of Kelaniya, a dedicated student with a strong interest in academic and extracurricular activities. I spend my days exploring modern technology, artificial intelligence and graphic design. By day I explore human biology, and at night I try to find ways to merge modern technology with it.',
  infoBlocks: [
    {
      label: 'Academic interests',
      value:
        'Human biology and basic sciences; how technology develops and how to integrate it into healthcare.',
    },
    {
      label: 'Personal interests',
      value:
        'Digital graphic design, small interactive web projects, arts, crafts and drawing, AI and technology, human biology, road trips with friends.',
    },
    {
      label: 'Strengths',
      value:
        'Structured problem solving, creative communication, decision making under pressure.',
    },
    {
      label: 'Values',
      value: 'Empathy, integrity, curiosity.',
    },
    {
      label: 'Learning philosophy',
      value:
        'I focus on understanding underlying mechanisms rather than memorizing everything. I use diagrams, self-testing and peer discussion to turn information into durable knowledge.',
    },
    {
      label: 'Mission',
      value:
        'Mastering the basics of medicine step by step, while staying actively involved in the technological era.',
    },
    {
      label: 'Languages',
      value:
        'Sinhala (native), English (fluent, academic and professional), Tamil (basic conversational).',
    },
  ],
  vision:
    '"To become a clinician who embraces technological advances, rather than sit and prescribe everyone Paracetamol."',
};

export const EDUCATION: EducationItem[] = [
  {
    number: '01',
    level: 'Primary',
    institution: 'WP/KE Udupila Primary College, Udupila, Grades 1-5',
    photoKey: 'img1',
    photoAlt: 'WP/KE Udupila Primary College, Udupila',
  },
  {
    number: '02',
    level: 'Secondary',
    institution: 'WP/KE Gurukula College, Kelaniya, Grades 6-11',
    details:
      'GCE O/L, all A: Buddhism, Sinhala Language and Literature, History, English Language, Mathematics, Science, Second Language Tamil, Sinhala Literature, Health and Physical Education.',
    photoKey: 'img2',
    photoAlt: 'WP/KE Gurukula College, Kelaniya',
  },
  {
    number: '03',
    level: 'Advanced Level',
    institution: 'WP/GM Bandaranayake College, Gampaha',
    details:
      'Biology A, Physics A, Chemistry A, General English A, Common General Test Pass.',
    photoKey: 'img3',
    photoAlt: 'WP/GM Bandaranayake College, Gampaha',
  },
  {
    number: '04',
    level: 'University',
    institution:
      'Faculty of Medicine, University of Kelaniya. Bachelor of Medicine and Bachelor of Surgery, academic year 2024',
    photoKey: 'img4',
    photoAlt: 'Faculty of Medicine, University of Kelaniya',
  },
];

export const SKILLS: SkillRow[] = [
  {
    category: 'Academic',
    items: [
      'critical thinking',
      'problem solving',
      'analytical thinking',
      'academic writing',
      'literature review',
      'information gathering',
    ],
  },
  {
    category: 'Technical',
    items: [
      'Microsoft Word',
      'Excel',
      'PowerPoint',
      'Google Workspace',
      'graphic design',
      'video editing',
    ],
  },
  {
    category: 'Communication',
    items: [
      'public speaking',
      'presentation',
      'written communication',
      'interpersonal communication',
      'group discussions',
    ],
  },
  {
    category: 'Professional',
    items: [
      'leadership',
      'teamwork',
      'time management',
      'decision making',
      'organization',
      'adaptability',
    ],
  },
  {
    category: 'Creative',
    items: [
      'content creation',
      'graphic design',
      'photography',
      'video production',
      'creative thinking',
    ],
  },
];

export const ACTIVITIES: ActivityGroup[] = [
  {
    id: 'school',
    title: 'School',
    subtitle: 'School Activities',
    items: [
      {
        text: 'Member, Science Society, Bandaranayake College (2022-2024)',
      },
      {
        text: 'Member, Buddhist Society, Bandaranayake College (2022-2024)',
      },
      {
        text: 'Class Monitor, 12-J (2023)',
      },
      {
        text: 'Participant, "X-Ban" Exhibition (2024)',
        photoKey: 'img5',
        photoAlt: 'Participant, "X-Ban" Exhibition (2024)',
      },
    ],
  },
  {
    id: 'university',
    title: 'University',
    subtitle: 'University Activities',
    items: [
      {
        text: 'Event Coordinator, "PERAMBARA\'26"',
        photoKey: 'img6',
        photoAlt: 'Event Coordinator, "PERAMBARA\'26"',
      },
      {
        text: 'Organizing Committee Member, English Day 2026',
        photoKey: 'img7',
        photoAlt: 'Organizing Committee Member, English Day 2026',
      },
      {
        text: 'Photographer, Siyothsara Bakmaha Ulela 26',
        photoKey: 'img8',
        photoAlt: 'Photographer, Siyothsara Bakmaha Ulela 26',
      },
      {
        text: 'Media Campaign Coordinator, Viru Mal Suwanda 2026',
        photoKey: 'img9',
        photoAlt: 'Media Campaign Coordinator, Viru Mal Suwanda 2026',
      },
      {
        text: 'Publicity Committee Coordinator from Batch 37, 35th Anniversary of the Faculty of Medicine, University of Kelaniya',
        photoKey: 'img10',
        photoAlt:
          'Publicity Committee Coordinator from Batch 37, 35th Anniversary of the Faculty of Medicine, University of Kelaniya',
      },
      {
        text: "Member, Batch 37 Students' Academic Circle",
        photoKey: 'img11',
        photoAlt: "Member, Batch 37 Students' Academic Circle",
      },
      {
        text: 'Member, AURA Media, Ragama',
        photoKey: 'img12',
        photoAlt: 'Member, AURA Media, Ragama',
      },
    ],
  },
  {
    id: 'work',
    title: 'Work',
    subtitle: 'Work Experience (2025)',
    items: [
      {
        text: 'Instructing crew member for Dr. Tissa Jananayaka',
        photoKey: 'img13',
        photoAlt: 'Instructing crew member for Dr. Tissa Jananayaka',
      },
      {
        text: 'Head of the instructing team and online learning platform coordinator for Mr. K. Siri Withanage',
        photoKey: 'img14',
        photoAlt:
          'Head of the instructing team and online learning platform coordinator for Mr. K. Siri Withanage',
      },
      {
        text: 'Instructing crew member for Mr. Yasith Ariyawansha',
      },
    ],
  },
];

export const PHOTO_STRIP_ROW_1 = [
  { key: 'img1', alt: 'WP/KE Udupila Primary College, Udupila' },
  { key: 'img2', alt: 'WP/KE Gurukula College, Kelaniya' },
  { key: 'img3', alt: 'WP/GM Bandaranayake College, Gampaha' },
  { key: 'img4', alt: 'Faculty of Medicine, University of Kelaniya' },
  { key: 'img5', alt: 'Participant, "X-Ban" Exhibition (2024)' },
  { key: 'img6', alt: 'Event Coordinator, "PERAMBARA\'26"' },
  { key: 'img7', alt: 'Organizing Committee Member, English Day 2026' },
];

export const PHOTO_STRIP_ROW_2 = [
  { key: 'img8', alt: 'Photographer, Siyothsara Bakmaha Ulela 26' },
  { key: 'img9', alt: 'Media Campaign Coordinator, Viru Mal Suwanda 2026' },
  {
    key: 'img10',
    alt: 'Publicity Committee Coordinator from Batch 37, 35th Anniversary of the Faculty of Medicine, University of Kelaniya',
  },
  { key: 'img11', alt: "Member, Batch 37 Students' Academic Circle" },
  { key: 'img12', alt: 'Member, AURA Media, Ragama' },
  { key: 'img13', alt: 'Instructing crew member for Dr. Tissa Jananayaka' },
  {
    key: 'img14',
    alt: 'Head of the instructing team and online learning platform coordinator for Mr. K. Siri Withanage',
  },
];
