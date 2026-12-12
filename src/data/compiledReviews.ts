import { DeduplicatedReviewQuestion, ReviewShiftLog } from '../types';

export const COMPILED_UNIQUE_REVIEWS: DeduplicatedReviewQuestion[] = [
  // REPORTED 4x
  {
    id: 'ur-enculturation-acculturation',
    questionType: 'Long Q (5m)',
    lessonId: 10,
    handoutPage: 'pp. 29–30',
    canonicalQuestion:
      'Explain Enculturation vs. Acculturation, why inculturation is important in daily life, and why the world is moving towards Acculturation.',
    reportedVariants: [
      'Difference between Enculturation and Acculturation (Dec 9 · Sehrish Kanwal)',
      'Acculturation (Dec 8 · Sania)',
      'How inculturation communication is important in your life? (Dec 7 · Rohma)',
      'World is moving towards Acculturation (Dec 7 · Shazma)'
    ],
    reportCount: 4,
    reportedByDates: ['Dec 9 (Sehrish)', 'Dec 8 (Sania)', 'Dec 7 (Rohma)', 'Dec 7 (Shazma)'],
    dateKeys: ['Dec 9', 'Dec 8', 'Dec 7'],
    verifiedAnswer: [
      'Enculturation: Passing one’s own native culture—language, food habits, dress, values, and traditions—from older to younger generations (e.g., Pakistani parents in the UK teaching Urdu and eating traditional meals at home). It anchors personal identity and family continuity.',
      'Acculturation: Learning and adopting the norms and communication rules of a different host culture (e.g., a Pakistani relocating to America learning US social expectations, or interacting across Sindhi, Punjabi, Balochi, and Pashtoon sub-cultures).',
      'Why the World Moves Toward Acculturation: Electronic media, satellite television, the internet, and international travel expose societies constantly to foreign lifestyles, accelerating cross-cultural adaptation.'
    ]
  },

  // REPORTED 3x
  {
    id: 'ur-latimes-1962',
    questionType: 'Short Q (3m)',
    lessonId: 3,
    handoutPage: 'p. 7',
    canonicalQuestion:
      'Which printing development did the Los Angeles Times introduce in 1962, and what was its benefit?',
    reportedVariants: [
      'Which printing was invented in L.A. Times in 1962 and what is its benefit? (Dec 12 · Ria)',
      'What was derived by LA Times in 1962 and what was its benefit? (Dec 10 · Anon)',
      'Which printing was invented by L.A. in 1964? (Dec 9 · Muhammad Taha)'
    ],
    reportCount: 3,
    reportedByDates: ['Dec 12 (Ria)', 'Dec 10 (Anon)', 'Dec 9 (M. Taha)'],
    dateKeys: ['Dec 12', 'Dec 10', 'Dec 9'],
    clarificationNote:
      'One Dec 9 review recalled "1964", whereas the Official Handout (Lesson 3, p. 7) explicitly states 1962.',
    verifiedAnswer: [
      'In 1962, the Los Angeles Times connected computers to traditional Linotype hot-metal typesetters using perforated paper tape paired with an automated dictionary.',
      'Benefit: It automatically computed word hyphenation and column line justification, saving 40% of a human operator’s typesetting time.'
    ]
  },
  {
    id: 'ur-physical-noise-classroom',
    questionType: 'Long Q (5m)',
    lessonId: 4,
    handoutPage: 'p. 13',
    canonicalQuestion:
      'How does Physical Noise disturb a student lecture in class? Give FIVE concrete classroom examples.',
    reportedVariants: [
      'Write five physical noise examples in the classroom while taking a lecture (Dec 9 · Muhammad Taha)',
      'Physical noise during class lecture (Dec 7 · Aina)',
      'How physical noise disturbs the student lecture in class (Dec 7 · Shazma)'
    ],
    reportCount: 3,
    reportedByDates: ['Dec 9 (M. Taha)', 'Dec 7 (Aina)', 'Dec 7 (Shazma)'],
    dateKeys: ['Dec 9', 'Dec 7'],
    verifiedAnswer: [
      'Physical (Mechanical) Noise is external interference in the communication channel that degrades audio or visual signals before reaching the student’s mind.',
      'Five Classroom Examples: (1) Roar of passing motorcycles, traffic horns, or construction outside the room; (2) Loud whirring ceiling fans, AC compressors, or generator hum; (3) Crackling microphone static or blurry projector screen; (4) Ink smudges on printed handouts or faint faded whiteboard text; (5) Parallel side-talk among classmates causing channel overload.'
    ]
  },
  {
    id: 'ur-stereotyping-pakistan',
    questionType: 'Long Q (5m)',
    lessonId: 12,
    handoutPage: 'pp. 33–34',
    canonicalQuestion:
      'What is Stereotyping? Which groups are commonly stereotyped in Pakistani society and media?',
    reportedVariants: [
      'What is stereotyping? (Dec 9 · AxMax)',
      'Stereotype groups in Pakistani society (Dec 9 · Fatima)',
      'Stereotype groups in Pakistan — tell us about it (Dec 8 · Sameer)'
    ],
    reportCount: 3,
    reportedByDates: ['Dec 9 (AxMax)', 'Dec 9 (Fatima)', 'Dec 8 (Sameer)'],
    dateKeys: ['Dec 9', 'Dec 8'],
    verifiedAnswer: [
      'Stereotyping is holding a fixed, attitude-based generalization about all members of a social group, turning untested assumptions into perceived facts. It begins in everyday communication and is amplified by mass media.',
      '8 Common Categories (Lesson 12, p. 34): Age, Race, Ethnicity, Gender, Nationality, Religious belief, Profession, and Social class (plus physical size/disability).',
      'Pakistani Examples: Early Urdu dramas casting regional/ethnic accents as comic relief or villains, assuming hockey skill belongs only to Gojra over Nawabshah, and sweeping occupational stereotypes about police or politicians. Islam explicitly rejects group stereotyping by holding each individual accountable solely for their own deeds.'
    ]
  },

  // REPORTED 2x
  {
    id: 'ur-lithography',
    questionType: 'Short Q (3m)',
    lessonId: 18,
    handoutPage: 'p. 57',
    canonicalQuestion: 'What is Lithography? State its inventor, year, and chemical working principle.',
    reportedVariants: [
      'What is lithography? (Dec 12 · Ria)',
      'Define Lithography (Dec 7 · Aina)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 12 (Ria)', 'Dec 7 (Aina)'],
    dateKeys: ['Dec 12', 'Dec 7'],
    verifiedAnswer: [
      'Invented by Alois Senefelder in 1798, lithography is a flat-surface (planographic) printing process using polished limestone or smooth aluminum/plastic photopolymer plates.',
      'Core Principle: Oil and water do not mix. Greasy image areas attract oil-based ink, while damp non-image areas repel ink—making it faster and cheaper for short print runs.'
    ]
  },
  {
    id: 'ur-social-growth',
    questionType: 'Long Q (5m)',
    lessonId: 9,
    handoutPage: 'pp. 27–28',
    canonicalQuestion: 'Discuss the role and importance of communication in Social Growth.',
    reportedVariants: [
      'Communication role in social growth (Dec 12 · Ria)',
      'Why is communication important for social growth? (Dec 9 · AxMax)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 12 (Ria)', 'Dec 9 (AxMax)'],
    dateKeys: ['Dec 12', 'Dec 9'],
    verifiedAnswer: [
      '1. Shared Values & Community Coherence: Communication transmits moral norms, cooperative habits, and emergency mutual help (rescue calls, disaster aid).',
      '2. Swapping Economic & Practical Expertise: Regions exchange agricultural, financial, and technical ideas to improve living standards.',
      '3. Stimulation & Public Persuasion: Teachers inspire research and leaders mobilize citizens (e.g., reducing excess demand to lower sugar prices).',
      '4. Cumulative Progress Across Time & Space: Books and broadcasts let society build upon earlier science—radio emerged from 150 years of collective scientific communication.'
    ]
  },
  {
    id: 'ur-origin-why-comm',
    questionType: 'Short Q (3m)',
    lessonId: 1,
    handoutPage: 'pp. 3–4',
    canonicalQuestion: 'Define Communication, state its Latin origin, and explain why humans need communication.',
    reportedVariants: [
      'Define communication. Origin of communication (Dec 11 · NF)',
      'Why is communication necessary for humans? (Dec 7 · Moon)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 11 (NF)', 'Dec 7 (Moon)'],
    dateKeys: ['Dec 11', 'Dec 7'],
    verifiedAnswer: [
      'Origin & Definition: Derived from the Latin word COMMUNIS meaning "common" or "to create commonness"—exchanging ideas, facts, and feelings to create shared understanding.',
      '8 Human Needs (Lesson 1, p. 3): Survival, Co-operation, Relationships, Persuasion, Power, Social needs, Information, and Decision making.'
    ]
  },
  {
    id: 'ur-relaxation',
    questionType: 'Short Q (3m)',
    lessonId: 9,
    handoutPage: 'p. 28',
    canonicalQuestion: 'What is the purpose of Relaxation in communication, and how does communication help achieve it?',
    reportedVariants: [
      'Purpose of Relaxation in communication (Dec 11 · NF)',
      'How communication helps in relaxation? (Dec 10 · Anon)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 11 (NF)', 'Dec 10 (Anon)'],
    dateKeys: ['Dec 11', 'Dec 10'],
    verifiedAnswer: [
      'Communication helps humans release daily stress and mental fatigue through light, enjoyable social interactions.',
      'Handout Examples: Sharing jokes, watching humorous TV plays, cheering a favorite sports team, casual gossip, and relaxing "meta-communication" (talking affectionately to pets, plants, or non-living objects).'
    ]
  },
  {
    id: 'ur-newspaper-features',
    questionType: 'Long Q (5m)',
    lessonId: 16,
    handoutPage: 'pp. 46–48',
    canonicalQuestion: 'Describe the General and Specific Features (characteristics) of a Newspaper.',
    reportedVariants: [
      'General and specific features of newspaper (Dec 11 · NF)',
      'What are the general characteristics of a newspaper? (Dec 10 · Anon)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 11 (NF)', 'Dec 10 (Anon)'],
    dateKeys: ['Dec 11', 'Dec 10'],
    verifiedAnswer: [
      'General Features (Content): Hard news reports, editorials, signed columns, letters to the editor, reviews, obituaries, sports, business/finance, entertainment, and classified/display ads.',
      'Five Specific Features: (1) Periodicity (strict regular schedule), (2) Publicity / Accessibility (open to mass public), (3) Timeliness (immediate currency), (4) Universality (wide subject range), and (5) Permanence / Written Record.'
    ]
  },
  {
    id: 'ur-models-limitations',
    questionType: 'Short Q (3m)',
    lessonId: 5,
    handoutPage: 'p. 16',
    canonicalQuestion: 'What are the limitations of communication models?',
    reportedVariants: [
      'What are the limitations of communication models? (Dec 10 · Anon)',
      'Limitations of model (Dec 8 · Sania) + MCQ drawbacks (Dec 7 · Rohma)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 10 (Anon)', 'Dec 8 (Sania)'],
    dateKeys: ['Dec 10', 'Dec 8', 'Dec 7'],
    verifiedAnswer: [
      'Three General Limitations (Lesson 5, p. 16):',
      '1. Over-Simplification (Kaplan, 1964): Stripping out complex human nuances distorts real communication.',
      '2. Confusion of Model with Reality: Treating diagrams as real life—Mortensen warns "the map is not the territory" (Spain is not pink, Minnesota is not "up").',
      '3. Premature Closure: Freezing investigation as if the diagram captures everything.'
    ]
  },
  {
    id: 'ur-mass-comm-characteristics',
    questionType: 'Long Q (5m)',
    lessonId: 6,
    handoutPage: 'p. 22',
    canonicalQuestion: 'What is Mass Communication, and what are its defining characteristics?',
    reportedVariants: [
      'What is mass communication and write its characteristics (Dec 10 · Anon)',
      'Characteristics of Mass Communication (Dec 9 · Sehrish Kanwal)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 10 (Anon)', 'Dec 9 (Sehrish)'],
    dateKeys: ['Dec 10', 'Dec 9'],
    verifiedAnswer: [
      'Mass Communication is the process where an institutional source transmits standardized messages simultaneously to a vast, scattered audience.',
      'Characteristics (Lesson 6, p. 22): (1) Large, heterogeneous, and anonymous audience; (2) Strictly requires technology (print, radio, TV, internet); (3) Institutional/professional gatekeeping; (4) Delayed and indirect feedback (ratings, sales, circulation).'
    ]
  },
  {
    id: 'ur-written-confusion',
    questionType: 'Long Q (5m)',
    lessonId: 7,
    handoutPage: 'p. 23',
    canonicalQuestion: 'Explain Written Message Confusion and its shortcomings.',
    reportedVariants: [
      'Written message confusion (Dec 10 · Anon)',
      'Write the shortcomings of written messages confusion (Dec 7 · Shazma)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 10 (Anon)', 'Dec 7 (Shazma)'],
    dateKeys: ['Dec 10', 'Dec 7'],
    verifiedAnswer: [
      'Without vocal tone or facial cues, written messages suffer three shortcomings (Lesson 7, p. 23):',
      '1. Unexperienced Sensations: Words cannot convey feelings a reader has never lived (e.g., describing Swat Valley’s beauty to someone who never saw mountains).',
      '2. Exaggeration & Tone Misreading: Written adjectives often feel exaggerated or harsher than intended.',
      '3. Historical / Cultural Drift: Historians struggle to decode centuries-old writings after language and social norms change.'
    ]
  },
  {
    id: 'ur-desktop-publishing',
    questionType: 'Long Q (5m)',
    lessonId: 18,
    handoutPage: 'pp. 58–59',
    canonicalQuestion: 'Write a detailed note on Desktop Publishing (DTP).',
    reportedVariants: [
      'Write a note on desktop publishing (Dec 10 · Anon)',
      'Desktop Publishing (Dec 7 · Rohma)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 10 (Anon)', 'Dec 7 (Rohma)'],
    dateKeys: ['Dec 10', 'Dec 7'],
    verifiedAnswer: [
      'Desktop Publishing emerged in the 1980s with personal computers, placing complete page layout, typography, graphics, and proofing on one desk.',
      'Essential Tools: Personal computer, layout software (PageMaker, QuarkXPress), large monitor, and laser printer. It replaced hot-metal typesetters, wrapped text cleanly around graphics, and established PDF as the standard print/web format.'
    ]
  },
  {
    id: 'ur-daily-newspaper-reading',
    questionType: 'Short Q (3m)',
    lessonId: 16,
    handoutPage: 'p. 47',
    canonicalQuestion: 'Do you read the newspaper daily? If yes, why; if no, why not?',
    reportedVariants: [
      'Do you read the newspaper daily? If yes then why, if no then why? (Dec 9 · AxMax)',
      'Why do you or don’t you read a newspaper? Explain (Dec 8 · Sameer)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 9 (AxMax)', 'Dec 8 (Sameer)'],
    dateKeys: ['Dec 9', 'Dec 8'],
    verifiedAnswer: [
      'Model Exam Answer: Yes, reading a daily newspaper builds verified civic awareness across politics, economy, sports, and education; improves analytical thinking and vocabulary through editorials and signed columns; and offers a self-paced, permanent written record (whereas readers who skip print rely on instant digital news).'
    ]
  },
  {
    id: 'ur-handwritten-to-printed',
    questionType: 'Long Q (5m)',
    lessonId: 13,
    handoutPage: 'pp. 36–39',
    canonicalQuestion: 'Trace the history of manuscripts in Europe and the transition from handwritten books to printed books.',
    reportedVariants: [
      'Manuscripts in Europe (Dec 9 · Fatima)',
      'Handwritten books to printing books: describe brief history (Dec 8 · Sameer)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 9 (Fatima)', 'Dec 8 (Sameer)'],
    dateKeys: ['Dec 9', 'Dec 8'],
    verifiedAnswer: [
      '1. Monastic Manuscripts (7th–13th c.): Clerics hand-copied illuminated religious books (Book of Durrow ~680 AD, Book of Kells) as worship, yet locked access and zero uniform cataloging kept public impact minimal.',
      '2. University Secularization (13th–15th c.): Italian universities and returning Crusaders drove wider demand for secular texts.',
      '3. East Asian Pioneers & Gutenberg (868–1450s): Chinese block printing (Diamond Sutra 868 AD), Bi Sheng’s clay type (1041 AD), Baghdad’s paper mill (794 AD), and Gutenberg’s 1440s movable metal type + oil-based ink transformed books into a mass medium (incunabula pre-1500).'
    ]
  },
  {
    id: 'ur-entropy',
    questionType: 'Short Q (3m)',
    lessonId: 5,
    handoutPage: 'p. 18',
    canonicalQuestion: 'What is Entropy in communication theory?',
    reportedVariants: [
      'What is Entropy (Dec 9 · Fatima)',
      'Entropy (Dec 7 · Shazma)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 9 (Fatima)', 'Dec 7 (Shazma)'],
    dateKeys: ['Dec 9', 'Dec 7'],
    verifiedAnswer: [
      'Entropy is the degree of uncertainty or unpredictability in a communication situation. It rises as available choices increase; informative value falls as probability rises.',
      'Handout Example: A two-headed coin carries ZERO entropy (0% uncertainty) because heads is guaranteed.'
    ]
  },
  {
    id: 'ur-favourite-book',
    questionType: 'Long Q (5m)',
    lessonId: 16,
    handoutPage: 'pp. 49–50',
    canonicalQuestion: 'Write about your favourite book and give reasons why you like it.',
    reportedVariants: [
      'Write about your favourite book, give reasons why do you like it (Dec 9 · Fatima)',
      'Write your favourite book and give reasons (Dec 7 · Kanwal)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 9 (Fatima)', 'Dec 7 (Kanwal)'],
    dateKeys: ['Dec 9', 'Dec 7'],
    verifiedAnswer: [
      'Exam-Ready Model Structure (Open Reflective Question): (1) Name a specific nonfiction, history, or educational book clearly and summarize its main theme in 2–3 sentences; (2) Give 3 structured reasons grounded in Lesson 16’s value of books: deep structured ideas beyond daily headlines, vocabulary and critical-thinking growth, and lasting written reference across generations.'
    ]
  },
  {
    id: 'ur-voice-accentuation',
    questionType: 'Short Q (3m)',
    lessonId: 7,
    handoutPage: 'p. 24',
    canonicalQuestion: 'Define Voice Accentuation with examples.',
    reportedVariants: [
      'Define Voice Accentuation (Dec 7 · Aina)',
      'Voice accentuation (Dec 7 · Moon)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 7 (Aina)', 'Dec 7 (Moon)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'Voice Accentuation is varying vocal pitch, loudness, and word stress to express emotion, urgency, or social respect—such as energizing a crowd at a mass rally, dramatic TV/radio delivery, or speaking gently to a baby versus respectfully to a father or teacher.'
    ]
  },
  {
    id: 'ur-interpersonal',
    questionType: 'Short Q (3m)',
    lessonId: 6,
    handoutPage: 'p. 21',
    canonicalQuestion: 'Define Interpersonal Communication with an example.',
    reportedVariants: [
      'Define Interpersonal with example (Dec 7 · Aina)',
      'Interpersonal communication with example (Dec 7 · Kanwal)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 7 (Aina)', 'Dec 7 (Kanwal)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'Interpersonal communication is direct two-way exchange between individuals allowing immediate verbal and non-verbal feedback without requiring mass media technology—for example, two classmates discussing lecture notes, or a doctor advising a patient.'
    ]
  },
  {
    id: 'ur-article-19',
    questionType: 'Long Q (5m)',
    lessonId: 17,
    handoutPage: 'p. 53',
    canonicalQuestion: 'Explain Article 19 of the 1973 Constitution of Pakistan.',
    reportedVariants: [
      'Article 19 Wala 1973 (Dec 7 · Shazma)',
      'Article 19 (Dec 7 · Moon)'
    ],
    reportCount: 2,
    reportedByDates: ['Dec 7 (Shazma)', 'Dec 7 (Moon)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'Article 19 guarantees every citizen freedom of speech, expression, and freedom of the press, subject to reasonable restrictions imposed by law in the interest of:',
      '1. The glory of Islam · 2. Integrity, security, or defence of Pakistan · 3. Friendly relations with foreign states · 4. Public order, decency, or morality · 5. Contempt of court, or commission of / incitement to an offence.'
    ]
  },

  // REPORTED 1x (Unique Single-Report Questions)
  {
    id: 'ur-major-fields',
    questionType: 'Long Q (5m)',
    lessonId: 1,
    handoutPage: 'p. 4',
    canonicalQuestion: 'Explain briefly two (or three) major fields of Mass Communication.',
    reportedVariants: ['Explain briefly two major fields of mass communication (Dec 12 · Ria)'],
    reportCount: 1,
    reportedByDates: ['Dec 12 (Ria)'],
    dateKeys: ['Dec 12'],
    verifiedAnswer: [
      'Lesson 1 (p. 4) identifies three major fields: (1) General Information (news reporting, journalism, documentaries), (2) Public Relations (building mutual goodwill and public trust for an organization), and (3) Publicity / Advertising (commercial persuasion to sell products/services).'
    ]
  },
  {
    id: 'ur-commercial-ads',
    questionType: 'Short Q (3m)',
    lessonId: 8,
    handoutPage: 'p. 25',
    canonicalQuestion: 'Why are messages used in commercial advertising, and what is their basic purpose?',
    reportedVariants: ['Why message use in commercial advertising? What is its basic purpose? (Dec 12 · Ria)'],
    reportCount: 1,
    reportedByDates: ['Dec 12 (Ria)'],
    dateKeys: ['Dec 12'],
    verifiedAnswer: [
      'Advertising uses persuasive mass messages specifically for commercial gain—promoting products or services to drive sales (unlike Propaganda, which distorts facts to harm an opponent).'
    ]
  },
  {
    id: 'ur-feedback-importance',
    questionType: 'Long Q (5m)',
    lessonId: 4,
    handoutPage: 'pp. 11, 17',
    canonicalQuestion: 'Why is Feedback important in communication?',
    reportedVariants: ['Feedback kiu important hai? (Dec 11 · NF)'],
    reportCount: 1,
    reportedByDates: ['Dec 11 (NF)'],
    dateKeys: ['Dec 11'],
    verifiedAnswer: [
      'Feedback is "behavior tested against its result such that the result influences future behavior" (Lesson 4, p. 11). It verifies whether decoding succeeded, allows immediate correction of noise or confusion, turns one-way transmission into an interactive loop, and guides future actions through direct, moderately direct, or indirect cues (sales, votes, course enrollment).'
    ]
  },
  {
    id: 'ur-labeling',
    questionType: 'Long Q (5m)',
    lessonId: 11,
    handoutPage: 'p. 32',
    canonicalQuestion: 'Explain Labeling as a linguistic barrier with an example.',
    reportedVariants: ['Explain labeling as linguistics barrier with an example (Dec 10 · Anon)'],
    reportCount: 1,
    reportedByDates: ['Dec 10 (Anon)'],
    dateKeys: ['Dec 10'],
    verifiedAnswer: [
      'Labeling attaches a fixed, sweeping tag to an entire group or institution, biasing how listeners interpret them (Lesson 11, p. 32). Handout Examples: Calling Scottish people "stingy," calling a tribe "quarrelsome," or automatic third-world suspicion toward UN agencies.'
    ]
  },
  {
    id: 'ur-field-of-experience',
    questionType: 'Long Q (5m)',
    lessonId: 5,
    handoutPage: 'p. 17',
    canonicalQuestion: 'Write the elements of Field of Experience and give an example.',
    reportedVariants: ['Write the elements of field of experience and give an example (Dec 10 · Anon)'],
    reportCount: 1,
    reportedByDates: ['Dec 10 (Anon)'],
    dateKeys: ['Dec 10'],
    verifiedAnswer: [
      'Elements: Language/vocabulary, education/knowledge, culture/religion, social values/attitudes, and past life experiences. Understanding occurs in the overlapping zone between sender and receiver—e.g., an IT lecturer replacing technical jargon with everyday analogies so beginners understand.'
    ]
  },
  {
    id: 'ur-ancient-printing',
    questionType: 'Short Q (3m)',
    lessonId: 2,
    handoutPage: 'pp. 5, 38',
    canonicalQuestion: 'Write the history of ancient printing.',
    reportedVariants: ['Write the history of ancient printing (Dec 10 · Anon)'],
    reportCount: 1,
    reportedByDates: ['Dec 10 (Anon)'],
    dateKeys: ['Dec 10'],
    verifiedAnswer: [
      'Began with Chinese wooden block printing—producing the Diamond Sutra (868 AD)—followed by Bi Sheng’s baked-clay movable type (1041 AD), Korean metal foundries (early 15th c.), Baghdad’s paper mill (794 AD), and Gutenberg’s 1440s movable metal type + oil-based ink.'
    ]
  },
  {
    id: 'ur-intrapersonal',
    questionType: 'Short Q (3m)',
    lessonId: 6,
    handoutPage: 'p. 21',
    canonicalQuestion: 'What is meant by Intrapersonal Communication?',
    reportedVariants: ['What is meant by Intrapersonal? (Dec 9 · AxMax)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (AxMax)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Internal communication occurring inside a single individual via brain and nerves—such as thinking, silent self-talk/monologue, meditation, daydreaming, and dreaming (Lesson 6, p. 21).'
    ]
  },
  {
    id: 'ur-printing-authority',
    questionType: 'Long Q (5m)',
    lessonId: 2,
    handoutPage: 'p. 6',
    canonicalQuestion: 'Why was the printing press meaningful regarding traditional authority / authorization?',
    reportedVariants: ['Why printing press was meaningful for authorization? (Dec 9 · AxMax)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (AxMax)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Printing broke the monopoly of church clerics and monarchs over handwritten Latin books—spreading Martin Luther’s vernacular German Bible and Reformation ideas, fostering scientific communities, establishing copyright laws, and enabling private silent reading (Lesson 2, p. 6).'
    ]
  },
  {
    id: 'ur-circulation-table',
    questionType: 'Long Q (5m)',
    lessonId: 16,
    handoutPage: 'p. 48',
    canonicalQuestion: 'Handout Table Question: Top World Daily Newspapers Circulation.',
    reportedVariants: ['There was a Table in long questions (Dec 9 · AxMax)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (AxMax)'],
    dateKeys: ['Dec 9'],
    clarificationNote:
      'Within Lessons 1–18, the primary quantitative table is the Top 10 World Daily Newspapers Circulation table (Lesson 16, p. 48; Lesson 3, p. 7).',
    verifiedAnswer: [
      'Japan leads global daily circulation (#1 Yomiuri Shimbun ~14.07M, #2 Asahi Shimbun ~12.12M, 3 dailies >4M), alongside Europe’s largest daily Bild (Germany, ~3.87M–4.5M), China’s Canako Xiaoxi, and USA Today (~2M).'
    ]
  },
  {
    id: 'ur-lengthy-message',
    questionType: 'Short Q (3m)',
    lessonId: 4,
    handoutPage: 'pp. 11, 13, 23',
    canonicalQuestion: 'Why can a receiver not understand the exact meaning of a lengthy message?',
    reportedVariants: ['Why the receiver cannot understand the exact meaning of lengthy message (Dec 9 · Muhammad Taha)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (M. Taha)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      '1. Interpreter & Semantic Noise (L4 p. 11): Hardly any message is decoded 100% identically. 2. Channel Overload (L4 p. 13): Excessive length exceeds processing capacity. 3. Written Distortion (L7 p. 23 & L8 p. 26): Lengthy text loses focus and invites misreading—which is why Lesson 8 prescribes Brevity of Message.'
    ]
  },
  {
    id: 'ur-india-rti',
    questionType: 'Long Q (5m)',
    lessonId: 17,
    handoutPage: 'p. 52',
    canonicalQuestion: 'Explain India’s Right to Information (RTI) Act (2005).',
    reportedVariants: ['Indian right about information (Dec 9 · Muhammad Taha)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (M. Taha)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Introduced July 2000 and effective October 12, 2005, India’s RTI Act requires Public Information Officers (PIOs) to supply requested public records within 30 days—or within 48 hours if life and liberty are at stake—placing the burden of proof on the agency if it refuses.'
    ]
  },
  {
    id: 'ur-radio-breakthrough',
    questionType: 'Long Q (5m)',
    lessonId: 3,
    handoutPage: 'pp. 8–9',
    canonicalQuestion: 'Why was Radio a major breakthrough in mass communication?',
    reportedVariants: ['Radio as a breakthrough (Dec 9 · Fatima)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (Fatima)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Following Guglielmo Marconi’s 1895 wireless experiments, radio overcame literacy barriers and physical shipping delays to bring live voice news and music into homes—financed commercially in the US (WEAF $50 ad 1922; 1934 FCC) and via public license taxes in the UK (BBC 1923) and Canada (CBC).'
    ]
  },
  {
    id: 'ur-conflict-message',
    questionType: 'Long Q (5m)',
    lessonId: 8,
    handoutPage: 'pp. 25–26',
    canonicalQuestion: 'Why is it difficult to compose a message when the subject matter involves conflict?',
    reportedVariants: ['Why is it difficult to compose msg when subject of matter is of conflict (Dec 9 · Fatima)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (Fatima)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Because the Message is the most sensitive stage of communication, identical words carry conflicting meanings across parties (e.g., "peaceful solution of Kashmir" for Pakistan, India, the UN, and Kashmiris). Lesson 8 prescribes three solutions: Standard Language, Brevity of Message, and multicultural Ethics.'
    ]
  },
  {
    id: 'ur-newspaper-vs-magazine',
    questionType: 'Short Q (3m)',
    lessonId: 16,
    handoutPage: 'pp. 46–48',
    canonicalQuestion: 'What is the difference between a Newspaper and a Magazine?',
    reportedVariants: ['Difference between newspaper and magazines (Dec 9 · Sehrish Kanwal)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (Sehrish)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Frequency: Newspapers publish daily or weekly for urgent news; Magazines publish weekly, biweekly, monthly, bimonthly, or quarterly (NEVER daily). Audience: Newspapers target general public mass readership; Magazines target niche consumer interests or business "controlled circulation" readers.'
    ]
  },
  {
    id: 'ur-language-barriers',
    questionType: 'Short Q (3m)',
    lessonId: 7,
    handoutPage: 'pp. 23, 31–32',
    canonicalQuestion: 'Explain Communication and Language Barriers.',
    reportedVariants: ['Communication and language barriers (Dec 9 · Sehrish Kanwal)'],
    reportCount: 1,
    reportedByDates: ['Dec 9 (Sehrish)'],
    dateKeys: ['Dec 9'],
    verifiedAnswer: [
      'Verbal barriers in Lesson 7 include Linguistic Barrier (different languages/idioms), Standard Meaning’s Problem ("hot" vs. "40°C"), Written Message Confusion, and Static Evaluation—compounded by Lesson 11’s four language flaws: Polarization, Labeling, Static Meanings, and Indiscrimination.'
    ]
  },
  {
    id: 'ur-telex',
    questionType: 'Short Q (3m)',
    lessonId: 15,
    handoutPage: 'p. 45',
    canonicalQuestion: 'Write a note on Telex.',
    reportedVariants: ['Telex (Dec 8 · Sania)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sania)'],
    dateKeys: ['Dec 8'],
    verifiedAnswer: [
      'Telex (1935) used type-A rotary dialing and 5-bit Baudot dot codes for automated teleprinter text routing (first wide network in 1930s Germany). It ran at 45.5 bits/sec, with up to 25 telex channels sharing a single long-distance telephone line.'
    ]
  },
  {
    id: 'ur-methods-before-print',
    questionType: 'Short Q (3m)',
    lessonId: 2,
    handoutPage: 'pp. 3, 5',
    canonicalQuestion: 'What were the methods of communication before the printing press?',
    reportedVariants: ['Methods of communication before printing press (Dec 8 · Sania)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sania)'],
    dateKeys: ['Dec 8'],
    verifiedAnswer: [
      'Spoken face-to-face talk and signals, stone/clay carvings, writing experiments on the bark of certain trees and papyrus scrolls, hand-copied royal letters/leaflets from courts to nobles, and religious manuscripts copied manually by monastery clerics.'
    ]
  },
  {
    id: 'ur-women-beauty-media',
    questionType: 'Long Q (5m)',
    lessonId: 12,
    handoutPage: 'p. 35',
    canonicalQuestion: 'How does mass media / print media stereotype women’s beauty?',
    reportedVariants: ['About women beauty from printing press / media stereotyping (Dec 8 · Sania)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sania)'],
    dateKeys: ['Dec 8'],
    verifiedAnswer: [
      'Lesson 12 (p. 35) highlights how print and visual media promote unattainable thinness ideals fueling a $100B/year US diet industry: 1 in 4 college women shows eating-disorder symptoms, 35% of girls ages 6–12 have dieted (2003 Teen Magazine), and a human-scale Barbie computer study proved those proportions biologically impossible.'
    ]
  },
  {
    id: 'ur-madras-or-muslim-press',
    questionType: 'Short Q (3m)',
    lessonId: 14,
    handoutPage: 'pp. 6, 41',
    canonicalQuestion: 'Explain early printing press in Madras / Muslim territory ("madaras printing press").',
    reportedVariants: ['In madaras printing press (Dec 8 · Sania)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sania)'],
    dateKeys: ['Dec 8'],
    clarificationNote:
      'Covers both Madras (South India, L14 p. 41) and Muslim territory (Andalusia, L2 p. 6) in case "madaras" meant either.',
    verifiedAnswer: [
      'Madras (South India, L14 p. 41): Print began with Richard Johnson’s Madras Courier (1785), Hurkaru (1791), Madras Gazette & India Herald (1795), and The Hindu (1878).',
      'Muslim Territory (L2 p. 6): First printing press operated in Andalusia (Muslim Spain) in the 1480s, run by Jewish merchants printing Hebrew script before moving to Istanbul in the 1490s.'
    ]
  },
  {
    id: 'ur-cultural-complexity',
    questionType: 'Long Q (5m)',
    lessonId: 10,
    handoutPage: 'pp. 29–30',
    canonicalQuestion: 'Explain Cultural Complexity in intercultural communication.',
    reportedVariants: ['Different Cultural complexity in communication? (Dec 8 · Sameer)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sameer)'],
    dateKeys: ['Dec 8'],
    verifiedAnswer: [
      'Cultural complexity arises because identical gestures and phrases carry opposite meanings across cultures (Lesson 10, p. 30): e.g., direct eye contact to elders is disrespectful in Indonesia yet expected in the US; white roses mean condolence in Japan; "come over and pay us a visit" in America is a polite farewell, not a formal invitation. Severe mismatch causes Cultural Shock.'
    ]
  },
  {
    id: 'ur-shannon-noise-why',
    questionType: 'Long Q (5m)',
    lessonId: 4,
    handoutPage: 'pp. 12–13',
    canonicalQuestion: 'The Shannon–Weaver model includes Noise: what is it and why is it included?',
    reportedVariants: ['Shannon weaver model has noise in it explain what is it and why it is included? (Dec 8 · Sameer)'],
    reportCount: 1,
    reportedByDates: ['Dec 8 (Sameer)'],
    dateKeys: ['Dec 8'],
    verifiedAnswer: [
      'In Shannon–Weaver (1947/49), Noise is external physical/mechanical interference (motorbike roar, TV snow, windscreen mist, smudges) distorting the channel signal. It was included because Bell Labs engineers needed to measure and compensate for real-world signal degradation between transmitter and receiver.'
    ]
  },
  {
    id: 'ur-ifj-five-codes',
    questionType: 'Long Q (5m)',
    lessonId: 17,
    handoutPage: 'p. 55',
    canonicalQuestion: 'Explain five codes of ethics / conduct for a journalist (IFJ Declaration).',
    reportedVariants: ['Five code of journalist (Dec 7 · Aina)'],
    reportCount: 1,
    reportedByDates: ['Dec 7 (Aina)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'From the IFJ Declaration (Bordeaux 1954 / Helsingor 1986): (1) Respect for truth and public’s right to truth; (2) Defending freedom of fair comment & criticism; (3) Reporting only known, verified facts without suppression/falsification; (4) Using honest methods & promptly correcting harmful errors; (5) Protecting confidential sources & avoiding discrimination—rejecting plagiarism, malicious misrepresentation, libel/slander, and bribery.'
    ]
  },
  {
    id: 'ur-telephone-dev',
    questionType: 'Long Q (5m)',
    lessonId: 15,
    handoutPage: 'pp. 44–45',
    canonicalQuestion: 'Describe the technological developments in the Telephone.',
    reportedVariants: ['Development of telephone (Dec 7 · Shazma)'],
    reportCount: 1,
    reportedByDates: ['Dec 7 (Shazma)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'Patented by Alexander Graham Bell & Thomas Watson on March 7, 1876 as a "modified version of a telegraph." Early magnetic phones suffered shouting, distortion, and lag until Edison separated the movable earpiece and speaking tube. Key upgrades: 1878 New Haven manual exchange, 1891 automatic rotary dialing, 1912 vacuum-tube amplifier (1915 transcontinental call), 1956 transatlantic cable, 1962 satellites, and 1980 fiber-optics.'
    ]
  },
  {
    id: 'ur-newspaper-income',
    questionType: 'Short Q (3m)',
    lessonId: 3,
    handoutPage: 'p. 8',
    canonicalQuestion: 'What is the primary income source of a newspaper?',
    reportedVariants: ['Income source of news paper (Dec 7 · Kanwal)'],
    reportCount: 1,
    reportedByDates: ['Dec 7 (Kanwal)'],
    dateKeys: ['Dec 7'],
    verifiedAnswer: [
      'Newspapers earn almost all of their income from Advertising—either by achieving massive circulation to charge higher ad rates, or by targeting affluent niche demographics (Lesson 3, p. 8).'
    ]
  },
  {
    id: 'ur-mcq-topics-recap',
    questionType: 'MCQ Topics Recap',
    lessonId: 2,
    handoutPage: 'pp. 5, 13, 22, 48',
    canonicalQuestion: 'Consolidated MCQ Topics Reported Across Dec 7–12 Reviews (Zero Duplicates)',
    reportedVariants: [
      'Most ranked newspaper/printing country · Diamond Sutra · Block printing (Dec 7–8)',
      'Shannon–Weaver & communication model drawbacks (Dec 7)',
      'Verbal vs. Non-verbal ~90% · Culture · Conflict solutions · L1–11 conceptual (Dec 7–11)'
    ],
    reportCount: 6,
    reportedByDates: ['Dec 12', 'Dec 10', 'Dec 9', 'Dec 8', 'Dec 7'],
    dateKeys: ['Dec 12', 'Dec 10', 'Dec 9', 'Dec 8', 'Dec 7'],
    verifiedAnswer: [
      'Quick Verified Answers for All Reported Review MCQs: (1) Top newspaper circulation country = Japan (L3 p. 7 / L16 p. 48); (2) Oldest dated printed book = Diamond Sutra, 868 AD, China block printing (L2 p. 5); (3) Non-verbal share = ~90% via 5 senses (L6 p. 22); (4) Shannon–Weaver drawbacks = linearity, tech bias, little concern for interpretation (L4 p. 13); (5) Conflict solutions = Standard language, Brevity, Ethics—NOT Local language (L8 p. 26).'
    ]
  }
];

