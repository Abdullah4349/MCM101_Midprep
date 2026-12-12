import { StudyPlanTrack } from '../types';

export interface StudyPlanDay {
  id: string;
  dayLabel: string;
  title: string;
  lessonIds: number[];
  focusSummary: string;
  practiceTarget: string;
}

export const STUDY_PLANS: Record<
  StudyPlanTrack,
  { label: string; subtitle: string; days: StudyPlanDay[] }
> = {
  cram_3day: {
    label: '3-Day Rapid Cram',
    subtitle: 'High-priority Fall 2026 targets across Lessons 1–18 before your exam.',
    days: [
      {
        id: 'cram-d1',
        dayLabel: 'Day 1',
        title: 'Foundations, Models & Noise (L1–L6)',
        lessonIds: [1, 2, 3, 4, 5, 6],
        focusSummary:
          'COMMUNIS, L.A. Times 1962 (40%), Shannon–Weaver & Schramm–Osgood drawbacks, Physical Noise, Entropy, Berlo 5 skills, ~90% Non-Verbal.',
        practiceTarget: 'Fall 2026 Reported Drill + Models Lab'
      },
      {
        id: 'cram-d2',
        dayLabel: 'Day 2',
        title: 'Message Barriers, Culture & Stereotyping (L7–L12)',
        lessonIds: [7, 8, 9, 10, 11, 12],
        focusSummary:
          'Voice Accentuation, Conflict Solutions, Relaxation, Social Growth, Enculturation vs. Acculturation, Polarization vs. Indiscrimination, Stereotyping.',
        practiceTarget: 'Past-Paper Trap Fixer (16 Discrepancy MCQs)'
      },
      {
        id: 'cram-d3',
        dayLabel: 'Day 3',
        title: 'Print History, Telecom, Press Laws & Full VU Mock (L13–L18)',
        lessonIds: [13, 14, 15, 16, 17, 18],
        focusSummary:
          'Monastic manuscripts (7th–13th c.), Civil War telegraph, Telex, Newspaper features, Article 19, India RTI, IFJ Ethics, Lithography & DTP.',
        practiceTarget: 'Full 38-Mark / 60-Min VU Official Pattern Mock Exam'
      }
    ]
  },
  standard_7day: {
    label: '7-Day Balanced Midterm Plan',
    subtitle: 'Steady daily mastery of Lessons 1–18 with revision & timed mocks.',
    days: [
      {
        id: 'std-d1',
        dayLabel: 'Day 1',
        title: 'Communication Roots & Early Print (L1–L3)',
        lessonIds: [1, 2, 3],
        focusSummary: 'Tree bark, 3 fields, Diamond Sutra (868), Gutenberg oil ink, L.A. Times 1962, newspaper income.',
        practiceTarget: 'Lessons 1–3 MCQs & 2 Short Qs'
      },
      {
        id: 'std-d2',
        dayLabel: 'Day 2',
        title: 'Models, Feedback, Noise & Types (L4–L6)',
        lessonIds: [4, 5, 6],
        focusSummary: 'Shannon–Weaver, Lasswell, Schramm–Osgood, Berlo SMCR, 3 Model Limitations, Entropy, Checkerboard.',
        practiceTarget: 'Interactive Models Lab + L4–L6 MCQs'
      },
      {
        id: 'std-d3',
        dayLabel: 'Day 3',
        title: 'Message Sensitivity & Social Effects (L7–L9)',
        lessonIds: [7, 8, 9],
        focusSummary: 'Written Confusion, Voice Accentuation, Conflict Solutions, Propaganda vs. Ads, Relaxation & Social Growth.',
        practiceTarget: 'L7–L9 Subjective Rubric Drill'
      },
      {
        id: 'std-d4',
        dayLabel: 'Day 4',
        title: 'Culture, Language Flaws & Stereotypes (L10–L12)',
        lessonIds: [10, 11, 12],
        focusSummary: 'Enculturation/Acculturation/Shock, Polarization/Labeling/Indiscrimination, Stereotype Groups & Islam.',
        practiceTarget: 'Very High Expected Qs Filter'
      },
      {
        id: 'std-d5',
        dayLabel: 'Day 5',
        title: 'Books, South Asia Press & Telecom (L13–L15)',
        lessonIds: [13, 14, 15],
        focusSummary: 'Book of Kells/Durrow, Bengal Gazette (1780), Urdu press firsts, Civil War telegraph, Telephone, Telex.',
        practiceTarget: 'Timeline Mastery + L13–L15 MCQs'
      },
      {
        id: 'std-d6',
        dayLabel: 'Day 6',
        title: 'Print Media, Laws, Ethics & Litho/DTP (L16–L18)',
        lessonIds: [16, 17, 18],
        focusSummary: 'Newspaper features, Wood pulp, Article 19, India RTI, IFJ Code, Lithography, Offset, Desktop Publishing.',
        practiceTarget: 'Flashcards Review + L16–L18 Long Qs'
      },
      {
        id: 'std-d7',
        dayLabel: 'Day 7',
        title: 'Final Mock & Wrong-Answer Clearance',
        lessonIds: [1, 4, 5, 10, 15, 17, 18],
        focusSummary: 'Clear any Weak-Topic flags and verify all 27-MCQ / 2-of-3 Subjective timing.',
        practiceTarget: '2 Full 38-Mark VU Official Mock Exams'
      }
    ]
  },
  deep_14day: {
    label: '14-Day Thorough Mastery',
    subtitle: '1–2 lessons per day with complete flashcard & rubric retention.',
    days: [
      { id: 'deep-d1', dayLabel: 'Day 1', title: 'Lessons 1–2: Overview & Printing Origins', lessonIds: [1, 2], focusSummary: 'COMMUNIS, 8 needs, 3 fields, Diamond Sutra, Bi Sheng, Gutenberg.', practiceTarget: 'L1–L2 MCQs & Flashcards' },
      { id: 'deep-d2', dayLabel: 'Day 2', title: 'Lesson 3: Printing to Computer & Radio/TV', lessonIds: [3], focusSummary: 'Daily Courant, Linotype, L.A. Times 1962 (40%), WEAF, BBC, PTV 1964.', practiceTarget: 'L3 Short Qs' },
      { id: 'deep-d3', dayLabel: 'Day 3', title: 'Lesson 4: Elements, Noise & Early Models', lessonIds: [4], focusSummary: '7 Elements, Feedback, Shannon–Weaver drawbacks, Physical vs Semantic noise, Lasswell.', practiceTarget: '5 Classroom Noise Examples' },
      { id: 'deep-d4', dayLabel: 'Day 4', title: 'Lesson 5: Schramm–Osgood, Entropy & Berlo', lessonIds: [5], focusSummary: '3 Limitations, Field of Experience, Two-headed coin, Checkerboard 6 vs 63, SMCR.', practiceTarget: 'Models Lab Walkthrough' },
      { id: 'deep-d5', dayLabel: 'Day 5', title: 'Lessons 6–7: Types, Forms & Verbal Barriers', lessonIds: [6, 7], focusSummary: '90% non-verbal, Mass vs Organizational, Linguistic barrier, Written confusion, Voice accentuation.', practiceTarget: 'L6–L7 Drills' },
      { id: 'deep-d6', dayLabel: 'Day 6', title: 'Lessons 8–9: Conflicts & Effects', lessonIds: [8, 9], focusSummary: 'Standard language, Brevity, Ethics, Propaganda vs Ads, Relaxation & Social Growth.', practiceTarget: 'L8–L9 Long Qs' },
      { id: 'deep-d7', dayLabel: 'Day 7', title: 'Mid-Point Review (Lessons 1–9)', lessonIds: [1, 4, 5, 7, 9], focusSummary: 'Consolidate first half with timed 27-MCQ drill.', practiceTarget: 'Important MCQ Test' },
      { id: 'deep-d8', dayLabel: 'Day 8', title: 'Lesson 10: Communication & Culture', lessonIds: [10], focusSummary: 'Enculturation vs Acculturation vs Cultural Shock, Indonesia vs US eye contact.', practiceTarget: 'L10 Long Q Rubric' },
      { id: 'deep-d9', dayLabel: 'Day 9', title: 'Lessons 11–12: Language Flaws & Stereotyping', lessonIds: [11, 12], focusSummary: 'Polarization, Labeling, Static meanings, Indiscrimination, 8 stereotype groups, Islam.', practiceTarget: 'Trap Fixer Drill' },
      { id: 'deep-d10', dayLabel: 'Day 10', title: 'Lessons 13–14: Book Eras & Subcontinent Press', lessonIds: [13, 14], focusSummary: '7th–13th c. manuscripts, Book of Kells/Durrow, Bengal Gazette 1780, Urdu press firsts.', practiceTarget: 'Timeline Quiz' },
      { id: 'deep-d11', dayLabel: 'Day 11', title: 'Lesson 15: Telegraph, Telex & Telephone', lessonIds: [15], focusSummary: 'Wheatstone, Civil War troop deployment, Bell 1876, Telephone milestones, Telex 45.5 bps.', practiceTarget: 'L15 Long & Short Qs' },
      { id: 'deep-d12', dayLabel: 'Day 12', title: 'Lesson 16: Newspapers, Magazines & Books', lessonIds: [16], focusSummary: 'General & Specific newspaper features, Koenig 1814, Magazines never daily, Wood pulp.', practiceTarget: 'L16 Drills' },
      { id: 'deep-d13', dayLabel: 'Day 13', title: 'Lessons 17–18: Press Laws, Ethics & Print Tech', lessonIds: [17, 18], focusSummary: 'Article 19, India RTI 30d/48h, PK FOIA 21d, IFJ Code, Lithography, Offset, DTP.', practiceTarget: 'Fall 2026 Subjective Pack' },
      { id: 'deep-d14', dayLabel: 'Day 14', title: 'Full Official 38-Mark VU Simulation', lessonIds: [3, 4, 5, 9, 10, 17, 18], focusSummary: 'Simulate 27 MCQs (Best 22) + 2/3 Short (3m) + 2/3 Long (5m) in 60 minutes.', practiceTarget: 'Official VU Mock Exam' }
    ]
  }
};
