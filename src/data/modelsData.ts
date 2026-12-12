import { CommunicationModelSpec } from '../types';

export const COMMUNICATION_MODELS: CommunicationModelSpec[] = [
  {
    id: 'shannon-weaver',
    name: 'Shannon–Weaver Mathematical Model',
    proponents: 'Claude Shannon & Warren Weaver',
    year: '1947 / 1949',
    lessonId: 4,
    handoutPage: 'pp. 12–14',
    directionality: 'Linear (One-Way)',
    summary:
      'Originating at Bell Telephone Laboratories, this engineering-oriented model breaks communication into six sequential components plus an external noise source interfering with the transmitted signal.',
    elements: [
      {
        id: 'source',
        label: 'Information Source',
        role: 'Originates and selects the desired message to communicate.',
        example: 'Speaker thinking of a greeting or news desk preparing a bulletin.'
      },
      {
        id: 'encoder',
        label: 'Transmitter / Encoder',
        role: 'Converts the message into transmittable signals suited to the channel.',
        example: 'Vocal cords or telephone mouthpiece changing speech into electrical pulses.'
      },
      {
        id: 'channel',
        label: 'Channel',
        role: 'The physical medium carrying the encoded signal across space.',
        example: 'Air waves, telephone wire, radio spectrum, or printed paper.'
      },
      {
        id: 'noise',
        label: 'Noise Source',
        role: 'Unwanted physical/mechanical or channel-overload interference distorting the signal.',
        example: 'Passing motorbike roar, TV "snow", windscreen mist, or ink smudges.'
      },
      {
        id: 'decoder',
        label: 'Receiver / Decoder',
        role: 'Reconstructs the original message from the received signal.',
        example: 'Telephone earpiece, radio set, or listener’s ear.'
      },
      {
        id: 'destination',
        label: 'Destination',
        role: 'The person or target mind for whom the message is intended.',
        example: 'Person listening on the phone or television viewer at home.'
      }
    ],
    strengths: [
      'First clear identification of mechanical/physical noise and channel overload.',
      'Provided universal terminology (source, encoder, channel, decoder, destination, entropy, redundancy).',
      'Useful for diagnosing signal loss and capacity limits in technical media.'
    ],
    limitations: [
      'Linear (one-way) flow: lacks an integrated feedback loop from destination back to source.',
      'Technological / mechanistic bias ("information model") built for Bell Labs engineers, not human meaning.',
      'Assumes meaning is packed inside the message and decoded unproblematically, showing little concern for interpretation or semantic noise.'
    ],
    examTip:
      'Frequently asked in Fall 2026 & past papers: Distinguish its 6 elements (Source, Encoder, Message/Signal, Channel, Decoder, Receiver/Destination) and cite all 3 drawbacks—linearity, technological bias, and neglect of interpretation.'
  },
  {
    id: 'lasswell',
    name: 'Lasswell’s Formula',
    proponents: 'Harold D. Lasswell',
    year: '1948',
    lessonId: 4,
    handoutPage: 'pp. 14–15',
    directionality: 'Linear (One-Way)',
    summary:
      'A classic five-question verbal formula describing mass communication and mapping each question directly to a dedicated branch of mass communication research.',
    elements: [
      {
        id: 'who',
        label: 'Who?',
        role: 'The communicator or source — mapped to Control Analysis (media ownership, censorship, editors).',
        example: 'News agency or television broadcaster.'
      },
      {
        id: 'says-what',
        label: 'Says What?',
        role: 'The message itself — mapped to Content Analysis (themes, framing, tone).',
        example: 'Front-page headline or televised public campaign.'
      },
      {
        id: 'channel',
        label: 'In What Channel?',
        role: 'The medium used — mapped to Media Analysis (print, radio, TV, internet).',
        example: 'Daily newspaper or FM radio broadcast.'
      },
      {
        id: 'whom',
        label: 'To Whom?',
        role: 'The target audience — mapped to Audience Analysis (demographics, reach).',
        example: 'Urban voters or university students.'
      },
      {
        id: 'effect',
        label: 'With What Effect?',
        role: 'The outcome or persuasion impact — mapped to Effect Analysis (attitude or behavioral shift).',
        example: 'Change in voter turnout or product adoption.'
      }
    ],
    strengths: [
      'Simple, memorable five-part framework organizing the entire field of mass communication research.',
      'Explicitly highlights media effects and audience impact.'
    ],
    limitations: [
      'Strictly linear (top-down) with no feedback or two-way interaction.',
      'Omitted situational context and noise until George Gerbner (1956) expanded the model to include perception and context.'
    ],
    examTip:
      'Memorize the exact five-question wording ("Who? Says What? In What Channel? To Whom? With What Effect?") and know that George Gerbner added perception & context in 1956.'
  },
  {
    id: 'schramm-osgood',
    name: 'Schramm–Osgood Interactive Model',
    proponents: 'Wilbur Schramm & Charles Osgood',
    year: '1954',
    lessonId: 5,
    handoutPage: 'pp. 16–18',
    directionality: 'Interactive (Two-Way Loop)',
    summary:
      'Replaced linear transmission with a continuous circular loop where both participants act simultaneously as Encoder, Interpreter, and Decoder within overlapping Fields of Experience.',
    elements: [
      {
        id: 'party-a',
        label: 'Participant A (Enc / Int / Dec)',
        role: 'Encodes a message, interprets incoming feedback, and decodes replies continuously.',
        example: 'Teacher speaking in class while reading student facial cues.'
      },
      {
        id: 'field-exp',
        label: 'Field of Experience',
        role: 'Shared background of language, culture, education, and life experience enabling mutual understanding.',
        example: 'Both speakers understanding Urdu idioms or medical terms.'
      },
      {
        id: 'message-out',
        label: 'Encoded Message',
        role: 'Words, gestures, or symbols sent from Participant A to B inside a social context.',
        example: 'Shouting "Fire!" on a rifle range vs. inside a crowded theater.'
      },
      {
        id: 'party-b',
        label: 'Participant B (Dec / Int / Enc)',
        role: 'Decodes A’s message, interprets meaning using their field of experience, and encodes feedback.',
        example: 'Students nodding, frowning, or asking a clarifying question.'
      },
      {
        id: 'feedback-loop',
        label: 'Circular Feedback Loop',
        role: 'Direct (face-to-face), moderately direct (squirming, scratching head), or indirect (sales/votes).',
        example: 'Audience applause or next-semester course enrollment numbers.'
      }
    ],
    strengths: [
      'Introduces Field of Experience / frame of reference — explains why identical messages get different meanings.',
      'Captures dynamic two-way Feedback (direct, moderately direct, and indirect).',
      'Recognizes Context as decisive for meaning (the "Fire!" rifle range vs. theater example).'
    ],
    limitations: [
      'Restricted to bilateral (two-party) communication; does not model multi-source mass communication.',
      'Assumes equal communication power/capacity between participants.'
    ],
    examTip:
      'Heavy Fall 2026 favourite! Be ready to explain its 3 strong points (Field of Experience, Feedback, Context), its 1 drawback (bilateral only), and the 3 levels of feedback.'
  },
  {
    id: 'berlo-smcr',
    name: 'Berlo’s SMCR Model',
    proponents: 'David K. Berlo',
    year: '1960',
    lessonId: 5,
    handoutPage: 'pp. 19–20',
    directionality: 'Dyadic Factor Model',
    summary:
      'Focuses on the Source–Message–Channel–Receiver dyad, detailing five internal factors shaping Source & Receiver fidelity and linking Channel to the five human senses.',
    elements: [
      {
        id: 'source',
        label: 'Source (S)',
        role: 'Shaped by 5 factors: Communication Skills, Attitudes, Knowledge, Social System, Culture.',
        example: 'Experienced professor adapting a lecture to first-year students.'
      },
      {
        id: 'message',
        label: 'Message (M)',
        role: 'Composed of Elements, Structure, Content, Treatment, and Code.',
        example: 'Formal editorial written in English using evidence and structured paragraphs.'
      },
      {
        id: 'channel',
        label: 'Channel (C)',
        role: 'The five human sensory pathways: Seeing, Hearing, Touching, Smelling, Tasting.',
        example: 'Hearing a radio broadcast or seeing a printed newspaper photograph.'
      },
      {
        id: 'receiver',
        label: 'Receiver (R)',
        role: 'Governed by the same 5 factors as Source: Comm Skills, Attitudes, Knowledge, Social System, Culture.',
        example: 'Reader interpreting news according to cultural background and literacy.'
      }
    ],
    strengths: [
      'Details 5 Verbal Communication Skills: Encoding (speaking, writing), Decoding (listening, reading), and Thought/Reasoning (crucial to both).',
      'Connects psychological, cultural, and social factors directly to communication fidelity.',
      'Links Message structure/treatment and sensory Channels cleanly.'
    ],
    limitations: [
      'Still fundamentally linear/dyadic: omits an explicit feedback loop in the core diagram.',
      'Does not visually account for physical or semantic noise as separate components.'
    ],
    examTip:
      'Remember the exact 5 Verbal Skills (Speaking, Writing, Listening, Reading, and Thought/Reasoning—which is crucial to both encoding and decoding) and the 5 sensory Channels.'
  }
];
