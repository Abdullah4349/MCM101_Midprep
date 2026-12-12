import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    lessonId: 1,
    handoutPage: 'p. 3',
    category: 'Foundations',
    front: 'What Latin word is "Communication" derived from, and what does it mean?',
    back: 'Derived from "COMMUNIS", meaning "common" or "to create commonness" (sharing meaning/understanding between sender and receiver).',
    memoryHook: 'COMMUNIS = Commonness'
  },
  {
    id: 'fc-2',
    lessonId: 1,
    handoutPage: 'p. 3',
    category: 'Foundations',
    front: 'Before paper was invented, early humans moved from writing on stones to experimenting with what material?',
    back: 'Bark of certain trees (not leaves!).',
    memoryHook: 'Stone -> Tree Bark -> Paper'
  },
  {
    id: 'fc-3',
    lessonId: 1,
    handoutPage: 'p. 4',
    category: 'Foundations',
    front: 'Name the three major fields of Mass Communication.',
    back: '1. General Information (journalism/news)\n2. Public Relations (PR — goodwill & image building)\n3. Publicity / Advertising (commercial persuasion)',
    memoryHook: 'Info + PR + Publicity'
  },
  {
    id: 'fc-4',
    lessonId: 2,
    handoutPage: 'p. 5',
    category: 'Printing History',
    front: 'What is the earliest known printed text in human history and when/where was it printed?',
    back: 'The Diamond Sutra (a Buddhist scripture), printed in China in 868 AD using wooden block printing.',
    memoryHook: 'Diamond Sutra · China · 868 AD'
  },
  {
    id: 'fc-5',
    lessonId: 2,
    handoutPage: 'p. 5',
    category: 'Printing History',
    front: 'Who invented movable clay type (1041 AD), and who pioneered movable metal type with oil-based ink (1440s)?',
    back: 'Bi Sheng (China, 1041 AD) invented baked clay type; Johann Gutenberg (Germany, 1440s) perfected movable metal type and was the FIRST to use oil-based ink alongside rag paper.',
    memoryHook: 'Bi Sheng = Clay (1041); Gutenberg = Metal + Oil Ink (1440s)'
  },
  {
    id: 'fc-6',
    lessonId: 2,
    handoutPage: 'p. 6',
    category: 'Printing History',
    front: 'Where and when did the first printing press appear in Muslim territory?',
    back: 'In Andalusia (Muslim Spain) in the 1480s, run by Jewish merchants printing Hebrew script before moving to Istanbul in the 1490s.'
  },
  {
    id: 'fc-7',
    lessonId: 3,
    handoutPage: 'p. 7',
    category: 'Newspaper Tech',
    front: 'What was the first English daily newspaper and when did it launch?',
    back: 'The Daily Courant, launched on March 11, 1702 in London by Samuel Buckley (following The Corrant in 1621).'
  },
  {
    id: 'fc-8',
    lessonId: 3,
    handoutPage: 'p. 7',
    category: 'Newspaper Tech',
    front: 'What did the Los Angeles Times achieve in 1962 with Linotype machines?',
    back: 'Used perforated tape and a built-in dictionary to automate hyphenation and line justification in columns — saving 40% of manual operator time (Handout p. 7).',
    memoryHook: 'L.A. Times 1962 -> Perforated tape + 40% time saved'
  },
  {
    id: 'fc-9',
    lessonId: 3,
    handoutPage: 'p. 8',
    category: 'Media Business',
    front: 'Where do newspapers earn almost all of their revenue?',
    back: 'From Advertising (higher circulation enables higher ad rates, or niche papers target higher-income demographics).'
  },
  {
    id: 'fc-10',
    lessonId: 3,
    handoutPage: 'pp. 8–9',
    category: 'Radio & TV',
    front: 'Key Broadcast Milestones: First commercial US radio toll broadcast, BBC founding, and Pakistan’s first TV station?',
    back: '• 1922: WEAF New York ($50 10-min toll broadcast)\n• 1923: BBC formed (tax on radio receivers)\n• Nov 1964: First Pakistan TV station opened in Lahore.'
  },
  {
    id: 'fc-11',
    lessonId: 4,
    handoutPage: 'pp. 10–11',
    category: 'Models & Elements',
    front: 'Where in the 7 elements of communication does "noise" mainly occur, and how is Feedback defined?',
    back: 'Noise occurs mainly in the Interpreter (hardly any message is decoded 100%). Feedback is behavior tested against its result so the result influences future behavior.'
  },
  {
    id: 'fc-12',
    lessonId: 4,
    handoutPage: 'pp. 12–13',
    category: 'Models & Elements',
    front: 'Distinguish Physical Noise, Channel Overload, and Semantic Noise.',
    back: '• Physical/Mechanical: External signal distortion (motorbike roar, TV "snow", mist, smudges).\n• Channel Overload: Too many simultaneous signals exceeding channel capacity (noisy party).\n• Semantic Noise: Mismatch of language, experience, education, or prejudices.'
  },
  {
    id: 'fc-13',
    lessonId: 4,
    handoutPage: 'p. 14',
    category: 'Models & Elements',
    front: 'State Harold Lasswell’s (1948) 5-question formula and its corresponding research areas.',
    back: 'Who? (Control) · Says What? (Content) · In What Channel? (Medium) · To Whom? (Audience) · With What Effect? (Effects). George Gerbner added perception & context in 1956.'
  },
  {
    id: 'fc-14',
    lessonId: 5,
    handoutPage: 'p. 16',
    category: 'Models & Elements',
    front: 'List the 3 Limitations of Communication Models (Lesson 5).',
    back: '1. Over-simplification (Kaplan 1964)\n2. Confusion of the model with reality ("the map is not the territory", Mortensen)\n3. Premature closure (freezing incomplete inquiry)'
  },
  {
    id: 'fc-15',
    lessonId: 5,
    handoutPage: 'pp. 16–18',
    category: 'Models & Elements',
    front: 'What are the 3 strong points and 1 drawback of the Schramm–Osgood (1954) Model?',
    back: 'Strong points: (1) Field of Experience, (2) Two-way Feedback (direct, moderately direct, indirect), (3) Context ("Fire!" on rifle range vs theater).\nDrawback: Bilateral (two-party) only.'
  },
  {
    id: 'fc-16',
    lessonId: 5,
    handoutPage: 'p. 18',
    category: 'Models & Elements',
    front: 'What is Entropy? How much uncertainty does a two-headed coin have?',
    back: 'Entropy is the degree of uncertainty in a communication situation. A two-headed coin has ZERO uncertainty (entropy = 0) because the outcome is 100% predictable.'
  },
  {
    id: 'fc-17',
    lessonId: 5,
    handoutPage: 'p. 19',
    category: 'Models & Elements',
    front: 'On a 64-square checkerboard, how many yes/no questions are needed using binary halving vs. one-by-one guessing?',
    back: '6 yes/no halving questions (compared to up to 63 single-square guesses), demonstrating how coding efficiency maximizes Channel Capacity.'
  },
  {
    id: 'fc-18',
    lessonId: 5,
    handoutPage: 'pp. 19–20',
    category: 'Models & Elements',
    front: 'In Berlo’s SMCR Model (1960), what are the 5 Verbal Communication Skills?',
    back: '2 Encoding: Speaking, Writing\n2 Decoding: Listening, Reading\n5th (crucial to BOTH encoding & decoding): Thought or Reasoning.'
  },
  {
    id: 'fc-19',
    lessonId: 6,
    handoutPage: 'pp. 21–22',
    category: 'Types & Forms',
    front: 'What percentage of human communication is non-verbal via the 5 senses?',
    back: 'Around 90% of communication relies on non-verbal cues across the 5 senses (only ~10% is purely verbal).'
  },
  {
    id: 'fc-20',
    lessonId: 6,
    handoutPage: 'pp. 21–22',
    category: 'Types & Forms',
    front: 'Compare Organizational Communication vs. Group Communication vs. Mass Communication.',
    back: '• Group: Equal-status peers (hockey team, classmates).\n• Organizational: Vertical chain of command (director -> manager -> officer).\n• Mass: 1 source -> huge heterogeneous, anonymous audience; requires technology.'
  },
  {
    id: 'fc-21',
    lessonId: 7,
    handoutPage: 'pp. 23–24',
    category: 'Message & Barriers',
    front: 'Name the 4 Verbal Message Problems in Lesson 7.',
    back: '1. Linguistic Barrier (different languages/idioms)\n2. Standard Meaning’s Problem ("hot" vs "40°C")\n3. Written Message Confusion (cannot express unexperienced feelings like Swat valley; historical drift)\n4. Static Evaluation (meanings change across time & space)'
  },
  {
    id: 'fc-22',
    lessonId: 7,
    handoutPage: 'p. 24',
    category: 'Message & Barriers',
    front: 'What is Voice Accentuation and where is it used?',
    back: 'Changing pitch, volume, and vocal stress to convey emotion and authority — used in mass rallies, TV/radio delivery, and adapting tone between a baby and a teacher.'
  },
  {
    id: 'fc-23',
    lessonId: 8,
    handoutPage: 'pp. 25–26',
    category: 'Message & Barriers',
    front: 'What are the 3 Solutions to Message Conflicts (and what is NOT a solution)?',
    back: 'Solutions: (1) Use of Standard Language (diplomatic/polite wording), (2) Brevity of Message (brief, calculated replies in crisis), (3) Ethics (multicultural sensitivity).\nNOT a solution: Use of Local Language.'
  },
  {
    id: 'fc-24',
    lessonId: 8,
    handoutPage: 'p. 25',
    category: 'Message & Barriers',
    front: 'Define Propaganda vs. Advertising in Lesson 8.',
    back: 'Propaganda is a negative message that deliberately distorts facts to damage an opponent; Advertising uses persuasive messaging for commercial product gain.'
  },
  {
    id: 'fc-25',
    lessonId: 9,
    handoutPage: 'pp. 27–28',
    category: 'Effects',
    front: 'What does Lesson 9 mean by "Relaxation" and "Meta-communication" as communication effects?',
    back: 'Relaxation relieves daily stress via jokes, humorous TV plays, cheering a team, or casual gossip — including "meta-communication" (talking to pets, plants, or non-living things).'
  },
  {
    id: 'fc-26',
    lessonId: 10,
    handoutPage: 'pp. 29–30',
    category: 'Culture',
    front: 'Distinguish Enculturation, Acculturation, and Cultural Shock.',
    back: '• Enculturation: Passing native culture from generation to generation.\n• Acculturation: Learning and adopting norms of a different host culture.\n• Cultural Shock: Anxiety/breakdown when encountering a radically different culture.'
  },
  {
    id: 'fc-27',
    lessonId: 10,
    handoutPage: 'p. 30',
    category: 'Culture',
    front: 'Give an example of cultural eye-contact conflict from Lesson 10.',
    back: 'In Indonesia, direct eye contact with elders is disrespectful; in America, avoiding eye contact signals dishonesty or disinterest.'
  },
  {
    id: 'fc-28',
    lessonId: 11,
    handoutPage: 'pp. 31–32',
    category: 'Language Flaws',
    front: 'Define the 4 Innate Flaws of Language (Lesson 11).',
    back: '1. Polarization: Forcing "either-or" extremes (good/bad cake).\n2. Labeling: Attaching fixed traits to groups ("Scots are stingy").\n3. Static Meanings: Freezing old impressions ("still nuts from college").\n4. Indiscrimination: Common nouns assuming uniform behavior ("police", "students").'
  },
  {
    id: 'fc-29',
    lessonId: 12,
    handoutPage: 'pp. 33–35',
    category: 'Stereotyping',
    front: 'List the 8 Stereotype Categories in Lesson 12 (plus the Barbie study stat).',
    back: 'Categories: Age, Race, Ethnicity, Gender, Nationality, Religious belief, Profession, Social class (plus physical size/disability; NOT Morality).\nCase study: US $100B diet industry; 35% of girls ages 6–12 have dieted (2003 Teen mag).'
  },
  {
    id: 'fc-30',
    lessonId: 13,
    handoutPage: 'pp. 36–37',
    category: 'Book History',
    front: 'Why did medieval monastic manuscripts (7th–13th c.) have limited social impact on Europe?',
    back: '1. Inaccessibility: Locked inside monasteries and far too expensive to own.\n2. No uniform cataloging system existed across collections.'
  },
  {
    id: 'fc-31',
    lessonId: 13,
    handoutPage: 'p. 37',
    category: 'Book History',
    front: 'Contrast the Book of Kells and the Book of Durrow.',
    back: 'Both are 7th–9th century insular illuminated manuscripts: Book of Durrow (~680 AD) is the oldest surviving carpet-page gospel book; Book of Kells is the most lavishly decorated (eight-circle cross).'
  },
  {
    id: 'fc-32',
    lessonId: 14,
    handoutPage: 'pp. 41–42',
    category: 'South Asia Press',
    front: 'Key Urdu & Subcontinent Press Firsts (Lesson 14):',
    back: '• First English paper: Bengal Gazette (1780, James Augustus Hickey)\n• First Urdu weekly: Jam-e-Jahan Numa (1822)\n• First Urdu daily: Urdu Guide (1858, Kolkata)\n• First to use news agencies (30k circ): Zameendar (1903, Lahore)'
  },
  {
    id: 'fc-33',
    lessonId: 15,
    handoutPage: 'pp. 43–44',
    category: 'Telecom',
    front: 'What was the main purpose of the electric telegraph during the US Civil War (1861–1865)?',
    back: 'To control troop deployment and military intelligence (Handout p. 44 — NOT "to inform the media" as wrongly marked in one student file!).'
  },
  {
    id: 'fc-34',
    lessonId: 15,
    handoutPage: 'pp. 44–45',
    category: 'Telecom',
    front: 'Who patented the Telephone (1876) as a modified telegraph, and what is Telex speed & multiplexing?',
    back: 'Alexander Graham Bell (March 7, 1876). Telex transmitted at 45.5 bits/sec and allowed up to 25 telex channels to share one long-distance phone line.'
  },
  {
    id: 'fc-35',
    lessonId: 16,
    handoutPage: 'pp. 46–49',
    category: 'Print Media',
    front: 'Newspaper vs. Magazine frequency, and why did John Walter assemble the 1814 Steam Press secretly?',
    back: 'Magazines are published weekly, biweekly, monthly, bimonthly, or quarterly (NEVER daily). John Walter assembled Koenig’s steam press secretly fearing pressmen would riot over job losses.'
  },
  {
    id: 'fc-36',
    lessonId: 16,
    handoutPage: 'pp. 49–50',
    category: 'Books & Paper',
    front: 'What raw material replaced rags for paper production after the Industrial Revolution?',
    back: 'Wood pulp (replacing linen/cotton rags brought via China -> Muslims -> 11th c. Europe).'
  },
  {
    id: 'fc-37',
    lessonId: 17,
    handoutPage: 'pp. 51–55',
    category: 'Press Laws & Ethics',
    front: 'Compare Response Deadlines: Pakistan FOIA (2002) vs. India RTI Act (2005).',
    back: '• Pakistan FOIA Ordinance (Oct 2002): 21 days (federal bodies only).\n• India RTI Act (effective Oct 12, 2005): 30 days (or 48 hours if life & liberty are at stake).'
  },
  {
    id: 'fc-38',
    lessonId: 17,
    handoutPage: 'pp. 53–55',
    category: 'Press Laws & Ethics',
    front: 'What are the 4 Grave Professional Offences in the IFJ Declaration of Principles (1954/1986)?',
    back: '1. Plagiarism\n2. Malicious misrepresentation\n3. Calumny, slander, libel, unfounded accusations\n4. Acceptance of a bribe in any form for publication or suppression.'
  },
  {
    id: 'fc-39',
    lessonId: 18,
    handoutPage: 'pp. 56–59',
    category: 'Printing Industrialization',
    front: 'Define Incunabula, Lithography, Offset Printing, and Desktop Publishing.',
    back: '• Incunabula: Books printed before 1500 AD.\n• Lithography (Senefelder, 1798): Flat plate printing where oil & water do not mix.\n• Offset (Rubel, 1903): Ink transfers from plate -> rubber blanket -> paper.\n• DTP (1980s): PCs + PageMaker/QuarkXPress + laser printer replacing hot-metal typesetters.'
  }
];