export const REVIEW_SHIFT_LOGS: ReviewShiftLog[] = [
  { id: 'log-1', date: '12 Dec 2026', dateKey: 'Dec 12', time: '09:30 AM', sharedBy: 'Ria', difficultyNote: 'Easy–Fair', mcqNote: 'Mostly quiz bank MCQs; 3–4 confusing.', questionIds: ['ur-lithography', 'ur-commercial-ads', 'ur-latimes-1962', 'ur-major-fields', 'ur-social-growth'] },
  { id: 'log-2', date: '11 Dec 2026', dateKey: 'Dec 11', time: '11:00 AM', sharedBy: 'NF', difficultyNote: 'Easy', mcqNote: 'Straightforward handout & quiz-bank MCQs.', questionIds: ['ur-origin-why-comm', 'ur-relaxation', 'ur-feedback-importance', 'ur-newspaper-features'] },
  { id: 'log-3', date: '10 Dec 2026', dateKey: 'Dec 10', time: '02:00 PM', sharedBy: 'Anonymous (••••••)', difficultyNote: 'Fair', mcqNote: 'Heavy focus on barriers, models & newspapers.', questionIds: ['ur-labeling', 'ur-field-of-experience', 'ur-newspaper-features', 'ur-models-limitations'] },
  { id: 'log-4', date: '10 Dec 2026', dateKey: 'Dec 10', time: '02:00 PM', sharedBy: 'Anonymous (....)', difficultyNote: 'Fair', mcqNote: 'Book names given and topics asked; few dates.', questionIds: ['ur-ancient-printing', 'ur-latimes-1962', 'ur-relaxation', 'ur-mass-comm-characteristics', 'ur-written-confusion', 'ur-desktop-publishing'] },
  { id: 'log-5', date: '09 Dec 2026', dateKey: 'Dec 9', time: '03:30 PM', sharedBy: 'AxMax', difficultyNote: 'Easy', mcqNote: 'Mostly L1–16; only 2 date MCQs.', questionIds: ['ur-stereotyping-pakistan', 'ur-daily-newspaper-reading', 'ur-intrapersonal', 'ur-printing-authority', 'ur-circulation-table', 'ur-social-growth'] },
  { id: 'log-6', date: '09 Dec 2026', dateKey: 'Dec 9', time: '11:00 AM', sharedBy: 'Muhammad Taha', difficultyNote: 'Moderate', mcqNote: 'Conceptual and printing-heavy MCQs.', questionIds: ['ur-lengthy-message', 'ur-latimes-1962', 'ur-physical-noise-classroom', 'ur-india-rti'] },
  { id: 'log-7', date: '09 Dec 2026', dateKey: 'Dec 9', time: '03:30 PM', sharedBy: 'Fatima', difficultyNote: 'Easy', mcqNote: 'Mixed conceptual & past-quiz MCQs.', questionIds: ['ur-stereotyping-pakistan', 'ur-entropy', 'ur-handwritten-to-printed', 'ur-radio-breakthrough', 'ur-favourite-book', 'ur-conflict-message'] },
  { id: 'log-8', date: '09 Dec 2026', dateKey: 'Dec 9', time: '11:00 AM', sharedBy: 'Sehrish Kanwal', difficultyNote: 'Challenging MCQs', mcqNote: 'Tougher MCQs; standard print & culture subjective.', questionIds: ['ur-newspaper-vs-magazine', 'ur-language-barriers', 'ur-enculturation-acculturation', 'ur-mass-comm-characteristics'] },
  { id: 'log-9', date: '09 Dec 2026', dateKey: 'Dec 9', time: '08:00 AM', sharedBy: 'Taha', difficultyNote: 'Easy', mcqNote: 'Mostly Lessons 1–11; 1 date MCQ.', questionIds: ['ur-mcq-topics-recap'] },
  { id: 'log-10', date: '08 Dec 2026', dateKey: 'Dec 8', time: '05:00 PM', sharedBy: 'Sania', difficultyNote: 'Easy', mcqNote: 'Japan ranking, Diamond Sutra, Non-verbal MCQs.', questionIds: ['ur-telex', 'ur-enculturation-acculturation', 'ur-models-limitations', 'ur-methods-before-print', 'ur-women-beauty-media', 'ur-madras-or-muslim-press'] },
  { id: 'log-11', date: '08 Dec 2026', dateKey: 'Dec 8', time: '05:00 PM', sharedBy: 'Sameer', difficultyNote: 'Moderate', mcqNote: '5–8 tricky MCQs across L1–18; no dates.', questionIds: ['ur-cultural-complexity', 'ur-daily-newspaper-reading', 'ur-shannon-noise-why', 'ur-stereotyping-pakistan', 'ur-handwritten-to-printed'] },
  { id: 'log-12', date: '07 Dec 2026', dateKey: 'Dec 7', time: 'Session', sharedBy: 'Aina', difficultyNote: 'Fair', mcqNote: 'Easy MCQs.', questionIds: ['ur-voice-accentuation', 'ur-interpersonal', 'ur-lithography', 'ur-ifj-five-codes', 'ur-physical-noise-classroom'] },
  { id: 'log-13', date: '07 Dec 2026', dateKey: 'Dec 7', time: '09:30 AM', sharedBy: 'Rohma (merged duplicate)', difficultyNote: 'Easy–Moderate', mcqNote: 'Rephrased handout MCQs; model drawbacks & 1–2 dates.', questionIds: ['ur-desktop-publishing', 'ur-enculturation-acculturation', 'ur-models-limitations'] },
  { id: 'log-14', date: '07 Dec 2026', dateKey: 'Dec 7', time: '11:00 AM', sharedBy: 'Shazma', difficultyNote: 'Fair', mcqNote: '50–50 conceptual MCQs.', questionIds: ['ur-physical-noise-classroom', 'ur-entropy', 'ur-enculturation-acculturation', 'ur-written-confusion', 'ur-telephone-dev', 'ur-article-19'] },
  { id: 'log-15', date: '07 Dec 2026', dateKey: 'Dec 7', time: '02:00 PM', sharedBy: 'Anonymous (🌙)', difficultyNote: 'Fair', mcqNote: 'Block printing, culture, Shannon model, 3 verbal/non-verbal, 2 conflict MCQs.', questionIds: ['ur-voice-accentuation', 'ur-article-19', 'ur-origin-why-comm', 'ur-mcq-topics-recap'] },
  { id: 'log-16', date: '07 Dec 2026', dateKey: 'Dec 7', time: '05:00 PM', sharedBy: 'Kanwal', difficultyNote: 'Easy', mcqNote: 'Handout & quiz-bank MCQs.', questionIds: ['ur-favourite-book', 'ur-newspaper-income', 'ur-interpersonal'] }
];
