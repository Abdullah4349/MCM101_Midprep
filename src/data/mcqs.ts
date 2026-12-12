import { MCQQuestion } from '../types';

export const MCQS: MCQQuestion[] = [
  // LESSON 1
  {
    id: 'mcq-l1-communis',
    lessonId: 1,
    handoutPage: 'p. 3',
    topic: 'Origin of Communication',
    question: 'The English word "communication" is derived from the Latin word "COMMUNIS", which literally means:',
    options: ['To persuade', 'To create commonness / common', 'To broadcast widely', 'To speak fluently'],
    correctIndex: 1,
    explanation: 'Handout Lesson 1 (p. 3) states that communication comes from the Latin word COMMUNIS, meaning "common" or "to create commonness."',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 8 & Dec 11) + Rana Abubakar Khan',
    alternativePhrasings: ['What is the root meaning of the Latin term COMMUNIS in mass communication?']
  },
  {
    id: 'mcq-l1-bark',
    lessonId: 1,
    handoutPage: 'p. 3',
    topic: 'Early Writing Materials',
    question: 'Before paper was invented, early humans moved from writing on stones to experimenting with:',
    options: ['Leaves of tropical plants', 'Bark of certain trees', 'Animal horns only', 'Silk scrolls exclusively'],
    correctIndex: 1,
    explanation: 'Official Handout (Lesson 1, p. 3) states paper evolved after humans moved from writing on stones to using the bark of certain trees.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy student file erroneously bolded "Leaves"; Official Handout p. 3 confirms "bark of certain trees".'
  },
  {
    id: 'mcq-l1-fields',
    lessonId: 1,
    handoutPage: 'p. 4',
    topic: 'Major Fields of Mass Communication',
    question: 'Which of the following correctly lists the three major fields of Mass Communication identified in Lesson 1?',
    options: [
      'Cinema, Theatre, and Print',
      'General Information, Public Relations, and Publicity',
      'Journalism, Politics, and Propaganda',
      'Interpersonal, Group, and Intrapersonal'
    ],
    correctIndex: 1,
    explanation: 'Lesson 1 (p. 4) identifies three major fields: General Information, Public Relations, and Publicity (advertising).',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 7–8)'
  },

  // LESSON 2
  {
    id: 'mcq-l2-diamond-sutra',
    lessonId: 2,
    handoutPage: 'p. 5',
    topic: 'Early Block Printing',
    question: 'Which Buddhist scripture, printed in China in 868 AD using wooden blocks, is the earliest known printed text?',
    options: ['Book of Kells', 'Diamond Sutra', 'Gutenberg Bible', 'Book of Durrow'],
    correctIndex: 1,
    explanation: 'The Diamond Sutra (868 AD, China) is the world’s earliest known dated printed text produced via wooden block printing (Handout pp. 5, 38, 56).',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 7–12) + Past Papers'
  },
  {
    id: 'mcq-l2-bisheng',
    lessonId: 2,
    handoutPage: 'p. 5',
    topic: 'Movable Clay Type',
    question: 'Who invented movable clay type in China around 1041 AD?',
    options: ['Johann Gutenberg', 'Bi Sheng', 'Laurens Janszoon Coster', 'Alois Senefelder'],
    correctIndex: 1,
    explanation: 'Bi Sheng invented movable characters made of baked clay in China around 1041 AD (Handout pp. 5, 38, 56).',
    priority: 'High',
    origin: 'past_paper_repeated',
    sourceNote: 'Fall 2026 Printing History + Handout L2 p. 5'
  },
  {
    id: 'mcq-l2-gutenberg-ink',
    lessonId: 2,
    handoutPage: 'p. 5',
    topic: 'Gutenberg Innovations',
    question: 'Alongside movable metal type and rag paper, what ink breakthrough did Johann Gutenberg pioneer in the 1440s?',
    options: ['Vegetable soy ink', 'Oil-based ink', 'Laser toner powder', 'Water-based dye'],
    correctIndex: 1,
    explanation: 'Lesson 2 (p. 5) notes Gutenberg made the first use of oil-based ink, which adhered cleanly to metal type unlike water-based ink.',
    priority: 'Very High',
    origin: 'predicted_handout',
    sourceNote: 'High-Yield Handout Concept (L2 p. 5)',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l2-andalusia',
    lessonId: 2,
    handoutPage: 'p. 6',
    topic: 'Printing in Muslim Territory',
    question: 'Where and when did the first printing press operate inside Muslim territory?',
    options: [
      'Baghdad in 794 AD',
      'Andalusia (Muslim Spain) in the 1480s',
      'Cairo in the 1620s',
      'Delhi in 1780 AD'
    ],
    correctIndex: 1,
    explanation: 'Handout Lesson 2 (p. 6) and Lesson 18 (p. 56) state the first press in Muslim territory appeared in Andalusia (Spain) in the 1480s, run by Jewish merchants printing Hebrew script.',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'Rana Abubakar Khan Past Papers + L2 p. 6',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l2-baghdad-mill',
    lessonId: 2,
    handoutPage: 'p. 5',
    topic: 'Spread of Paper',
    question: 'Muslims learned papermaking from China and built a famous paper mill in Baghdad in:',
    options: ['680 AD', '794 AD', '868 AD', '1041 AD'],
    correctIndex: 1,
    explanation: 'Baghdad’s Muslim paper mill was established in 794 AD, passing rag papermaking into Europe (Handout pp. 5, 39).',
    priority: 'Medium',
    origin: 'predicted_handout',
    sourceNote: 'Handout L2 p. 5 & L13 p. 39'
  },

  // LESSON 3
  {
    id: 'mcq-l3-daily-courant',
    lessonId: 3,
    handoutPage: 'p. 7',
    topic: 'First English Daily',
    question: 'Which newspaper became the first English daily on March 11, 1702?',
    options: ['The Corrant', 'The Daily Courant', 'The Times', 'Public Occurrences'],
    correctIndex: 1,
    explanation: 'Samuel Buckley launched The Daily Courant in London on March 11, 1702—the first English daily newspaper (Handout p. 7).',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + Handout L3 p. 7'
  },
  {
    id: 'mcq-l3-linotype',
    lessonId: 3,
    handoutPage: 'p. 7',
    topic: 'Linotype Invention',
    question: 'Who invented the Linotype hot-metal typesetting machine in 1884?',
    options: ['Friedrich Koenig', 'Otto Mergenthaler', 'Ira Washington Rubel', 'Richard M. Hoe'],
    correctIndex: 1,
    explanation: 'Otto Mergenthaler invented the Linotype machine in 1884, casting an entire line of hot lead type at once (Handout p. 7).',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'Past Paper Archive + Handout L3 p. 7'
  },
  {
    id: 'mcq-l3-latimes',
    lessonId: 3,
    handoutPage: 'p. 7',
    topic: 'L.A. Times 1962 Development',
    question: 'In 1962, the Los Angeles Times used perforated tape and a computer dictionary with Linotype machines to automate hyphenation and justification, saving what percentage of operator time?',
    options: ['15%', '25%', '40%', '75%'],
    correctIndex: 2,
    explanation: 'Handout Lesson 3 (p. 7) explicitly states the L.A. Times 1962 innovation saved 40% of a manual operator’s time.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 8, 9, 11)',
    discrepancyNote: 'One Fall 2026 student review mistakenly wrote "1964"; the Official Handout (L3 p. 7) confirms 1962.'
  },
  {
    id: 'mcq-l3-newspaper-income',
    lessonId: 3,
    handoutPage: 'p. 8',
    topic: 'Newspaper Business Model',
    question: 'According to Lesson 3, newspapers derive almost all of their financial revenue from:',
    options: ['Street cover-price sales', 'Government subsidies', 'Advertising', 'Book publishing side-lines'],
    correctIndex: 2,
    explanation: 'Handout Lesson 3 (p. 8) explains that almost all newspaper income comes from advertising—either via high circulation or affluent reader demographics.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 11–12) + Handout L3 p. 8'
  },
  {
    id: 'mcq-l3-weaf',
    lessonId: 3,
    handoutPage: 'p. 8',
    topic: 'First Radio Commercial',
    question: 'In 1922, radio station WEAF in New York aired the first commercial "toll broadcast" promoting Queens apartments for how much?',
    options: ['$5 for 1 minute', '$50 for 10 minutes', '$500 for 30 minutes', '$1,000 for 1 hour'],
    correctIndex: 1,
    explanation: 'WEAF aired a 10-minute commercial for Queens cooperative apartments in 1922 at a fee of $50 (Handout p. 8).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L3 p. 8'
  },
  {
    id: 'mcq-l3-ptv-lahore',
    lessonId: 3,
    handoutPage: 'p. 9',
    topic: 'Pakistan Television History',
    question: 'When and where was Pakistan’s first television station opened?',
    options: ['Karachi, August 1960', 'Lahore, November 1964', 'Islamabad, March 1967', 'Rawalpindi, December 1971'],
    correctIndex: 1,
    explanation: 'Pakistan’s first television station began broadcasting from Lahore in November 1964 (Handout p. 9).',
    priority: 'High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + Handout L3 p. 9'
  },

  // LESSON 4
  {
    id: 'mcq-l4-receiver',
    lessonId: 4,
    handoutPage: 'p. 10',
    topic: 'Elements of Communication',
    question: 'In the communication process, the "Receiver" is best defined as the:',
    options: [
      'Physical wire carrying signals',
      'Person or entity that encodes the message',
      'Person or destination that decodes the message',
      'Environmental distortion in the channel'
    ],
    correctIndex: 2,
    explanation: 'Lesson 4 (p. 10) defines the Receiver as the destination/decoder who receives and decodes the incoming message.',
    priority: 'Very High',
    origin: 'past_paper_exact',
    sourceNote: 'vubuddy Q26 + Handout L4 p. 10'
  },
  {
    id: 'mcq-l4-interpreter',
    lessonId: 4,
    handoutPage: 'p. 11',
    topic: 'Where Noise Occurs',
    question: 'In Lesson 4’s seven elements of communication, at which stage does noise primarily occur so that "hardly any message is decoded 100%"?',
    options: ['Sender', 'Channel', 'Interpreter', 'Context'],
    correctIndex: 2,
    explanation: 'Handout p. 11 explains that noise occurs in the Interpreter stage, meaning hardly any message is decoded 100% identically.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L4 p. 11 Conceptual Check',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l4-feedback-def',
    lessonId: 4,
    handoutPage: 'p. 11',
    topic: 'Feedback Definition',
    question: 'How does Lesson 4 define "Feedback" in human and mechanical systems?',
    options: [
      'A one-way signal broadcast without response',
      'Behavior tested against its result such that the result influences future behavior',
      'Physical interference blocking a telephone cable',
      'The medium through which speech travels'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 11 defines feedback as behavior tested against its result so that the result influences future behavior.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review + Handout L4 p. 11'
  },
  {
    id: 'mcq-l4-shannon-drawbacks',
    lessonId: 4,
    handoutPage: 'p. 13',
    topic: 'Shannon–Weaver Limitations',
    question: 'Which of the following is NOT a drawback of the Shannon–Weaver (1947/49) communication model?',
    options: [
      'Linearity (one-way flow without feedback)',
      'Technological bias ("information model")',
      'Little concern for human interpretation',
      'Failure to identify any source of physical noise'
    ],
    correctIndex: 3,
    explanation: 'Shannon–Weaver explicitly included a Noise Source! Its actual drawbacks (p. 13) are linearity, technological bias, and neglecting interpretation.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Models & Limitations)',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l4-physical-noise',
    lessonId: 4,
    handoutPage: 'p. 13',
    topic: 'Physical vs Semantic Noise',
    question: 'Which set contains ONLY examples of Physical (Mechanical) Noise cited in Lesson 4?',
    options: [
      'Prejudices, different vocabulary, and lack of shared education',
      'Windscreen mist, ink smudges on paper, loud motorbike, and TV "snow"',
      'Cultural shock, polarization, and stereotyping',
      'Channel overload and semantic bias'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 13 gives motorbike roar, little brother blocking TV, windscreen mist, smudges on paper, and TV "snow" as physical/mechanical noise examples.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Physical Noise) + L4 p. 13'
  },
  {
    id: 'mcq-l4-lasswell-gerbner',
    lessonId: 4,
    handoutPage: 'pp. 14–15',
    topic: 'Lasswell & Gerbner',
    question: 'Who expanded Harold Lasswell’s 1948 formula in 1956 by adding human perception, reaction to a situation, and context?',
    options: ['Wilbur Schramm', 'David Berlo', 'George Gerbner', 'Claude Shannon'],
    correctIndex: 2,
    explanation: 'George Gerbner (1956) built upon Lasswell’s 1948 five-question model to add perception and situational context (Handout p. 15).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L4 p. 15'
  },

  // LESSON 5
  {
    id: 'mcq-l5-limitations',
    lessonId: 5,
    handoutPage: 'p. 16',
    topic: 'Limitations of Models',
    question: 'Mortensen’s warning that "the map is not the territory" illustrates which limitation of communication models?',
    options: [
      'Premature closure',
      'Confusion of the model with reality',
      'Channel overload',
      'Semantic noise'
    ],
    correctIndex: 1,
    explanation: 'Lesson 5 (p. 16) explains "the map is not the territory" (Spain is not pink, Minnesota is not "up") under Confusion of Model with Reality.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Limitations of Models)',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l5-schramm-drawback',
    lessonId: 5,
    handoutPage: 'p. 18',
    topic: 'Schramm–Osgood Drawback',
    question: 'While the Schramm–Osgood model (1954) excels at feedback, context, and field of experience, what is its main limitation?',
    options: [
      'It ignores physical noise completely',
      'It models bilateral (two-party) communication only',
      'It relies solely on written channels',
      'It removes the interpreter role'
    ],
    correctIndex: 1,
    explanation: 'Lesson 5 (p. 18) notes that Schramm–Osgood is restricted to bilateral (two-person) communication and cannot map complex multi-source mass communication.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review + Handout L5 p. 18'
  },
  {
    id: 'mcq-l5-feedback-moderately',
    lessonId: 5,
    handoutPage: 'p. 17',
    topic: 'Levels of Feedback',
    question: 'An audience member squirming, wrinkling their nose, or scratching their head during a speech is an example of:',
    options: ['Very direct feedback', 'Moderately direct feedback', 'Indirect feedback', 'Channel overload'],
    correctIndex: 1,
    explanation: 'Handout p. 17 categorizes subtle facial/postural reactions (squirming, scratching head, wrinkling nose) as moderately direct feedback, whereas sales/votes are indirect.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L5 p. 17',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l5-entropy',
    lessonId: 5,
    handoutPage: 'p. 18',
    topic: 'Entropy & Uncertainty',
    question: 'In communication information theory, what is the uncertainty (entropy) of tossing a two-headed coin?',
    options: ['Maximum (100%)', '50% uncertainty', 'Zero uncertainty', 'Unmeasurable'],
    correctIndex: 2,
    explanation: 'Handout p. 18 uses a two-headed coin to prove that when an outcome is guaranteed, there is ZERO uncertainty (entropy = 0) and minimal informative value.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Entropy) + Handout L5 p. 18',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l5-checkerboard',
    lessonId: 5,
    handoutPage: 'p. 19',
    topic: 'Channel Capacity',
    question: 'In Lesson 5’s 64-square checkerboard example, how many yes/no binary halving questions are required to pinpoint any chosen square (instead of up to 63 single guesses)?',
    options: ['4 questions', '6 questions', '8 questions', '32 questions'],
    correctIndex: 1,
    explanation: 'Splitting the 64-square board in half repeatedly takes exactly 6 yes/no questions (Handout p. 19), illustrating coding efficiency in Channel Capacity.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L5 p. 19'
  },
  {
    id: 'mcq-l5-berlo-fifth-skill',
    lessonId: 5,
    handoutPage: 'p. 20',
    topic: 'Berlo SMCR Verbal Skills',
    question: 'In David Berlo’s SMCR model (1960), which 5th verbal communication skill is crucial to BOTH encoding and decoding?',
    options: ['Pronunciation', 'Thought or Reasoning', 'Memorization', 'Speed reading'],
    correctIndex: 1,
    explanation: 'Handout p. 20 identifies 2 encoding skills (speaking, writing), 2 decoding skills (listening, reading), and a 5th skill vital to both: Thought or Reasoning.',
    priority: 'Very High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L5 p. 20'
  },

  // LESSON 6
  {
    id: 'mcq-l6-nonverbal-pct',
    lessonId: 6,
    handoutPage: 'p. 22',
    topic: 'Non-Verbal Share',
    question: 'Approximately what proportion of human communication takes place non-verbally through the five senses?',
    options: ['25%', '50%', '70%', '90%'],
    correctIndex: 3,
    explanation: 'Lesson 6 (p. 22) notes that around 90% of communication is non-verbal via the five senses.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + Handout L6 p. 22'
  },
  {
    id: 'mcq-l6-organizational',
    lessonId: 6,
    handoutPage: 'p. 21',
    topic: 'Organizational vs Group',
    question: 'A factory director issuing instructions through managers down to field officers is an example of:',
    options: ['Group communication', 'Organizational communication', 'Intrapersonal communication', 'Informal gossip'],
    correctIndex: 1,
    explanation: 'Organizational communication operates through a vertical chain of command, unlike Group communication where members hold equal status (Handout p. 21).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L6 p. 21'
  },

  // LESSON 7
  {
    id: 'mcq-l7-linguistic-barrier',
    lessonId: 7,
    handoutPage: 'p. 23',
    topic: 'Linguistic Barrier',
    question: 'A student sits in a classroom where the lecture is delivered in English, which the student does not understand well. This illustrates:',
    options: [
      'Standard Meaning’s Problem',
      'Linguistic Barrier',
      'Written Message Confusion',
      'Physical Noise'
    ],
    correctIndex: 1,
    explanation: 'Official Handout Lesson 7 (p. 23) explicitly categorizes unequal language knowledge or differing languages/idioms as a Linguistic Barrier.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy mistakenly highlighted "Standard Meaning’s Problem"; Handout L7 p. 23 confirms unequal language proficiency is a Linguistic Barrier.'
  },
  {
    id: 'mcq-l7-standard-meaning',
    lessonId: 7,
    handoutPage: 'p. 23',
    topic: 'Standard Meaning Problem',
    question: 'Saying "today is very hot" instead of stating "it is 40°C" creates confusion due to:',
    options: [
      'Standard Meaning’s Problem',
      'Cultural Shock',
      'Polarization',
      'Channel Overload'
    ],
    correctIndex: 0,
    explanation: 'Qualitative words like "hot" lack an objective scale across regions, causing the Standard Meaning’s Problem (Handout p. 23).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L7 p. 23'
  },
  {
    id: 'mcq-l7-voice-accentuation',
    lessonId: 7,
    handoutPage: 'p. 24',
    topic: 'Voice Accentuation',
    question: 'Adjusting pitch, volume, and vocal stress—such as speaking softly to an infant versus formally to a teacher or powerfully at a rally—is termed:',
    options: ['Voice accentuation', 'Semantic encoding', 'Redundancy', 'Static evaluation'],
    correctIndex: 0,
    explanation: 'Handout p. 24 defines Voice Accentuation as shifting vocal pitch and stress to suit audience, emotion, and setting.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 7) + L7 p. 24'
  },

  // LESSON 8
  {
    id: 'mcq-l8-most-sensitive',
    lessonId: 8,
    handoutPage: 'p. 25',
    topic: 'Sensitivity of Message',
    question: 'Which element is described in Lesson 8 as "the most sensitive area in communication"?',
    options: ['Channel', 'Message', 'Feedback', 'Noise'],
    correctIndex: 1,
    explanation: 'Lesson 8 (p. 25) opens by stating the Message is the single most sensitive area of communication because poorly chosen words cause misgivings and conflict.',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'Rana Abubakar Khan + Handout L8 p. 25'
  },
  {
    id: 'mcq-l8-solutions-except',
    lessonId: 8,
    handoutPage: 'p. 26',
    topic: 'Conflict Solutions',
    question: 'All of the following are recommended solutions to resolve conflicts in communication EXCEPT:',
    options: [
      'Use of Standard Language',
      'Brevity of Message',
      'Ethics (cultural & religious respect)',
      'Use of Local Language'
    ],
    correctIndex: 3,
    explanation: 'Handout Lesson 8 (p. 26) prescribes (1) Standard Language, (2) Brevity of Message, and (3) Ethics. "Use of Local Language" is NOT listed.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Q14 + Handout L8 p. 26'
  },
  {
    id: 'mcq-l8-propaganda',
    lessonId: 8,
    handoutPage: 'p. 25',
    topic: 'Propaganda vs Advertising',
    question: 'A negative message that deliberately distorts facts in order to damage an enemy or opponent is classified as:',
    options: ['Advertising', 'Propaganda', 'Public Relations', 'Meta-communication'],
    correctIndex: 1,
    explanation: 'Handout p. 25 defines Propaganda as deliberately distorting facts to harm an opponent, whereas Advertising serves commercial product sales.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review + Handout L8 p. 25'
  },

  // LESSON 9
  {
    id: 'mcq-l9-relaxation',
    lessonId: 9,
    handoutPage: 'p. 28',
    topic: 'Effects: Relaxation',
    question: 'In Lesson 9, the "Relaxation" effect of communication includes:',
    options: [
      'Watching a humorous play only',
      'Sharing jokes only',
      'Gossiping with friends only',
      'All of the given options (jokes, humorous TV plays, gossip, cheering teams)'
    ],
    correctIndex: 3,
    explanation: 'Official Handout (Lesson 9, p. 28) explicitly lists jokes, humorous TV plays, cheering a favorite team, gossip, and meta-communication under Relaxation.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review + vubuddy (Handout-Corrected)',
    discrepancyNote: 'vubuddy mistakenly bolded only "Watching humorous play"; Handout p. 28 includes ALL of the listed activities.'
  },
  {
    id: 'mcq-l9-metacommunication',
    lessonId: 9,
    handoutPage: 'p. 28',
    topic: 'Meta-Communication',
    question: 'In Lesson 9’s discussion of Relaxation, "meta-communication" specifically refers to communicative involvement with:',
    options: [
      'Formal parliament debates',
      'Non-living things or pets/plants as well',
      'Anonymous satellite broadcasts',
      'Legal contracts'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 28 states: "...some times gossip and meta-communication in which one is involved with non living things as well."',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'vubuddy Past Paper + Handout L9 p. 28'
  },

  // LESSON 10
  {
    id: 'mcq-l10-cultural-shock',
    lessonId: 10,
    handoutPage: 'p. 29',
    topic: 'Cultural Shock',
    question: 'A person entering a radically different culture who experiences anxiety and a complete breakdown of communication is suffering from:',
    options: ['Enculturation', 'Acculturation', 'Cultural Shock', 'Indiscrimination'],
    correctIndex: 2,
    explanation: 'Handout Lesson 10 (p. 29) defines Cultural Shock as anxiety and communication breakdown triggered by radically unfamiliar cultural practices.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy wrongly marked "Enculturation"; Handout p. 29 explicitly defines this as Cultural Shock.'
  },
  {
    id: 'mcq-l10-acculturation-us',
    lessonId: 10,
    handoutPage: 'p. 30',
    topic: 'Acculturation Example',
    question: 'When a Pakistani moves to the United States and needs to adapt effectively, what should they do?',
    options: [
      'Avoid all local interaction',
      'Gather knowledge about American social norms (acculturation)',
      'Insist every American learns Urdu',
      'Rely purely on polarization'
    ],
    correctIndex: 1,
    explanation: 'Lesson 10 (p. 30) explains that moving to a new country requires gathering knowledge about local norms and customs—known as Acculturation.',
    priority: 'Very High',
    origin: 'past_paper_exact',
    sourceNote: 'vubuddy Q4 + Handout L10 p. 30'
  },
  {
    id: 'mcq-l10-eye-contact',
    lessonId: 10,
    handoutPage: 'p. 30',
    topic: 'Intercultural Non-Verbal Norms',
    question: 'According to Lesson 10, in which country is looking elders directly in the eye considered a sign of disrespect (opposite to American expectations)?',
    options: ['United States', 'Indonesia', 'United Kingdom', 'Canada'],
    correctIndex: 1,
    explanation: 'Handout p. 30 contrasts Indonesia (direct eye contact to elders = disrespect) with America (avoiding eye contact = disinterest or dishonesty).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L10 p. 30'
  },

  // LESSON 11
  {
    id: 'mcq-l11-polarization',
    lessonId: 11,
    handoutPage: 'p. 31',
    topic: 'Language Flaw: Polarization',
    question: 'Eating one bitter almond in a slice of delicious cake and declaring the entire cake "bad" demonstrates which language flaw?',
    options: ['Indiscrimination', 'Polarization', 'Labeling', 'Static meaning'],
    correctIndex: 1,
    explanation: 'Handout Lesson 11 (p. 31) gives the bitter-almond cake as the exact textbook illustration of Polarization (forcing either-or extremes).',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy mistakenly bolded "Indiscrimination"; Handout p. 31 defines the bitter-almond cake as Polarization.'
  },
  {
    id: 'mcq-l11-indiscrimination',
    lessonId: 11,
    handoutPage: 'p. 32',
    topic: 'Language Flaw: Indiscrimination',
    question: 'Using common nouns such as "police," "students," or "models" while assuming all individuals in that category behave identically is called:',
    options: ['Polarization', 'Indiscrimination', 'Entropy', 'Enculturation'],
    correctIndex: 1,
    explanation: 'Official Handout Lesson 11 (p. 32) explicitly defines assuming uniform behavior behind common nouns as Indiscrimination.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy mistakenly bolded "Polarization"; Handout p. 32 explicitly defines common-noun generalization as Indiscrimination.'
  },
  {
    id: 'mcq-l11-languages-count',
    lessonId: 11,
    handoutPage: 'p. 31',
    topic: 'World Languages',
    question: 'How many recognized languages exist across the world according to Lesson 11?',
    options: ['Over 500', 'Over 1,200', 'Over 4,000', 'Over 15,000'],
    correctIndex: 2,
    explanation: 'Handout Lesson 11 (p. 31) notes there are more than 4,000 recognized languages spoken worldwide.',
    priority: 'Medium',
    origin: 'past_paper_exact',
    sourceNote: 'Rana Abubakar Khan + L11 p. 31'
  },

  // LESSON 12
  {
    id: 'mcq-l12-stereotype-def',
    lessonId: 12,
    handoutPage: 'p. 33',
    topic: 'Stereotype Definition',
    question: 'A fixed, attitude-based preconceived generalization applied to an entire group is known as a:',
    options: ['Stigma', 'Stereotype', 'Redundancy', 'Feedback loop'],
    correctIndex: 1,
    explanation: 'Handout Lesson 12 (p. 33) defines this exact mental generalization as a Stereotype.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy wrongly bolded "Stigma"; Handout p. 33 defines fixed group impressions as Stereotype.'
  },
  {
    id: 'mcq-l12-not-stereotype-group',
    lessonId: 12,
    handoutPage: 'p. 34',
    topic: 'Stereotype Categories',
    question: 'All of the following are listed as common groups for stereotyping in Lesson 12 EXCEPT:',
    options: ['Ethnicity', 'Profession', 'Morality', 'Social class'],
    correctIndex: 2,
    explanation: 'Lesson 12 (p. 34) lists Age, Race, Ethnicity, Gender, Nationality, Religious belief, Profession, and Social class. "Morality" is NOT included.',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'vubuddy + Handout L12 p. 34'
  },
  {
    id: 'mcq-l12-islam-accountability',
    lessonId: 12,
    handoutPage: 'p. 34',
    topic: 'Islam & Stereotyping',
    question: 'Which religion explicitly rejects caste/tribe stereotypes by teaching that every individual is accountable for their own deeds on the Day of Judgment?',
    options: ['Islam', 'Confucianism', 'Shintoism', 'Stoicism'],
    correctIndex: 0,
    explanation: 'Handout Lesson 12 (p. 34) highlights Islam’s clear principle of individual moral accountability regardless of caste, creed, or tribe.',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'vubuddy Q42 + Handout L12 p. 34'
  },
  {
    id: 'mcq-l12-teen-diet',
    lessonId: 12,
    handoutPage: 'p. 35',
    topic: 'Female Beauty Case Study',
    question: 'According to the 2003 Teen Magazine survey cited in Lesson 12, what percentage of girls aged 6–12 had already dieted?',
    options: ['10%', '35%', '60%', '85%'],
    correctIndex: 1,
    explanation: 'Handout p. 35 notes 35% of girls ages 6–12 had dieted (and 50–70% of normal-weight girls believed they were overweight), supporting a $100B/yr US diet industry.',
    priority: 'Medium',
    origin: 'predicted_handout',
    sourceNote: 'Handout L12 p. 35'
  },

  // LESSON 13
  {
    id: 'mcq-l13-monastic-era',
    lessonId: 13,
    handoutPage: 'p. 36',
    topic: 'Handwritten Religious Era',
    question: 'During which centuries was book production centered inside monasteries as a religious act of worship?',
    options: ['3rd to 5th Century', '7th to 13th Century', '8th to 15th Century', '15th to 17th Century'],
    correctIndex: 1,
    explanation: 'Official Handout Lesson 13 (p. 36) states the 7th to 13th Century was the era of handwritten religious manuscripts.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy wrongly bolded "8th to 15th Century"; Official Handout p. 36 explicitly says 7th to 13th Century.'
  },
  {
    id: 'mcq-l13-kells-durrow',
    lessonId: 13,
    handoutPage: 'p. 37',
    topic: 'Illuminated Manuscripts',
    question: 'Which illuminated Irish manuscript was described by historian Bernard Meehan as "the most lavishly decorated of any manuscript produced between the 7th and 9th centuries"?',
    options: ['Book of Durrow', 'Book of Kells', 'Diamond Sutra', 'Gutenberg Vulgate'],
    correctIndex: 1,
    explanation: 'Handout p. 37 identifies the Book of Kells (featuring the eight-circle cross) as the most lavishly decorated 7th–9th century manuscript, alongside the earlier Book of Durrow (~680 AD).',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Book of Kells/Ancient Books) + L13 p. 37'
  },
  {
    id: 'mcq-l13-monastic-failure',
    lessonId: 13,
    handoutPage: 'p. 37',
    topic: 'Limits of Monastic Books',
    question: 'Why did 7th–9th century monastic books have very little impact on general European society?',
    options: [
      'Paper disintegrated immediately',
      'They were inaccessible inside monasteries, too costly, and lacked uniform cataloging',
      'They were printed only in Chinese',
      'European monarchs burned every monastery'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 37 cites two exact reasons: inaccessibility/high cost inside monasteries, and the absence of any uniform cataloging system.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L13 p. 37'
  },

  // LESSON 14
  {
    id: 'mcq-l14-yellow-journalism',
    lessonId: 14,
    handoutPage: 'p. 40',
    topic: 'Yellow Journalism Era',
    question: 'During which decade did sensationalist "Yellow Journalism" dominate American newspapers before evolving into Jazz Journalism?',
    options: ['1830s', '1860s', '1890s', '1930s'],
    correctIndex: 2,
    explanation: 'Handout Lesson 14 (p. 40) places Yellow Journalism squarely in the 1890s.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Q10 + Handout L14 p. 40'
  },
  {
    id: 'mcq-l14-hickey',
    lessonId: 14,
    handoutPage: 'p. 41',
    topic: 'First Subcontinent Newspaper',
    question: 'Who founded the Bengal Gazette (Calcutta General Advertiser) in 1780, the first regular newspaper in the Indian subcontinent?',
    options: ['William Bolts', 'James Augustus Hickey', 'Maulvi Kabeeruddin', 'Richard Johnson'],
    correctIndex: 1,
    explanation: 'James Augustus Hickey started the Bengal Gazette in 1780 (after William Bolts’ 1776 plan fell through) and was fined/jailed for criticizing Warren Hastings (Handout p. 41).',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + Handout L14 p. 41'
  },
  {
    id: 'mcq-l14-urdu-firsts',
    lessonId: 14,
    handoutPage: 'p. 42',
    topic: 'First Urdu Daily vs Weekly',
    question: 'Which newspaper was the first DAILY Urdu newspaper (1858, Kolkata), following the first Urdu weekly Jam-e-Jahan Numa (1822)?',
    options: ['Kohinoor', 'Urdu Guide', 'Zameendar', 'Al-Hilal'],
    correctIndex: 1,
    explanation: 'Handout p. 42 identifies Jam-e-Jahan Numa (1822) as the first bilingual Persian/Urdu weekly, and Maulvi Kabeeruddin’s Urdu Guide (1858, Kolkata) as the first Urdu daily.',
    priority: 'High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + Handout L14 p. 42',
    isConceptualTricky: true
  },

  // LESSON 15
  {
    id: 'mcq-l15-telegraph-principle',
    lessonId: 15,
    handoutPage: 'p. 43',
    topic: 'Electric Telegraph Discovery',
    question: 'The invention of the electric telegraph became possible through the observation that:',
    options: [
      'Light bounces cleanly off silver mirrors',
      'Electric charges could travel through wires over long distances',
      'Wires naturally generate electricity without batteries',
      'Oil and water repel on flat stone'
    ],
    correctIndex: 1,
    explanation: 'Handout Lesson 15 (p. 43) states the electric telegraph rested on observing that electric charges could travel through wires over distances.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy wrongly marked "produce electric current"; Handout p. 43 confirms electric charges traveling through wires over distances.'
  },
  {
    id: 'mcq-l15-civil-war',
    lessonId: 15,
    handoutPage: 'p. 44',
    topic: 'US Civil War Telegraph',
    question: 'During the American Civil War (1861–1865), how did both sides primarily use the telegraph?',
    options: [
      'To inform newspaper readers about battle casualties',
      'To control troop deployment and military intelligence',
      'To broadcast entertainment music',
      'To transmit photographs across oceans'
    ],
    correctIndex: 1,
    explanation: 'Official Handout Lesson 15 (p. 44) states word-for-word that during the Civil War (1861–65) the telegraph was used "to control troop deployment and intelligence."',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Q4 & Q13 (Handout-Corrected)',
    discrepancyNote: 'vubuddy Q4 & Q13 mistakenly bolded "To inform the media about war happenings"; Handout p. 44 explicitly says "to control troop deployment and intelligence".'
  },
  {
    id: 'mcq-l15-bell-modified',
    lessonId: 15,
    handoutPage: 'p. 44',
    topic: 'Bell’s Telephone Patent',
    question: 'Alexander Graham Bell patented the telephone on March 7, 1876 as a:',
    options: [
      'Wireless radio receiver',
      'Modified version of a telegraph',
      'Steam-driven acoustic horn',
      'Fiber-optic relay switch'
    ],
    correctIndex: 1,
    explanation: 'Handout Lesson 15 (p. 44) explicitly describes Bell’s 1876 patented telephone as a "modified version of a telegraph."',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 (Telephone Developments) + L15 p. 44'
  },
  {
    id: 'mcq-l15-telex-specs',
    lessonId: 15,
    handoutPage: 'p. 45',
    topic: 'Telex Transmission Specs',
    question: 'What was the transmission speed of the Telex network (1935), and how many telex channels could share one long-distance phone line?',
    options: [
      '4.5 bps · up to 5 channels',
      '45.5 bps · up to 25 channels',
      '450 bps · up to 100 channels',
      '56 kbps · up to 2 channels'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 45 specifies Telex operated at 45.5 bits per second, with up to 25 telex channels sharing a single long-distance phone line.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Telex) + L15 p. 45'
  },

  // LESSON 16
  {
    id: 'mcq-l16-steam-press-riot',
    lessonId: 16,
    handoutPage: 'p. 46',
    topic: '1814 Steam Press Secrecy',
    question: 'Why did John Walter of The Times (London) assemble Koenig’s steam-powered printing press in secrecy in 1814?',
    options: [
      'To hide tax fraud from Parliament',
      'Because he feared manual pressmen might riot over losing their jobs',
      'To copy French military maps',
      'Because steam engines were illegal in London'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 46 explains John Walter assembled the steam press secretly out of fear that pressmen would riot against mechanization.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Q15 + Handout L16 p. 46'
  },
  {
    id: 'mcq-l16-magazines-freq',
    lessonId: 16,
    handoutPage: 'p. 48',
    topic: 'Magazine Publication Frequency',
    question: 'Magazines are typically published on ALL of the following schedules EXCEPT:',
    options: ['Weekly', 'Monthly', 'Quarterly', 'Daily'],
    correctIndex: 3,
    explanation: 'Handout Lesson 16 (p. 48) states magazines are published weekly, biweekly, monthly, bimonthly, or quarterly—never daily.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Q16 (Flawed Stem Fixed)',
    discrepancyNote: 'vubuddy Q16 accidentally dropped "EXCEPT" from its stem ("Magazines are typically published:") and bolded "daily"—making the unedited past paper self-contradictory. Restored with EXCEPT per Handout p. 48.'
  },
  {
    id: 'mcq-l16-wood-pulp',
    lessonId: 16,
    handoutPage: 'p. 49',
    topic: 'Industrial Revolution Paper',
    question: 'After the Industrial Revolution, rag-based papermaking was largely replaced by paper made from:',
    options: ['Cotton husks', 'Wood pulp', 'Silk fibers', 'Animal parchment'],
    correctIndex: 1,
    explanation: 'Handout Lesson 16 (p. 49) states wood pulp replaced linen/cotton rags after the Industrial Revolution.',
    priority: 'Very High',
    origin: 'past_paper_repeated',
    sourceNote: 'vubuddy Past Paper (Handout-Corrected)',
    discrepancyNote: 'vubuddy mistakenly bolded "Cotton"; Official Handout p. 49 confirms "wood pulp".'
  },
  {
    id: 'mcq-l16-leaf-page',
    lessonId: 16,
    handoutPage: 'p. 49',
    topic: 'Book Terminology',
    question: 'In traditional book structure, what is the difference between a "leaf" and a "page"?',
    options: [
      'A leaf is one side of a sheet; a page is the whole sheet',
      'A leaf is a single sheet of paper; a page is one printed side of that sheet',
      'They are identical terms for a book cover',
      'A leaf refers exclusively to papyrus scrolls'
    ],
    correctIndex: 1,
    explanation: 'Handout p. 49 defines a leaf as a single bound sheet and a page as each side of a sheet (1 leaf = 2 pages).',
    priority: 'Medium',
    origin: 'predicted_handout',
    sourceNote: 'Handout L16 p. 49'
  },

  // LESSON 17
  {
    id: 'mcq-l17-sweden-1766',
    lessonId: 17,
    handoutPage: 'p. 51',
    topic: 'Oldest Freedom of Information Law',
    question: 'Which country enacted the world’s oldest Freedom of the Press / open public records law in 1766?',
    options: ['United States', 'United Kingdom', 'Sweden', 'France'],
    correctIndex: 2,
    explanation: 'Sweden passed the Freedom of the Press Act in 1766—the oldest open-records law in the world (Handout p. 51).',
    priority: 'High',
    origin: 'past_paper_repeated',
    sourceNote: 'Rana Abubakar Khan + L17 p. 51'
  },
  {
    id: 'mcq-l17-india-rti',
    lessonId: 17,
    handoutPage: 'p. 52',
    topic: 'Indian RTI Act Deadlines',
    question: 'Under India’s Right to Information (RTI) Act (effective Oct 12, 2005), how quickly must a Public Information Officer respond when a request concerns life and liberty?',
    options: ['24 hours', '48 hours', '21 days', '30 days'],
    correctIndex: 1,
    explanation: 'Handout p. 52 specifies 30 days for standard Indian RTI requests, shortened to 48 hours if life & liberty are at stake (Pakistan FOIA = 21 days).',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Indian RTI Act) + L17 p. 52',
    isConceptualTricky: true
  },
  {
    id: 'mcq-l17-pakistan-foia',
    lessonId: 17,
    handoutPage: 'p. 52',
    topic: 'Pakistan FOIA Ordinance 2002',
    question: 'Pakistan’s Freedom of Information Ordinance (October 2002) requires federal public bodies to provide requested records within:',
    options: ['48 hours', '14 days', '21 days', '45 days'],
    correctIndex: 2,
    explanation: 'Handout p. 52 states Pakistan’s 2002 FOIA Ordinance covers federal agencies and grants a 21-day response window.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L17 p. 52'
  },
  {
    id: 'mcq-l17-ifj-grave',
    lessonId: 17,
    handoutPage: 'p. 55',
    topic: 'IFJ Grave Offences',
    question: 'Which set lists the four "grave professional offences" defined in Principle 8 of the IFJ Declaration of Principles on the Conduct of Journalists?',
    options: [
      'Late filing, typos, anonymous quotes, and satire',
      'Plagiarism, malicious misrepresentation, calumny/slander/libel, and bribery',
      'Opinion columns, cartoons, interviews, and reviews',
      'Censorship, copyright, licensing, and syndication'
    ],
    correctIndex: 1,
    explanation: 'Principle 8 of the IFJ Code (1954/1986, Handout p. 55) condemns plagiarism, malicious misrepresentation, calumny/slander/libel/unfounded accusations, and accepting any bribe.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (IFJ 5 Codes of Ethics) + L17 p. 55'
  },

  // LESSON 18
  {
    id: 'mcq-l18-incunabula',
    lessonId: 18,
    handoutPage: 'p. 56',
    topic: 'Incunabula',
    question: 'The term "Incunabula" refers specifically to European books printed:',
    options: [
      'Before Gutenberg in China',
      'Between Gutenberg’s first work and the year 1500 AD',
      'Using laser printers in the 1980s',
      'Inside medieval monasteries by hand'
    ],
    correctIndex: 1,
    explanation: 'Handout Lesson 18 (p. 56) defines incunabula ("cradle" books) as books printed between Gutenberg’s invention and 1500 AD.',
    priority: 'High',
    origin: 'past_paper_exact',
    sourceNote: 'Past Papers + Handout L18 p. 56'
  },
  {
    id: 'mcq-l18-lithography',
    lessonId: 18,
    handoutPage: 'p. 57',
    topic: 'Lithography Principle',
    question: 'Alois Senefelder’s 1798 invention of Lithography works on the chemical principle that:',
    options: [
      'Hot lead melts uniformly at low heat',
      'Oil and water do not mix',
      'Rubber cylinders conduct static charge',
      'Wood pulp absorbs UV laser rays'
    ],
    correctIndex: 1,
    explanation: 'Handout Lesson 18 (p. 57) explains lithography relies on the fact that oil and water repel each other on a flat limestone or photopolymer plate.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Lithography) + L18 p. 57'
  },
  {
    id: 'mcq-l18-offset-rubel',
    lessonId: 18,
    handoutPage: 'p. 58',
    topic: 'Offset Printing Discovery',
    question: 'Who accidentally discovered in 1903 that transferring ink from a plate onto a rubber blanket before paper produced cleaner, sharper printing (Offset Lithography)?',
    options: ['Friedrich Koenig', 'Ira Washington Rubel', 'Otto Mergenthaler', 'Samuel Buckley'],
    correctIndex: 1,
    explanation: 'American printer Ira Washington Rubel discovered offset printing on paper by accident in 1903 (alongside Christopher Hermann in Germany) (Handout p. 58).',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'Handout L18 p. 58'
  },
  {
    id: 'mcq-l18-dtp',
    lessonId: 18,
    handoutPage: 'pp. 58–59',
    topic: 'Desktop Publishing (DTP)',
    question: 'Which combination best represents the 1980s Desktop Publishing (DTP) toolkit described in Lesson 18?',
    options: [
      'Hot-metal Linotype + perforated paper tape',
      'Personal computer, PageMaker/QuarkXPress, large monitor, laser printer, and PDF',
      'Limestone slabs and greasy crayons',
      'Morse key and 45.5 bps telex line'
    ],
    correctIndex: 1,
    explanation: 'Handout pp. 58–59 describe 1980s DTP as combining PCs, PageMaker/QuarkXPress software, large monitors, laser printers, and PDF output.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Desktop Publishing) + L18 pp. 58–59'
  }
];
