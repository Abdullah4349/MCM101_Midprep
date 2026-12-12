import { SubjectiveQuestion } from '../types';

export const SUBJECTIVE_QUESTIONS: SubjectiveQuestion[] = [
  // FALL 2026 TOP REPORTED SHORT QUESTIONS (3 MARKS)
  {
    id: 'sq-l7-voice-accentuation',
    lessonId: 7,
    handoutPage: 'p. 24',
    topic: 'Voice Accentuation',
    type: 'short',
    marks: 3,
    question: 'What is Voice Accentuation? Explain with everyday and media examples.',
    alternativePhrasings: [
      'Define voice accentuation as a non-verbal/vocal element of communication.',
      'How does pitch and voice accentuation alter the meaning of a spoken message?'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 7, 2026)',
    reportedDates: ['Dec 7, 2026'],
    modelAnswer: [
      'Voice accentuation refers to the deliberate variation in vocal pitch, tone, loudness, and word stress used by a speaker to convey emotion, urgency, or social respect.',
      'Everyday Examples: A parent speaks in a soft, affectionate pitch to a baby, whereas a student uses a measured, respectful tone when addressing a father or teacher.',
      'Media & Public Example: Political speakers raise vocal stress and rhythm at a mass rally to energize crowds, and radio/TV broadcasters modulate their voices to clarify dramatic emphasis without facial cues.'
    ],
    keyGradingPoints: [
      'Defines pitch, stress, and tone variation',
      'Includes everyday social contrast (baby vs. father/teacher)',
      'Includes mass rally or radio/TV broadcast example'
    ]
  },
  {
    id: 'sq-l6-interpersonal-example',
    lessonId: 6,
    handoutPage: 'p. 21',
    topic: 'Interpersonal Communication',
    type: 'short',
    marks: 3,
    question: 'Define Interpersonal Communication and explain it with at least one clear example.',
    alternativePhrasings: [
      'What is simple interpersonal communication? Give examples from daily life.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 7, 2026) + Subjective PDF',
    reportedDates: ['Dec 7, 2026'],
    modelAnswer: [
      'Interpersonal communication is the direct two-way exchange of messages, feelings, and feedback between two or more people (most commonly in a face-to-face or personal dyadic setting).',
      'Unlike mass communication, it does not require large technological media and enables immediate verbal and non-verbal feedback (eye contact, nods, facial cues).',
      'Example: Two friends discussing an exam over tea, a doctor advising a patient in a clinic, or a phone call between a parent and child.'
    ],
    keyGradingPoints: [
      'Defines two-way exchange between individuals',
      'Notes immediate verbal/non-verbal feedback',
      'Provides a concrete daily-life example'
    ]
  },
  {
    id: 'sq-l18-lithography',
    lessonId: 18,
    handoutPage: 'p. 57',
    topic: 'Lithography',
    type: 'short',
    marks: 3,
    question: 'What is Lithography? State its inventor, year, and core working principle.',
    alternativePhrasings: [
      'Write a short note on Lithography and why it became popular for short print runs.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Reviews (Dec 7 & Dec 11, 2026)',
    reportedDates: ['Dec 7, 2026', 'Dec 11, 2026'],
    modelAnswer: [
      'Lithography is a planographic (flat-surface) printing process invented by Alois Senefelder in 1798 using polished limestone (and later smooth aluminum or plastic photopolymer plates).',
      'Core Principle: It works on the simple chemical fact that oil and water do not mix. The image area is drawn with a greasy/oily substance that attracts oil-based ink, while the damp non-image area repels ink.',
      'Advantage: Because flat plates are quicker and less expensive to prepare than raised metal letterpress blocks, lithography proved ideal for short print runs and illustrations.'
    ],
    keyGradingPoints: [
      'Names Alois Senefelder (1798) and flat plate/limestone',
      'States the oil-and-water repulsion principle accurately',
      'Mentions lower cost/efficiency for short runs'
    ]
  },
  {
    id: 'sq-l8-commercial-ads',
    lessonId: 8,
    handoutPage: 'p. 25',
    topic: 'Commercial Purpose in Ads',
    type: 'short',
    marks: 3,
    question: 'Explain the role of commercial purpose in advertising and contrast it with propaganda.',
    alternativePhrasings: [
      'How are Commercial Products (Advertising) and Negative Messages (Propaganda) classified in Lesson 8?'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 7–8, 2026)',
    reportedDates: ['Dec 8, 2026'],
    modelAnswer: [
      'In Lesson 8, Advertising is defined as persuasive mass messaging crafted specifically for commercial gain—promoting products or services so consumers buy them.',
      'Although advertising occasionally raises controversy over exaggeration or half-truths, its primary motive is profit and commercial persuasion rather than political hostility.',
      'Contrast with Propaganda: Propaganda is a negative message that deliberately distorts or fabricates facts to damage an opponent or enemy.'
    ],
    keyGradingPoints: [
      'Identifies commercial gain / selling products as core motive',
      'Notes ethical debate around exaggeration/truth in ads',
      'Contrasts advertising clearly with propaganda'
    ]
  },
  {
    id: 'sq-l3-latimes-1962',
    lessonId: 3,
    handoutPage: 'p. 7',
    topic: 'L.A. Times 1962 Printing Development',
    type: 'short',
    marks: 3,
    question: 'What major printing development did the Los Angeles Times introduce in 1962, and what efficiency did it achieve?',
    alternativePhrasings: [
      'Explain the 1962 Los Angeles Times computerized Linotype milestone.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Reviews (Dec 8, 9 & 11, 2026)',
    reportedDates: ['Dec 8, 2026', 'Dec 9, 2026', 'Dec 11, 2026'],
    discrepancyNote:
      'Note: One Fall 2026 student review recalled "1964", whereas the Official Handout (Lesson 3, p. 7) explicitly confirms the year 1962.',
    modelAnswer: [
      'In 1962, the Los Angeles Times linked computers to traditional Linotype hot-metal typesetting machines using perforated paper tape.',
      'Using a built-in dictionary, the computer automatically calculated hyphenation and column justification (aligning left and right edges neatly) before feeding the tape to Linotype machines.',
      'Impact: This automation eliminated tedious manual line calculations and saved 40% of a human operator’s typesetting time.'
    ],
    keyGradingPoints: [
      'States Los Angeles Times (1962) & Linotype + perforated tape',
      'Explains automated hyphenation and justification via dictionary',
      'Cites exact 40% manual operator time savings'
    ]
  },
  {
    id: 'sq-l1-major-fields',
    lessonId: 1,
    handoutPage: 'p. 4',
    topic: 'Major Fields of Mass Communication',
    type: 'short',
    marks: 3,
    question: 'Identify and briefly explain the major fields of Mass Communication.',
    alternativePhrasings: [
      'Name any two or three major fields of mass communication with examples.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 8, 2026)',
    reportedDates: ['Dec 8, 2026'],
    modelAnswer: [
      'Lesson 1 outlines three major fields of Mass Communication:',
      '1. General Information: News reporting, journalism, current affairs, and documentaries keeping citizens informed.',
      '2. Public Relations (PR): Planned communication efforts by organizations to build public goodwill, trust, and a positive institutional image.',
      '3. Publicity / Advertising: Paid promotional messaging aimed at persuading audiences to buy goods, services, or support campaigns.'
    ],
    keyGradingPoints: [
      'Lists General Information (news/journalism)',
      'Lists Public Relations (goodwill & image)',
      'Lists Publicity / Advertising (commercial persuasion)'
    ]
  },
  {
    id: 'sq-l9-relaxation',
    lessonId: 9,
    handoutPage: 'p. 28',
    topic: 'Relaxation Effect',
    type: 'short',
    marks: 3,
    question: 'How does communication serve as a source of Relaxation? Include Lesson 9’s note on meta-communication.',
    alternativePhrasings: [
      'Explain Relaxation as an effect of communication with examples.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 8 & Dec 12) + vubuddy',
    reportedDates: ['Dec 8, 2026', 'Dec 12, 2026'],
    modelAnswer: [
      'Communication helps individuals release daily physical and mental tension through enjoyable, non-stressful interactions.',
      'Handout Examples: Sharing jokes with friends, watching a humorous TV play, cheering a favorite sports team to victory, and casual gossip.',
      'Meta-Communication: Lesson 9 also notes relaxing "meta-communication" where people talk expressively to pets, plants, or even non-living objects for comfort.'
    ],
    keyGradingPoints: [
      'Explains stress relief / leisure function of communication',
      'Cites jokes, humorous TV plays, sports, and gossip',
      'Mentions meta-communication with pets/non-living things'
    ]
  },
  {
    id: 'sq-l11-labeling',
    lessonId: 11,
    handoutPage: 'p. 32',
    topic: 'Labeling (Language Flaw)',
    type: 'short',
    marks: 3,
    question: 'Define "Labeling" as an innate flaw of language and provide two examples from Lesson 11.',
    alternativePhrasings: [
      'What is meant by labeling in communication barriers? Illustrate with examples.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 9, 2026)',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      'Labeling is the language flaw of attaching fixed, generalized tags to entire groups, regions, or institutions, causing people to judge individuals by the label rather than actual evidence.',
      'Handout Examples: Calling all Scottish people "stingy," branding a particular tribe "quarrelsome," or many third-world societies automatically labeling United Nations agencies as biased.',
      'Once attached, a label blocks objective listening and distorts future communication.'
    ],
    keyGradingPoints: [
      'Defines fixed group tags distorting objective perception',
      'Gives handout examples (Scots, quarrelsome tribe, UN)',
      'Explains how labels prejudice subsequent interaction'
    ]
  },
  {
    id: 'sq-l5-field-of-experience',
    lessonId: 5,
    handoutPage: 'p. 17',
    topic: 'Field of Experience',
    type: 'short',
    marks: 3,
    question: 'What is "Field of Experience" in the Schramm–Osgood model? Mention its key elements and give an example.',
    alternativePhrasings: [
      'Explain frame of reference / field of experience and why overlap matters in communication.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 9, 2026) + Subjective PDF',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      'Field of Experience (or frame of reference) is the sum total of a communicator’s background—language skills, education, culture, values, beliefs, and past personal experiences.',
      'In the Schramm–Osgood model, successful communication occurs only in the overlapping area where Sender and Receiver share common experiences and symbols.',
      'Example: A Pakistani doctor explaining a prescription in complex Latin medical jargon to an illiterate villager fails because their fields of experience do not overlap; switching to simple Urdu restores shared understanding.'
    ],
    keyGradingPoints: [
      'Defines accumulated cultural, educational & linguistic background',
      'Explains overlap requirement in Schramm–Osgood model',
      'Provides a clear overlap/mismatch example'
    ]
  },
  {
    id: 'sq-l4-feedback-importance',
    lessonId: 4,
    handoutPage: 'pp. 11, 17',
    topic: 'Importance of Feedback',
    type: 'short',
    marks: 3,
    question: 'Define Feedback and explain why it is vital for effective communication.',
    alternativePhrasings: [
      'Write a note on the importance of feedback and its three levels.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 8 & Dec 10, 2026)',
    reportedDates: ['Dec 8, 2026', 'Dec 10, 2026'],
    modelAnswer: [
      'Feedback is defined in Lesson 4 as "behavior tested against its result such that the result influences future behavior."',
      'Importance: Without feedback, communication remains one-way (like Shannon–Weaver) and the sender never knows if the message was received, distorted by noise, or misunderstood. Watching student expressions or hearing "yes, I see" on a phone lets the speaker adjust pace or clarity immediately.',
      'Levels (Lesson 5): Ranges from very direct (face-to-face reply), moderately direct (squirming, scratching head), to indirect (product sales, election votes, next-semester course sign-ups).'
    ],
    keyGradingPoints: [
      'Includes exact behavioral feedback definition',
      'Explains error-correction & adjustment role',
      'Mentions direct, moderately direct, or indirect examples'
    ]
  },
  {
    id: 'sq-l15-telex',
    lessonId: 15,
    handoutPage: 'p. 45',
    topic: 'Telex Network',
    type: 'short',
    marks: 3,
    question: 'Write a short note on Telex, mentioning its routing automation, transmission speed, and line-sharing capacity.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 11, 2026)',
    reportedDates: ['Dec 11, 2026'],
    modelAnswer: [
      'Telex was an international switched teleprinter network that transmitted printed text messages directly between keyboards over telecommunication circuits.',
      'Development: Introduced automated type-A rotary dialing routing in 1935 using 5-bit Baudot dot codes; Germany built the first wide-coverage telex network in the 1930s.',
      'Technical Capacity: Telex ran at 45.5 bits per second, and multiplexing allowed up to 25 telex channels to share a single long-distance telephone voice line.'
    ],
    keyGradingPoints: [
      'Explains switched teleprinter text transmission',
      'Mentions 1935 rotary routing & Germany 1930s network',
      'States 45.5 bps speed & 25 channels per phone line'
    ]
  },
  {
    id: 'sq-l5-entropy',
    lessonId: 5,
    handoutPage: 'p. 18',
    topic: 'Entropy in Communication',
    type: 'short',
    marks: 3,
    question: 'Explain the concept of "Entropy" in communication theory using the two-headed coin illustration.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 10, 2026)',
    reportedDates: ['Dec 10, 2026'],
    modelAnswer: [
      'Entropy refers to the degree of uncertainty or unpredictability present in a communication situation.',
      'As the number of possible outcomes increases, entropy increases; conversely, as probability rises toward certainty, informative value drops.',
      'Two-Headed Coin Example: Tossing a normal coin produces uncertainty (heads or tails), whereas tossing a two-headed coin carries ZERO entropy (0% uncertainty) because heads is guaranteed—giving the message virtually no new information.'
    ],
    keyGradingPoints: [
      'Defines entropy as uncertainty in a situation',
      'Links higher probability to lower informative value',
      'Explains two-headed coin = zero uncertainty'
    ]
  },
  {
    id: 'sq-l1-communis-why',
    lessonId: 1,
    handoutPage: 'pp. 3–4',
    topic: 'Origin & Need for Communication',
    type: 'short',
    marks: 3,
    question: 'Explain the origin of the word "Communication" and list at least six reasons why humans need communication.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 8 & Dec 12) + Subjective PDF',
    reportedDates: ['Dec 8, 2026', 'Dec 12, 2026'],
    modelAnswer: [
      'Origin: "Communication" derives from the Latin word COMMUNIS, meaning "common" or "to create commonness" (shared understanding).',
      'Human Needs (Lesson 1): Survival, Co-operation, Relationships, Persuasion, Power, Social needs, Information, and Decision making.',
      'Without sharing warnings, knowledge, and cultural rules, organized human society cannot survive or cooperate.'
    ],
    keyGradingPoints: [
      'States Latin COMMUNIS = common/commonness',
      'Lists at least 6 of the 8 communication needs',
      'Briefly notes importance for survival/society'
    ]
  },
  {
    id: 'sq-l3-newspaper-income',
    lessonId: 3,
    handoutPage: 'p. 8',
    topic: 'Newspaper Income Sources',
    type: 'short',
    marks: 3,
    question: 'How do newspapers generate almost all of their income? Explain the two main circulation/audience strategies.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 12, 2026)',
    reportedDates: ['Dec 12, 2026'],
    modelAnswer: [
      'Newspapers earn almost all of their revenue from selling Advertising space rather than from cover-price copy sales (which often barely cover paper and distribution costs).',
      'Strategy 1 — Mass Circulation: Higher total readership allows newspapers to charge advertisers higher per-column rates.',
      'Strategy 2 — Niche High-Income Demographics: Smaller specialized papers attract premium advertisers (luxury goods, finance) by proving their readers belong to higher-income brackets.'
    ],
    keyGradingPoints: [
      'Identifies Advertising as primary revenue source',
      'Explains high circulation -> higher ad rates',
      'Explains niche affluent audience demographic strategy'
    ]
  },

  // FALL 2026 TOP REPORTED LONG QUESTIONS (5 MARKS)
  {
    id: 'lq-l4-5-models-limitations',
    lessonId: 5,
    handoutPage: 'pp. 12–18',
    topic: 'Communication Models & Limitations',
    type: 'long',
    marks: 5,
    question:
      'Discuss the general limitations of communication models (Lesson 5), and compare the specific drawbacks of the Shannon–Weaver and Schramm–Osgood models.',
    alternativePhrasings: [
      'What is a communication model? Explain three general limitations of models (Kaplan & Mortensen).',
      'Compare linear (Shannon-Weaver) and interactive (Schramm-Osgood) models along with their drawbacks.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Repeated Reviews (Dec 7–12, 2026) + Subjective PDF',
    reportedDates: ['Dec 7, 2026', 'Dec 9, 2026', 'Dec 11, 2026'],
    modelAnswer: [
      'A model is a systematic, abstract representation or static picture clarifying key parts of a dynamic process. While models clarify complexity (Chapanis, 1961), Lesson 5 highlights three major general limitations:',
      '1. Over-Simplification (Kaplan, 1964): Stripping away too many subtle psychological and social variables leaves an inaccurate caricature of human talk.',
      '2. Confusion of Model with Reality: Treating the diagram as reality itself—Mortensen warns "the map is not the territory" (Spain is not pink on the ground, and Minnesota is not literally "up").',
      '3. Premature Closure: Freezing research prematurely as though the model captured every truth.',
      'Specific Model Drawbacks: Shannon–Weaver (1947/49) suffers from technological bias ("information model"), one-way linearity lacking feedback, and little concern for human interpretation. Schramm–Osgood (1954) solves feedback, context, and field of experience, yet remains limited strictly to bilateral (two-party) communication.'
    ],
    keyGradingPoints: [
      'Defines communication model',
      'Explains Over-simplification (Kaplan)',
      'Explains Map != Territory / Confusion with reality (Mortensen)',
      'Explains Premature closure',
      'Contrasts Shannon-Weaver drawbacks vs Schramm-Osgood bilateral limit'
    ]
  },
  {
    id: 'lq-l4-physical-noise-5examples',
    lessonId: 4,
    handoutPage: 'p. 13',
    topic: 'Physical Noise in Classroom',
    type: 'long',
    marks: 5,
    question:
      'Define Physical (Mechanical) Noise and distinguish it from Semantic Noise. Give FIVE concrete examples of physical noise that can disrupt communication in a classroom.',
    alternativePhrasings: [
      'Explain noise in Shannon-Weaver model and list 5 classroom physical noise examples.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Reviews (Dec 11 & Dec 12, 2026)',
    reportedDates: ['Dec 11, 2026', 'Dec 12, 2026'],
    modelAnswer: [
      'Physical (Mechanical/Engineering) Noise is any external physical, mechanical, or environmental interference in the channel that distorts or blocks the signal before it reaches the receiver (e.g., motorbike roar, TV snow, ink smudges). By contrast, Semantic Noise stems from mismatched vocabulary, education, or prejudices inside the interpreter.',
      'Five Classroom Examples of Physical Noise:',
      '1. Roar of heavy traffic, motorcycles, or construction equipment outside classroom windows drowning out the teacher’s voice.',
      '2. Whirring ceiling fans, faulty air-conditioning compressors, or loud generator hum inside the building.',
      '3. Crackling microphone feedback, static buzz, or projector lamp failure / blurry projection screen.',
      '4. Smudged ink, faded marker text on the whiteboard, or illegible torn handouts.',
      '5. Parallel whispering/side-talk among dozens of students exceeding channel capacity (channel overload).'
    ],
    keyGradingPoints: [
      'Accurately defines Physical Noise vs Semantic Noise',
      'Provides 5 distinct, realistic classroom physical noise examples',
      'Connects physical interference to signal loss in the channel'
    ]
  },
  {
    id: 'lq-l9-social-growth',
    lessonId: 9,
    handoutPage: 'pp. 27–28',
    topic: 'Communication in Social Growth',
    type: 'long',
    marks: 5,
    question:
      'Discuss the role of communication in Social Growth and human development across time and space.',
    alternativePhrasings: [
      'How does communication foster social growth, economic sharing, and community coherence?'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Repeated Reviews (Dec 8, 9, 10 & 12, 2026)',
    reportedDates: ['Dec 8, 2026', 'Dec 9, 2026', 'Dec 10, 2026', 'Dec 12, 2026'],
    modelAnswer: [
      'Lesson 9 emphasizes that human society grows only when individuals share experiences, values, and problem-solving skills across communities and generations:',
      '1. Shared Values & Social Coherence: Stories, rituals, and media reinforce collective moral values, mutual help during crises (fire/disaster rescue calls), and peaceful neighborhood cooperation.',
      '2. Exchange of Economic & Practical Expertise: Farmers, merchants, and planners communicate agricultural improvements, financial ideas, and trade skills to lift living standards.',
      '3. Stimulation & Public Mobilization: Leaders and teachers stimulate civic action—for instance, persuading citizens to conserve resources or inspiring students to pursue scientific research.',
      '4. Accumulation Across Time & Space: Written books and broadcasts let society build upon earlier discoveries—radio itself emerged from 150 years of shared scientific communication, and modern medical cures spread globally within hours.'
    ],
    keyGradingPoints: [
      'Explains transmission of shared values & community coherence',
      'Mentions swapping economic/technical expertise',
      'Covers persuasion/stimulation for civic progress',
      'Explains cumulative knowledge across time & space (150-yr radio/medical example)'
    ]
  },
  {
    id: 'lq-l10-enculturation-acculturation',
    lessonId: 10,
    handoutPage: 'pp. 29–30',
    topic: 'Culture, Enculturation & Acculturation',
    type: 'long',
    marks: 5,
    question:
      'Define Culture and explain the difference between Enculturation, Acculturation, and Cultural Shock with examples. Why is intercultural awareness important today?',
    alternativePhrasings: [
      'Differentiate between enculturation and acculturation.',
      'Why is inculturation/acculturation important and how does cultural complexity affect communication?'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Repeated Reviews (Dec 10–12, 2026) + Subjective PDF',
    reportedDates: ['Dec 10, 2026', 'Dec 11, 2026', 'Dec 12, 2026'],
    modelAnswer: [
      'Culture is the shared living pattern of a society—its language, dress, food, habits, social norms, traditions, and religion.',
      'Enculturation: Passing one’s own native culture from generation to generation (e.g., Pakistani parents living in the UK speaking Urdu at home and observing family dining customs).',
      'Acculturation: Learning and adopting the rules and norms of a different host culture (e.g., a Pakistani relocating to the US learning local greetings and workplace habits, or sub-cultures interacting inside Pakistan—Sindhi, Punjabi, Balochi, Pashtoon).',
      'Cultural Shock: Acute anxiety or breakdown of communication when encountering a radically different lifestyle (e.g., mixed-gender swimming/dancing norms after single-gender schooling).',
      'Importance Today: Because electronic media, internet, and travel connect nations closely, understanding intercultural differences (like direct eye contact being disrespectful to Indonesian elders yet expected in the US) prevents fatal misunderstandings.'
    ],
    keyGradingPoints: [
      'Defines culture accurately',
      'Contrasts Enculturation (own culture across generations) vs Acculturation (adopting host culture)',
      'Defines Cultural Shock with example',
      'Includes intercultural principles / eye-contact or travel/media importance'
    ]
  },
  {
    id: 'lq-l2-13-ancient-printing',
    lessonId: 2,
    handoutPage: 'pp. 5–6, 36–39',
    topic: 'Ancient Printing & Handwritten-to-Print Shift',
    type: 'long',
    marks: 5,
    question:
      'Trace the historical evolution from handwritten religious manuscripts to ancient Asian block printing and Gutenberg’s European printing revolution.',
    alternativePhrasings: [
      'Write a detailed note on ancient printing history and the transition from handwritten books to printed books.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Repeated Reviews (Dec 9 & Dec 11, 2026)',
    reportedDates: ['Dec 9, 2026', 'Dec 11, 2026'],
    modelAnswer: [
      '1. Handwritten Manuscript Era (7th–13th Century): Clerics in monasteries copied sacred books like the Book of Durrow (~680 AD) and Book of Kells by hand as an act of worship. However, high cost, locked monastery access, and lack of cataloging prevented broad literacy until 13th–15th century universities sparked secular book demand.',
      '2. Chinese Block Printing (868 AD): Woodblock printing (xylography) emerged in China, producing the Diamond Sutra (868 AD)—the earliest known dated printed book.',
      '3. Movable Clay Type (1041 AD): Chinese inventor Bi Sheng created reusable clay characters, followed by metal type foundries in early 15th-century Korea.',
      '4. Rag Paper Spread (794 AD): Muslims established a paper mill in Baghdad in 794 AD, bringing paper technology toward Europe.',
      '5. Gutenberg’s Breakthrough (1440s): German goldsmith Johann Gutenberg (alongside Dutch rival Coster) united movable metal type, wooden screw presses, rag paper, and the FIRST oil-based ink—accelerating the Reformation, scientific sharing, and vernacular literacy.'
    ],
    keyGradingPoints: [
      'Covers 7th–13th c. monastic manuscripts & why impact was limited',
      'Cites Diamond Sutra (868 AD) block printing in China',
      'Cites Bi Sheng (1041 AD) clay type & Baghdad paper mill (794 AD)',
      'Explains Gutenberg’s 1440s metal type + oil-based ink & social impact'
    ]
  },
  {
    id: 'lq-l7-written-confusion',
    lessonId: 7,
    handoutPage: 'p. 23',
    topic: 'Written Message Confusion',
    type: 'long',
    marks: 5,
    question:
      'Explain "Written Message Confusion" and the other verbal problems in composing messages (Linguistic Barrier, Standard Meaning’s Problem, Static Evaluation) with examples.',
    alternativePhrasings: [
      'Discuss language barriers and problems in written messages from Lesson 7.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 9 & Dec 10, 2026)',
    reportedDates: ['Dec 9, 2026', 'Dec 10, 2026'],
    modelAnswer: [
      'Unlike live speech, written messages lack vocal tone and gestures, creating three distinct types of Written Message Confusion (Lesson 7, p. 23):',
      '1. Unexperienced Sensations: Words fail to recreate feelings a reader has never lived—describing the crisp beauty of Swat Valley to someone who has never seen mountains remains abstract.',
      '2. Exaggeration & Tone Misreading: Written adjectives often sound harsher or exaggerated without facial cues.',
      '3. Historical / Cultural Drift: Historians struggle to interpret texts written centuries ago because social contexts and idioms shifted.',
      'Related Verbal Barriers: Linguistic Barrier (a student unable to follow an English lecture), Standard Meaning’s Problem ("hot" vs. "40°C"), and Static Evaluation (assuming meanings never evolve over time).'
    ],
    keyGradingPoints: [
      'Explains inability to convey unexperienced sensations (Swat Valley)',
      'Explains exaggeration & historical interpretation difficulty',
      'Covers Linguistic Barrier & Standard Meaning’s Problem ("hot" vs 40°C)',
      'Covers Static Evaluation'
    ]
  },
  {
    id: 'lq-l18-dtp-offset',
    lessonId: 18,
    handoutPage: 'pp. 58–59',
    topic: 'Desktop Publishing (DTP)',
    type: 'long',
    marks: 5,
    question:
      'What is Desktop Publishing (DTP)? Describe its essential hardware/software tools and explain how it transformed modern print production.',
    alternativePhrasings: [
      'Write a comprehensive note on Desktop Publishing and its impact on print media.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Reviews (Dec 9 & Dec 11, 2026)',
    reportedDates: ['Dec 9, 2026', 'Dec 11, 2026'],
    modelAnswer: [
      'Desktop Publishing (DTP) emerged in the 1980s with the spread of personal computers, enabling an individual editor or designer to compose complete, publication-ready pages at a single desk.',
      'Core DTP Tools: (1) Personal computer, (2) Page-layout software such as PageMaker or QuarkXPress, (3) High-resolution large display monitor, and (4) Laser printer for crisp proofing.',
      'Key Capabilities & Impact: Replaced slow hot-metal Linotype casting and manual paste-up boards; allowed designers to flow text cleanly around imported photographs and graphics, preview columns instantly, and export Portable Document Format (PDF) files that became the universal standard for both commercial offset presses and web distribution.'
    ],
    keyGradingPoints: [
      'Dates DTP emergence to 1980s PC revolution',
      'Names PageMaker / QuarkXPress, large monitor, laser printer',
      'Explains wrapping text around graphics & PDF export standard',
      'Contrasts efficiency gain over manual typesetting/paste-up'
    ]
  },
  {
    id: 'lq-l12-stereotyping-pakistan',
    lessonId: 12,
    handoutPage: 'pp. 33–35',
    topic: 'Stereotyping & Groups in Pakistan',
    type: 'long',
    marks: 5,
    question:
      'Define Stereotyping, explain how mass media strengthen stereotypes, list common stereotype categories (including examples relevant to Pakistan), and state Islam’s approach.',
    alternativePhrasings: [
      'What is stereotyping? Which groups are commonly stereotyped in Pakistan and media?'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 9, 2026) + Subjective PDF',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      'A stereotype is an attitude-based, rigid generalization applied to all members of a social group, turning untested assumptions into perceived "facts."',
      'Origin & Media Role: Stereotypes originate in everyday ordinary talk and are amplified by mass media—for instance, early Pakistani Urdu dramas frequently cast specific ethnic accents as comic characters or villains, or people assuming hockey talent belongs exclusively to Gojra over Nawabshah.',
      '8 Common Stereotype Groups: Age, Race, Ethnicity, Gender, Nationality, Religious belief, Profession, and Social class (plus physical size/disability). In Pakistan, regional/ethnic labels, gender roles, and professions (police, politicians) are heavily stereotyped.',
      'Islamic Perspective: Islam explicitly rejects group prejudice—teaching that every individual is judged strictly by personal deeds on the Day of Judgment regardless of caste, creed, or tribe.'
    ],
    keyGradingPoints: [
      'Defines stereotype & origin in ordinary talk + media reinforcement',
      'Lists common stereotype categories (Ethnicity, Gender, Profession, Class, Religion, etc.)',
      'Provides Pakistani media/social example (Gojra hockey / Urdu drama roles)',
      'States Islam’s principle of individual accountability'
    ]
  },
  {
    id: 'lq-l16-newspaper-features',
    lessonId: 16,
    handoutPage: 'pp. 46–48',
    topic: 'Newspaper Features & Comparison',
    type: 'long',
    marks: 5,
    question:
      'Explain the General and Specific Features (characteristics) of a Newspaper, and briefly distinguish between News, a Newspaper, and a Magazine.',
    alternativePhrasings: [
      'Describe general and specific features of newspapers.',
      'Compare newspapers and magazines in terms of frequency, content, and circulation.'
    ],
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Repeated Reviews (Dec 8, 9 & 10, 2026)',
    reportedDates: ['Dec 8, 2026', 'Dec 9, 2026', 'Dec 10, 2026'],
    modelAnswer: [
      'News vs. Newspaper vs. Magazine: "News" is timely factual information about recent events; a "Newspaper" packages daily/weekly news alongside editorials and ads on newsprint; a "Magazine" is a periodic publication (weekly, biweekly, monthly, bimonthly, or quarterly—never daily) printed with deeper features and specialized consumer or business ("controlled circulation") targeting.',
      'General Features of a Newspaper: Hard news reports, editorials (institutional opinion), signed columns, letters to the editor, book/film reviews, sports, business/markets, obituaries, and classified/display advertisements.',
      'Five Specific Characteristics: (1) Periodicity (strict regular schedule), (2) Publicity / Accessibility (open to mass public), (3) Timeliness (immediate currency), (4) Universality (broad topics across society), and (5) Permanence / Written Record.'
    ],
    keyGradingPoints: [
      'Distinguishes News, Newspaper, and Magazine (noting magazines are NEVER daily)',
      'Lists General sections (News, Editorials, Columns, Letters, Classifieds, etc.)',
      'Lists Specific Features (Periodicity, Publicity, Timeliness, Universality, Record)'
    ]
  },
  {
    id: 'lq-l17-article19',
    lessonId: 17,
    handoutPage: 'p. 53',
    topic: 'Article 19 of 1973 Constitution',
    type: 'long',
    marks: 5,
    question:
      'Explain Article 19 of the 1973 Constitution of Pakistan regarding freedom of speech and the press, including its reasonable constitutional restrictions.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 12, 2026)',
    reportedDates: ['Dec 12, 2026'],
    modelAnswer: [
      'Article 19 of the 1973 Constitution of the Islamic Republic of Pakistan guarantees fundamental communication rights while balancing national security and social order:',
      'Core Guarantee: "Every citizen shall have the right to freedom of speech and expression, and there shall be freedom of the press..."',
      'Reasonable Restrictions Imposed by Law: This freedom is subject to reasonable statutory restrictions in the interest of:',
      '1. The glory of Islam.',
      '2. The integrity, security, or defence of Pakistan (or any part thereof).',
      '3. Friendly relations with foreign states.',
      '4. Public order, decency, or morality.',
      '5. Contempt of court, or commission of / incitement to an offence.'
    ],
    keyGradingPoints: [
      'States freedom of speech, expression, and press for every citizen',
      'Notes "subject to reasonable restrictions imposed by law"',
      'Includes Glory of Islam & Integrity/Security/Defence of Pakistan',
      'Includes Friendly foreign relations, Public order/decency/morality, Contempt of court & incitement'
    ]
  },
  {
    id: 'lq-l17-india-rti',
    lessonId: 17,
    handoutPage: 'p. 52',
    topic: 'Indian RTI Act & FOI Principles',
    type: 'long',
    marks: 5,
    question:
      'Discuss India’s Right to Information (RTI) Act (2005) and compare its response deadlines and scope with Pakistan’s FOIA Ordinance (2002).',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 11, 2026)',
    reportedDates: ['Dec 11, 2026'],
    modelAnswer: [
      'Open-records ("sunshine") laws transform government documents into public property, placing the legal burden of proof on the authority asked if it wishes to withhold information.',
      'Indian RTI Act: Introduced in July 2000 and made fully effective on October 12, 2005. Under it, citizens may file requests with a designated Public Information Officer (PIO) who must respond within 30 days—or within 48 hours if the information concerns an individual’s life and liberty.',
      'Comparison with Pakistan FOIA Ordinance (October 2002): Pakistan’s ordinance grants a 21-day response window, yet applies strictly to federal government agencies, excludes provincial bodies and corporations, and carries an extensive list of exempted records—making India’s 2005 RTI noticeably broader in accountability.'
    ],
    keyGradingPoints: [
      'Explains sunshine law principle & burden of proof on agency',
      'Cites Indian RTI effective Oct 12, 2005',
      'States 30-day standard deadline & 48-hour life/liberty deadline',
      'Compares with Pakistan FOIA Oct 2002 (21 days, federal-only scope)'
    ]
  },
  {
    id: 'lq-l15-telephone-developments',
    lessonId: 15,
    handoutPage: 'pp. 44–45',
    topic: 'Developments in Telephone',
    type: 'long',
    marks: 5,
    question:
      'Trace the major technological developments in the Telephone from Bell’s 1876 patent through magnetic phone improvements, switching exchanges, and modern fiber-optics.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 12, 2026)',
    reportedDates: ['Dec 12, 2026'],
    modelAnswer: [
      '1. Early Sound Experiments & Patent (1863–1876): Following Johann Philipp Reis’s 1863 vibrating membrane, Alexander Graham Bell and Thomas Watson patented the telephone on March 7, 1876 as a "modified version of a telegraph."',
      '2. Overcoming Magnetic Phone Flaws: Early phones required shouting, suffered voice distortions/noise, and lagged badly. Thomas Edison separated the handset into a movable earpiece and stationary speaking tube.',
      '3. Exchanges & Automation: First manual switchboard opened in New Haven, CT (1878, 21 customers); long-distance lines began in 1881; automatic rotary dialing arrived in 1891.',
      '4. Amplification & Global Reach: Loading coils (1900) and vacuum-tube amplifiers (1912) enabled the first transcontinental call (1915), followed by the transatlantic submarine phone cable (1956), communication satellites (1962), and high-capacity fiber-optic networks (1980).'
    ],
    keyGradingPoints: [
      'Cites Bell & Watson March 7, 1876 (modified telegraph)',
      'Identifies early magnetic drawbacks + Edison earpiece/tube fix',
      'Traces exchanges (1878), automatic dialing (1891), amplifiers (1912 -> 1915)',
      'Covers transatlantic cable (1956), satellites (1962), fiber-optics (1980)'
    ]
  },
  {
    id: 'lq-l17-ifj-ethics',
    lessonId: 17,
    handoutPage: 'p. 55',
    topic: 'IFJ Codes of Ethics',
    type: 'long',
    marks: 5,
    question:
      'Explain at least FIVE core Codes of Ethics from the IFJ Declaration of Principles on the Conduct of Journalists (1954/1986), including its four grave offences.',
    priority: 'Very High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Student Review (Dec 12, 2026)',
    reportedDates: ['Dec 12, 2026'],
    modelAnswer: [
      'Adopted at Bordeaux (1954) and amended at Helsingor (1986), the International Federation of Journalists (IFJ) Declaration outlines 9 fundamental ethical duties. Five key principles are:',
      '1. Respect for Truth: Duty to seek truth and safeguard the public’s right to accurate information.',
      '2. Defending Press Freedom: Reporting freely while protecting fair comment and critical inquiry.',
      '3. Verified Facts Only: Reporting solely in accordance with facts whose origin the journalist knows, never suppressing or falsifying documents.',
      '4. Fair Methods & Prompt Rectification: Gathering news strictly through honest methods and publishing immediate corrections for any harmful inaccuracy.',
      '5. Protecting Confidential Sources & Avoiding Discrimination: Observing professional secrecy regarding sources and avoiding incitement to discrimination by race, religion, or gender.',
      'Grave Offences (Principle 8): Plagiarism, malicious misrepresentation, calumny/slander/libel/unfounded accusations, and accepting a bribe in any form.'
    ],
    keyGradingPoints: [
      'Identifies IFJ Declaration (Bordeaux 1954 / Helsingor 1986)',
      'States 5 accurate ethical principles (truth, verified facts, fair methods, corrections, source secrecy/no discrimination)',
      'Lists the 4 grave offences (plagiarism, malicious misrepresentation, libel/slander, bribery)'
    ]
  },

  // ADDITIONAL HIGH-YIELD PAST-PAPER & PREDICTED QUESTIONS (L1–L18)
  {
    id: 'sq-l6-mass-comm-characteristics',
    lessonId: 6,
    handoutPage: 'p. 22',
    topic: 'Mass Communication vs Interpersonal',
    type: 'short',
    marks: 3,
    question: 'List three defining characteristics of Mass Communication that distinguish it from Interpersonal Communication.',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 9) + Subjective PDF',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      '1. Large, Heterogeneous & Anonymous Audience: Messages reach huge, geographically scattered groups unknown personally to the sender.',
      '2. Technological Mediation: Mass communication strictly requires technological channels (printing presses, radio, TV, internet), unlike direct face-to-face talk.',
      '3. Delayed & Indirect Feedback: Feedback comes indirectly through circulation numbers, TV ratings, letters, or sales rather than immediate facial cues.'
    ],
    keyGradingPoints: [
      'Large heterogeneous & anonymous audience',
      'Requires technology / institutional source',
      'Indirect / delayed feedback'
    ]
  },
  {
    id: 'sq-l8-conflict-message',
    lessonId: 8,
    handoutPage: 'pp. 25–26',
    topic: 'Conflict in Composing Messages',
    type: 'short',
    marks: 3,
    question: 'Why does conflict arise while composing messages? Give an example and state the 3 solutions prescribed in Lesson 8.',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 10, 2026)',
    reportedDates: ['Dec 10, 2026'],
    modelAnswer: [
      'Because the Message is the most sensitive part of communication, identical words evoke conflicting interpretations across political or cultural groups—e.g., "peaceful solution of Kashmir" carries very different meanings for Pakistan, India, the UN, and Kashmiris.',
      'Three Solutions (Lesson 8): (1) Use of Standard Language (polite, diplomatic words), (2) Brevity of Message (brief, calculated crisis statements), and (3) Ethics (respecting multicultural and religious sensitivities).'
    ],
    keyGradingPoints: [
      'Explains differing group meanings (e.g., Kashmir / cricket commentary)',
      'States all 3 solutions: Standard Language, Brevity, Ethics'
    ]
  },
  {
    id: 'sq-l2-printing-authority',
    lessonId: 2,
    handoutPage: 'p. 6',
    topic: 'Printing Press vs. Authority',
    type: 'short',
    marks: 3,
    question: 'How did the Gutenberg printing press challenge traditional church and royal authority in Europe?',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 9, 2026)',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      'Before printing, religious authorities controlled scriptural copies and kept texts in Latin. Gutenberg’s movable metal press allowed Martin Luther’s German Bible and reform pamphlets to spread rapidly across Europe, fueling the Protestant Reformation.',
      'Vernacular books replaced Latin elitism, sparked scientific networks, encouraged private silent reading, and broke centralized institutional monopolies over knowledge.'
    ],
    keyGradingPoints: [
      'Explains break of church/elite monopoly over manuscripts',
      'Mentions vernacular Bibles / Martin Luther & Protestant Reformation',
      'Mentions scientific inquiry & silent individual reading'
    ]
  },
  {
    id: 'sq-l16-daily-newspaper-reading',
    lessonId: 16,
    handoutPage: 'p. 47',
    topic: 'Newspaper Reading Benefits',
    type: 'short',
    marks: 3,
    question: 'Why is daily newspaper reading valuable for citizens and students?',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 9, 2026)',
    reportedDates: ['Dec 9, 2026'],
    modelAnswer: [
      '1. Awareness & Civic Participation: Provides timely, verified local and international news, helping citizens make informed civic and economic decisions.',
      '2. Analytical & Language Growth: Reading editorials, columns, and reviews strengthens critical thinking, vocabulary, and general knowledge.',
      '3. Permanent Record: Unlike fleeting TV clips, printed newspapers allow careful verification at the reader’s own pace.'
    ],
    keyGradingPoints: [
      'Civic/current-affairs awareness',
      'Vocabulary & analytical thinking via editorials/columns',
      'Self-paced reading & permanent written record'
    ]
  },
  {
    id: 'sq-l3-radio-breakthrough',
    lessonId: 3,
    handoutPage: 'pp. 8–9',
    topic: 'Radio as a Breakthrough (Lesson 3)',
    type: 'short',
    marks: 3,
    question: 'Why was Radio considered a radical breakthrough in mass communication in Lesson 3? Mention its early commercial vs. public models.',
    priority: 'High',
    origin: 'fall_2026_reported',
    sourceNote: 'Fall 2026 Review (Dec 10, 2026) — mapped strictly to L3 pp. 8–9',
    reportedDates: ['Dec 10, 2026'],
    modelAnswer: [
      'Following Guglielmo Marconi’s 1895 wireless demonstrations, radio overcame literacy and physical-delivery barriers—delivering live voice news and music instantly into homes.',
      'Commercial US Model: WEAF (New York, 1922) aired the first paid ad ($50 for 10 min) and the US regulated stations via the 1927 Radio Act / 1934 FCC.',
      'Public Service Model: The BBC (1923) avoided commercials by taxing radio receivers, while Canada’s CBC broadcast bilingually (English/French) free from direct government interference.'
    ],
    keyGradingPoints: [
      'Mentions Marconi (1895) & instant non-print home broadcast',
      'Cites WEAF 1922 commercial model & 1934 FCC',
      'Cites BBC 1923 receiver tax / CBC bilingual public model'
    ]
  },
  {
    id: 'lq-l5-berlo-smcr',
    lessonId: 5,
    handoutPage: 'pp. 19–20',
    topic: 'Berlo’s SMCR Model',
    type: 'long',
    marks: 5,
    question:
      'Explain David Berlo’s SMCR Model (1960), detailing the 5 factors shaping Source & Receiver, the 5 verbal communication skills, and the 5 sensory channels.',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'High-Yield Handout Question (L5 pp. 19–20)',
    modelAnswer: [
      'David K. Berlo (1960) structured dyadic communication into four components: Source (S), Message (M), Channel (C), and Receiver (R).',
      '5 Factors Governing Both Source & Receiver: (1) Communication Skills, (2) Attitudes, (3) Knowledge, (4) Social System, and (5) Culture.',
      '5 Verbal Communication Skills: Two Encoding skills (Speaking, Writing), two Decoding skills (Listening, Reading), and a fifth skill crucial to BOTH encoding and decoding: Thought or Reasoning.',
      'Message & Channel: Message consists of Elements, Structure, Content, Treatment, and Code. Channel consists of the five human senses: Seeing, Hearing, Touching, Smelling, and Tasting.'
    ],
    keyGradingPoints: [
      'Lists all 5 Source/Receiver factors (Skills, Attitudes, Knowledge, Social System, Culture)',
      'Identifies Speaking/Writing (encoding), Listening/Reading (decoding), Thought/Reasoning (both)',
      'Lists 5 human senses as Channels & 5 Message sub-elements'
    ]
  },
  {
    id: 'lq-l18-offset-vs-litho',
    lessonId: 18,
    handoutPage: 'pp. 57–58',
    topic: 'Offset Printing Advantages',
    type: 'long',
    marks: 5,
    question:
      'How does Offset Printing work, who pioneered it on paper in 1903, and what are its four major advantages over direct printing?',
    priority: 'High',
    origin: 'predicted_handout',
    sourceNote: 'High-Yield Handout Question (L18 p. 58)',
    modelAnswer: [
      'Offset printing (offset lithography) is an indirect printing method in which the inked image transfers first from a flat metal plate onto an intermediate rubber blanket cylinder, and then from the rubber blanket onto paper.',
      '1903 Discovery: American printer Ira Washington Rubel noticed by accident that paper fed against a rubber impression cylinder produced much sharper, cleaner print than direct metal-to-paper contact (parallel work by Christopher Hermann in Germany and the Harris rotary offset press).',
      'Four Major Advantages: (1) Consistent high image quality, (2) Ability to print cleanly on rough surfaces like canvas, wood, or textured paper, (3) Fast, easy plate preparation, and (4) Longer plate lifespan because the soft rubber blanket avoids direct abrasive contact with rough paper.'
    ],
    keyGradingPoints: [
      'Explains Plate -> Rubber Blanket -> Surface indirect transfer',
      'Names Ira Washington Rubel (1903)',
      'States all 4 advantages (consistent quality, rough surfaces, quick plates, longer plate life)'
    ]
  }
];
