// Auto-generated from verified MAH MBA CET (2017–2026) vocabulary PYQ audit.
// Strictly excludes CAT, XAT, CMAT, SNAP, NMAT, SSC, banking, and generic lists.
// Existing PrepAtlas pattern-original questions are kept strictly separate via pyqStatus.

export type PyqStatus = 'verified-pyq' | 'quarantined' | 'pattern-original';
export type VocabPriority = 'P1' | 'P2' | 'P3' | 'P4';

export interface CetPyqEntry {
  id: string;
  skill: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  prompt: string;
  term: string;
  answer: string;
  options: string[];
  hintTitle: string;
  hintBody: string;
  example: string;
  typeAnswerAllowed?: boolean;
  pyqStatus: PyqStatus;
  verificationStatus: string;
  priority: VocabPriority;
  questionCategory: string;
  year: number | null;
  slot: string;
  questionNumber: string;
  sourceUrl: string;
  repetitionCount: number;
  uniquePaperCount: number;
  wordFamily: string;
  conflictNote?: string;
}

export interface CetPyqWordSummary {
  word: string;
  occurrences: number;
  papers: string[];
  years: number[];
  priority: VocabPriority;
  wordFamily: string;
}

export const CET_PYQ_ITEMS: CetPyqEntry[] = [
  {
    "id": "cet-pyq-001",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option that is the closest synonym of: IMMINENT",
    "term": "IMMINENT",
    "answer": "Likely to occur soon",
    "options": [
      "Delayed",
      "Pending",
      "Likely to occur soon",
      "Avoidable",
      "Uncertain"
    ],
    "hintTitle": "Synonyms · 2026 Slot 1 (Q186)",
    "hintBody": "Pending means awaiting action and can last indefinitely; imminent means likely to occur very soon.",
    "example": "Target: IMMINENT → Likely to occur soon (2026 Slot 1)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 1",
    "questionNumber": "Q186",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "imminent"
  },
  {
    "id": "cet-pyq-002",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option that is the closest synonym of: SYCOPHANT",
    "term": "SYCOPHANT",
    "answer": "Flatterer",
    "options": [
      "Critic",
      "Flatterer",
      "Rebel",
      "Enemy",
      "Leader"
    ],
    "hintTitle": "Synonyms · 2026 Slot 1 (Q187)",
    "hintBody": "A sycophant seeks favour through flattery.",
    "example": "Target: SYCOPHANT → Flatterer (2026 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 1",
    "questionNumber": "Q187",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "sycophant"
  },
  {
    "id": "cet-pyq-003",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option that is the closest synonym of: EPHEMERAL",
    "term": "EPHEMERAL",
    "answer": "Short-lived",
    "options": [
      "Permanent",
      "Lasting",
      "Short-lived",
      "Eternal",
      "Bountiful"
    ],
    "hintTitle": "Synonyms · 2026 Slot 1 (Q188)",
    "hintBody": "An ephemeral bloom lasts only briefly; short-lived preserves the time span.",
    "example": "Target: EPHEMERAL → Short-lived (2026 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 1",
    "questionNumber": "Q188",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ephemeral"
  },
  {
    "id": "cet-pyq-004",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the pair in which the first word is a synonym and the second word is an antonym of INITIAL (occurring at the beginning).",
    "term": "INITIAL",
    "answer": "first–final",
    "options": [
      "fundamental–major",
      "personal–unique",
      "foremost–lone",
      "leading–solitary",
      "first–final"
    ],
    "hintTitle": "Synonyms · 2026 Slot 1 (Q189)",
    "hintBody": "Initial means first (synonym) and contrasts with final (antonym).",
    "example": "Target: INITIAL → first–final (2026 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 1",
    "questionNumber": "Q189",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "initial"
  },
  {
    "id": "cet-pyq-005",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the option that is the closest antonym of: SOPORIFIC",
    "term": "SOPORIFIC",
    "answer": "Stimulating",
    "options": [
      "Sleep-inducing",
      "Boring",
      "Stimulating",
      "Dull",
      "Monotonous"
    ],
    "hintTitle": "Antonyms · 2026 Slot 1 (Q190)",
    "hintBody": "Soporific means sleep-inducing; its antonym is stimulating.",
    "example": "Target: SOPORIFIC → Stimulating (2026 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 1",
    "questionNumber": "Q190",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "soporific"
  },
  {
    "id": "cet-pyq-006",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word that is closest in meaning to: CONVALESCENT",
    "term": "CONVALESCENT",
    "answer": "Healing",
    "options": [
      "Convergent",
      "Pertinent",
      "Healing",
      "Acute",
      "Blend"
    ],
    "hintTitle": "Synonyms · 2026 Slot 2 (Q177)",
    "hintBody": "A convalescent person is recovering from illness; healing is the closest choice.",
    "example": "Target: CONVALESCENT → Healing (2026 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 2",
    "questionNumber": "Q177",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "convalescent"
  },
  {
    "id": "cet-pyq-007",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word that is closest in meaning to: RUMBUSTIOUS",
    "term": "RUMBUSTIOUS",
    "answer": "Boisterous",
    "options": [
      "Antithesis",
      "Slow",
      "Playful",
      "Boisterous",
      "Cheerful"
    ],
    "hintTitle": "Synonyms · 2026 Slot 2 (Q178)",
    "hintBody": "Rumbustious describes noisy, energetic behaviour; boisterous is the closest match.",
    "example": "Target: RUMBUSTIOUS → Boisterous (2026 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 2",
    "questionNumber": "Q178",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "rumbusti"
  },
  {
    "id": "cet-pyq-008",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word that is closest in meaning to: DEBILITATE",
    "term": "DEBILITATE",
    "answer": "Weaken",
    "options": [
      "Debate",
      "Disperse",
      "Meditate",
      "Anticipate",
      "Weaken"
    ],
    "hintTitle": "Synonyms · 2026 Slot 2 (Q179)",
    "hintBody": "Link debilitate with debility (weakness); the verb means to weaken.",
    "example": "Target: DEBILITATE → Weaken (2026 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 2",
    "questionNumber": "Q179",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "debilitate"
  },
  {
    "id": "cet-pyq-009",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word that is opposite in meaning to: DISMAL",
    "term": "DISMAL",
    "answer": "Cheerful",
    "options": [
      "Despair",
      "Cheerful",
      "Trivial",
      "Ordinary",
      "Smiling"
    ],
    "hintTitle": "Antonyms · 2026 Slot 2 (Q180)",
    "hintBody": "Dismal describes a gloomy mood; cheerful reverses that mood.",
    "example": "Target: DISMAL → Cheerful (2026 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 2",
    "questionNumber": "Q180",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "dismal"
  },
  {
    "id": "cet-pyq-010",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word that is opposite in meaning to: PLIABLE",
    "term": "PLIABLE",
    "answer": "Rigid",
    "options": [
      "Convenient",
      "Easy",
      "Brittle",
      "Arrogant",
      "Rigid"
    ],
    "hintTitle": "Antonyms · 2026 Slot 2 (Q181)",
    "hintBody": "Pliable means bends easily; rigid is the direct opposite.",
    "example": "Target: PLIABLE → Rigid (2026 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 2",
    "questionNumber": "Q181",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pliable"
  },
  {
    "id": "cet-pyq-011",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option closest in meaning to 'Stipulation'.",
    "term": "Stipulation",
    "answer": "requirement",
    "options": [
      "imitation",
      "signal",
      "excitement",
      "requirement",
      "dislike"
    ],
    "hintTitle": "Synonyms · 2026 Slot 3 (Q186)",
    "hintBody": "A stipulation is a condition laid down; requirement captures it.",
    "example": "Target: Stipulation → requirement (2026 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 3",
    "questionNumber": "Q186",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "stipul"
  },
  {
    "id": "cet-pyq-012",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option closest in meaning to 'Eloquent'.",
    "term": "Eloquent",
    "answer": "articulate",
    "options": [
      "elusive",
      "articulate",
      "best",
      "meaningful",
      "mantle"
    ],
    "hintTitle": "Synonyms · 2026 Slot 3 (Q187)",
    "hintBody": "Eloquent describes expressing ideas effectively; articulate captures that ability.",
    "example": "Target: Eloquent → articulate (2026 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 3",
    "questionNumber": "Q187",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "eloquent"
  },
  {
    "id": "cet-pyq-013",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option closest in meaning to 'Defendant'.",
    "term": "Defendant",
    "answer": "accused",
    "options": [
      "accused",
      "appellant",
      "arrogant",
      "defoliant",
      "pill"
    ],
    "hintTitle": "Synonyms · 2026 Slot 3 (Q188)",
    "hintBody": "A defendant defends a case; accused is the closest choice in a criminal proceeding.",
    "example": "Target: Defendant → accused (2026 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 3",
    "questionNumber": "Q188",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "defendant"
  },
  {
    "id": "cet-pyq-014",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the option closest in meaning to 'Abase'.",
    "term": "Abase",
    "answer": "degrade",
    "options": [
      "adjourn",
      "degrade",
      "humble",
      "pacify",
      "tablet"
    ],
    "hintTitle": "Synonyms · 2026 Slot 3 (Q189)",
    "hintBody": "Abase means degrade or lower in esteem/dignity.",
    "example": "Target: Abase → degrade (2026 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 3",
    "questionNumber": "Q189",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "abase",
    "conflictNote": "Note: 'humble' also appears as a near-synonym in options."
  },
  {
    "id": "cet-pyq-015",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the option closest in meaning to 'Aplomb'.",
    "term": "Aplomb",
    "answer": "composure",
    "options": [
      "composure",
      "ribald",
      "repose",
      "concern",
      "cast away"
    ],
    "hintTitle": "Synonyms · 2026 Slot 3 (Q190)",
    "hintBody": "Aplomb is self-confidence or composure under pressure.",
    "example": "Target: Aplomb → composure (2026 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 3",
    "questionNumber": "Q190",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "aplomb"
  },
  {
    "id": "cet-pyq-016",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: DERIDE",
    "term": "DERIDE",
    "answer": "Jeer",
    "options": [
      "Stimulate",
      "Comfort",
      "Jeer",
      "Inspire",
      "Praise"
    ],
    "hintTitle": "Synonyms · 2026 Slot 4 (Q151)",
    "hintBody": "Deride means to ridicule or mock; jeer is the closest synonym.",
    "example": "Target: DERIDE → Jeer (2026 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 4",
    "questionNumber": "Q151",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "deride"
  },
  {
    "id": "cet-pyq-017",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: GARRULOUS",
    "term": "GARRULOUS",
    "answer": "Talkative",
    "options": [
      "Guttural",
      "Throaty",
      "Concise",
      "Talkative",
      "Taciturn"
    ],
    "hintTitle": "Synonyms · 2026 Slot 4 (Q152)",
    "hintBody": "Garrulous means excessively talkative; taciturn is the opposite.",
    "example": "Target: GARRULOUS → Talkative (2026 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 4",
    "questionNumber": "Q152",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "garrul"
  },
  {
    "id": "cet-pyq-018",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: BEMOAN",
    "term": "BEMOAN",
    "answer": "Lament",
    "options": [
      "Lament",
      "Soothe",
      "Denounce",
      "Loathe",
      "Ghoul"
    ],
    "hintTitle": "Synonyms · 2026 Slot 4 (Q153)",
    "hintBody": "Bemoan means to express grief or sorrow over something; lament fits directly.",
    "example": "Target: BEMOAN → Lament (2026 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 4",
    "questionNumber": "Q153",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "bemoan"
  },
  {
    "id": "cet-pyq-019",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: VAGRANT",
    "term": "VAGRANT",
    "answer": "Settled",
    "options": [
      "Vagabond",
      "Biased",
      "Settled",
      "Tramp",
      "Wayfarer"
    ],
    "hintTitle": "Antonyms · 2026 Slot 4 (Q154)",
    "hintBody": "A vagrant wanders without a settled home or job; settled is the opposite.",
    "example": "Target: VAGRANT → Settled (2026 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 4",
    "questionNumber": "Q154",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "vagrant"
  },
  {
    "id": "cet-pyq-020",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: HAUGHTY",
    "term": "HAUGHTY",
    "answer": "Humble",
    "options": [
      "Pitiable",
      "Scared",
      "Humble",
      "Cowardly",
      "Insolent"
    ],
    "hintTitle": "Antonyms · 2026 Slot 4 (Q155)",
    "hintBody": "Haughty means arrogantly proud; humble reverses pride.",
    "example": "Target: HAUGHTY → Humble (2026 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 4",
    "questionNumber": "Q155",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "haughty"
  },
  {
    "id": "cet-pyq-021",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the most appropriate synonym for: LUDICROUS",
    "term": "LUDICROUS",
    "answer": "Absurd",
    "options": [
      "Apprise",
      "Gruesome",
      "Absurd",
      "Outstanding",
      "Circumspect"
    ],
    "hintTitle": "Synonyms · 2026 Slot 5 (Q171)",
    "hintBody": "Ludicrous means ridiculous or absurd enough to provoke laughter.",
    "example": "Target: LUDICROUS → Absurd (2026 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 5",
    "questionNumber": "Q171",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ludicr"
  },
  {
    "id": "cet-pyq-022",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Select the most appropriate synonym for: VITUPERATIVE",
    "term": "VITUPERATIVE",
    "answer": "Insolent",
    "options": [
      "Devious",
      "Absudity",
      "Insolent",
      "Dynamic",
      "Clamorous"
    ],
    "hintTitle": "Synonyms · 2026 Slot 5 (Q172)",
    "hintBody": "Vituperative means harshly abusive; insolent is the nearest available option in this set.",
    "example": "Target: VITUPERATIVE → Insolent (2026 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 5",
    "questionNumber": "Q172",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "vituperat-"
  },
  {
    "id": "cet-pyq-023",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Find the word which is opposite to: PAUCITY",
    "term": "PAUCITY",
    "answer": "Surfeit",
    "options": [
      "Dearth",
      "Insufficient",
      "Surfeit",
      "Want",
      "Vague"
    ],
    "hintTitle": "Antonyms · 2026 Slot 5 (Q173)",
    "hintBody": "Paucity means scarcity or insufficiency; surfeit means excess.",
    "example": "Target: PAUCITY → Surfeit (2026 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 5",
    "questionNumber": "Q173",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pauc"
  },
  {
    "id": "cet-pyq-024",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Find the word which is opposite to: PECULIAR",
    "term": "PECULIAR",
    "answer": "Normal",
    "options": [
      "Strange",
      "Uncanny",
      "Normal",
      "Dubious",
      "Anomalous"
    ],
    "hintTitle": "Antonyms · 2026 Slot 5 (Q174)",
    "hintBody": "Peculiar means strange or unusual; normal is the opposite.",
    "example": "Target: PECULIAR → Normal (2026 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 5",
    "questionNumber": "Q174",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "peculiar"
  },
  {
    "id": "cet-pyq-025",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Find the word which is opposite to: DEVOID",
    "term": "DEVOID",
    "answer": "Complete",
    "options": [
      "Without",
      "Complete",
      "Sans",
      "Lacking",
      "Void"
    ],
    "hintTitle": "Antonyms · 2026 Slot 5 (Q175)",
    "hintBody": "Devoid means completely lacking; complete is the closest listed contrast.",
    "example": "Target: DEVOID → Complete (2026 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 5",
    "questionNumber": "Q175",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "devoid"
  },
  {
    "id": "cet-pyq-026",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly similar in meaning to: FOSTERING",
    "term": "FOSTERING",
    "answer": "Nurturing",
    "options": [
      "Safeguarding",
      "Neglecting",
      "Ignoring",
      "Nurturing",
      "Destroying"
    ],
    "hintTitle": "Synonyms · 2026 Slot 6 (Q171)",
    "hintBody": "Fostering growth means actively nurturing it.",
    "example": "Target: FOSTERING → Nurturing (2026 Slot 6)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 6",
    "questionNumber": "Q171",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "foster"
  },
  {
    "id": "cet-pyq-027",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly similar in meaning to: MASSIVE",
    "term": "MASSIVE",
    "answer": "Huge",
    "options": [
      "Lump sum",
      "Strong",
      "Little",
      "Gaping",
      "Huge"
    ],
    "hintTitle": "Synonyms · 2026 Slot 6 (Q172)",
    "hintBody": "Massive refers to great size; huge matches it directly.",
    "example": "Target: MASSIVE → Huge (2026 Slot 6)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2026,
    "slot": "Slot 6",
    "questionNumber": "Q172",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "mass"
  },
  {
    "id": "cet-pyq-028",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: EXODUS",
    "term": "EXODUS",
    "answer": "ENTRY",
    "options": [
      "INVASION",
      "ENTRY",
      "EMIGRATION",
      "EXPULSION",
      "DEPARTURE"
    ],
    "hintTitle": "Antonyms · 2026 Slot 6 (Q173)",
    "hintBody": "Ex- signals outward movement in exodus; entry reverses the direction.",
    "example": "Target: EXODUS → ENTRY (2026 Slot 6)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 6",
    "questionNumber": "Q173",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "exodus"
  },
  {
    "id": "cet-pyq-029",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the option most nearly opposite in meaning to: MALLEABLE",
    "term": "MALLEABLE",
    "answer": "Rigid",
    "options": [
      "Adaptable",
      "Flexible",
      "Rigid",
      "Plastic",
      "Pliable"
    ],
    "hintTitle": "Antonyms · 2026 Slot 6 (Q174)",
    "hintBody": "Malleable means able to be shaped or bent; rigid is the opposite.",
    "example": "Target: MALLEABLE → Rigid (2026 Slot 6)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 6",
    "questionNumber": "Q174",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "malleable"
  },
  {
    "id": "cet-pyq-030",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the option most nearly opposite in meaning to: VORACIOUS",
    "term": "VORACIOUS",
    "answer": "Moderate",
    "options": [
      "Greedy",
      "Insatiable",
      "Moderate",
      "Ravenous",
      "Gluttonous"
    ],
    "hintTitle": "Antonyms · 2026 Slot 6 (Q175)",
    "hintBody": "Voracious means wanting or devouring great quantities; moderate is the opposite.",
    "example": "Target: VORACIOUS → Moderate (2026 Slot 6)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2026,
    "slot": "Slot 6",
    "questionNumber": "Q175",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "voraci"
  },
  {
    "id": "cet-pyq-031",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which is opposite in meaning to: INTREPID",
    "term": "INTREPID",
    "answer": "Cowardly",
    "options": [
      "Amiable",
      "Fiendish",
      "Cowardly",
      "Tranquil",
      "Tepid"
    ],
    "hintTitle": "Antonyms · 2025 Slot 1 (Q165)",
    "hintBody": "Intrepid means fearless and bold; cowardly is the opposite.",
    "example": "Target: INTREPID → Cowardly (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q165",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "intrepi"
  },
  {
    "id": "cet-pyq-032",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the option most nearly opposite in meaning to: FIENDISH",
    "term": "FIENDISH",
    "answer": "Sympathetic",
    "options": [
      "Bashful",
      "Callous",
      "Complacent",
      "Sympathetic",
      "Incomplete"
    ],
    "hintTitle": "Antonyms · 2025 Slot 1 (Q185)",
    "hintBody": "Fiendish means devilishly cruel; sympathetic is the opposite.",
    "example": "Target: FIENDISH → Sympathetic (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q185",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "fiendish"
  },
  {
    "id": "cet-pyq-033",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which best expresses the meaning of: ELEGIAC",
    "term": "ELEGIAC",
    "answer": "Mournful",
    "options": [
      "Peaceful",
      "Mournful",
      "Confused",
      "Cheerful",
      "Restless"
    ],
    "hintTitle": "Synonyms · 2025 Slot 1 (Q186)",
    "hintBody": "Elegiac relates to an elegy (a lament for the dead), meaning mournful.",
    "example": "Target: ELEGIAC → Mournful (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q186",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "elegiac"
  },
  {
    "id": "cet-pyq-034",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the option most nearly opposite in meaning to: ACME",
    "term": "ACME",
    "answer": "Lowest point",
    "options": [
      "Condition of oily human skin",
      "Pimple",
      "Volcano",
      "Palatial",
      "Lowest point"
    ],
    "hintTitle": "Antonyms · 2025 Slot 1 (Q187)",
    "hintBody": "Acme means the highest point or peak; lowest point is its opposite.",
    "example": "Target: ACME → Lowest point (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q187",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "acme"
  },
  {
    "id": "cet-pyq-035",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which best expresses the meaning of: EMANCIPATE",
    "term": "EMANCIPATE",
    "answer": "Liberate",
    "options": [
      "Rigorous",
      "Healthy",
      "Royal",
      "Liberate",
      "Long rope"
    ],
    "hintTitle": "Synonyms · 2025 Slot 1 (Q188)",
    "hintBody": "Emancipate means to free someone from restraint or oppression; liberate is the synonym.",
    "example": "Target: EMANCIPATE → Liberate (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q188",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "emancipat-"
  },
  {
    "id": "cet-pyq-036",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the option most nearly opposite in meaning to: SANGUINE",
    "term": "SANGUINE",
    "answer": "Pessimistic",
    "options": [
      "Bellicose",
      "Red Skinned",
      "Pessimistic",
      "Gladiatorial",
      "Technical"
    ],
    "hintTitle": "Antonyms · 2025 Slot 1 (Q189)",
    "hintBody": "Sanguine means optimistic; pessimistic is its opposite.",
    "example": "Target: SANGUINE → Pessimistic (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q189",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "sanguine"
  },
  {
    "id": "cet-pyq-037",
    "skill": "contextual-vocabulary",
    "difficulty": "medium",
    "prompt": "Choose the option closest in meaning to WRENCH in: 'She had to wrench the handle free with a sudden, forceful pull.'",
    "term": "WRENCH",
    "answer": "Yank",
    "options": [
      "Fasten",
      "Yank",
      "Conceal",
      "Polish",
      "Balance"
    ],
    "hintTitle": "Contextual vocabulary · 2025 Slot 1 (Q190)",
    "hintBody": "Here wrench means pull forcibly; yank is the closest meaning.",
    "example": "Target: WRENCH → Yank (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Contextual vocabulary",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q190",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "wrench"
  },
  {
    "id": "cet-pyq-038",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which best expresses the meaning of: VITUPERATE",
    "term": "VITUPERATE",
    "answer": "Abuse",
    "options": [
      "Teach",
      "Warn",
      "Abuse",
      "Appreciate",
      "Hail"
    ],
    "hintTitle": "Synonyms · 2025 Slot 1 (Q194)",
    "hintBody": "Vituperate means to blame or insult in harsh, abusive language.",
    "example": "Target: VITUPERATE → Abuse (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q194",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "vituperat-"
  },
  {
    "id": "cet-pyq-039",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which best expresses the meaning of: CONTRITE",
    "term": "CONTRITE",
    "answer": "Penitent",
    "options": [
      "Penitent",
      "Bashful",
      "Joyful",
      "Remorseless",
      "Conniving"
    ],
    "hintTitle": "Synonyms · 2025 Slot 1 (Q195)",
    "hintBody": "Contrite describes someone remorseful or penitent.",
    "example": "Target: CONTRITE → Penitent (2025 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 1",
    "questionNumber": "Q195",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "contrite"
  },
  {
    "id": "cet-pyq-040",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the option which best expresses the meaning of: ELEGIAC",
    "term": "ELEGIAC",
    "answer": "Mournful",
    "options": [
      "Testing",
      "Mournful",
      "Peaceful",
      "Restless",
      "Confused"
    ],
    "hintTitle": "Synonyms · 2025 Slot 2 (Q171)",
    "hintBody": "Elegiac means expressing sorrow or lament, like an elegy; mournful.",
    "example": "Target: ELEGIAC → Mournful (2025 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q171",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "elegiac"
  },
  {
    "id": "cet-pyq-041",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Which of the following is most likely the antonym of: ATTENUATE",
    "term": "ATTENUATE",
    "answer": "Amplify",
    "options": [
      "Reduce",
      "Petiteness",
      "Pugnacious",
      "Miserable",
      "Amplify"
    ],
    "hintTitle": "Antonyms · 2025 Slot 2 (Q180)",
    "hintBody": "Attenuate means weaken or reduce in force; opposite is amplify.",
    "example": "Target: ATTENUATE → Amplify (2025 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q180",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "attenuate"
  },
  {
    "id": "cet-pyq-042",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Which of the following is most likely the antonym of: ENTENTE",
    "term": "ENTENTE",
    "answer": "Disagreement",
    "options": [
      "Sentence",
      "Decadent",
      "Identity",
      "Bequeath",
      "Disagreement"
    ],
    "hintTitle": "Antonyms · 2025 Slot 2 (Q181)",
    "hintBody": "Entente is a friendly understanding or agreement; opposite is disagreement.",
    "example": "Target: ENTENTE → Disagreement (2025 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q181",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "entente"
  },
  {
    "id": "cet-pyq-043",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Which of the following is most likely the antonym of: MARTINET",
    "term": "MARTINET",
    "answer": "A lenient disciplinarian",
    "options": [
      "Scullion",
      "Martian",
      "Scything",
      "Enviable",
      "A lenient disciplinarian"
    ],
    "hintTitle": "Antonyms · 2025 Slot 2 (Q182)",
    "hintBody": "A martinet enforces discipline rigidly; a lenient disciplinarian contrasts with that.",
    "example": "Target: MARTINET → A lenient disciplinarian (2025 Slot 2)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q182",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "martinet"
  },
  {
    "id": "cet-pyq-044",
    "skill": "contextual-vocabulary",
    "difficulty": "medium",
    "prompt": "Choose the word most nearly opposite in meaning to AMBIVALENT in: 'She was ambivalent about supporting the proposal, with mixed feelings both for and against it.'",
    "term": "AMBIVALENT",
    "answer": "Wholehearted",
    "options": [
      "Indifferent",
      "Wholehearted",
      "Conflicted",
      "Hesitant",
      "Uncertain"
    ],
    "hintTitle": "Contextual vocabulary · 2025 Slot 2 (Q199)",
    "hintBody": "Ambivalent means having mixed feelings; wholehearted means fully committed without reservation.",
    "example": "Target: AMBIVALENT → Wholehearted (2025 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Contextual vocabulary",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q199",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ambivalent"
  },
  {
    "id": "cet-pyq-045",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word closest in meaning to: TAXONOMY",
    "term": "TAXONOMY",
    "answer": "Classification",
    "options": [
      "Confusion",
      "Speculation",
      "Classification",
      "Translation",
      "Calculation"
    ],
    "hintTitle": "Synonyms · 2025 Slot 2 (Q200)",
    "hintBody": "Taxonomy is the system of classifying things into categories.",
    "example": "Target: TAXONOMY → Classification (2025 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 2",
    "questionNumber": "Q200",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "taxonomy"
  },
  {
    "id": "cet-pyq-046",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word closest in meaning to: DESECRATE",
    "term": "DESECRATE",
    "answer": "Defile",
    "options": [
      "Defile",
      "Protect",
      "Purify",
      "Honour",
      "Sanctify"
    ],
    "hintTitle": "Synonyms · 2025 Slot 3 (Q151)",
    "hintBody": "Desecrate means treat something sacred with disrespect; defile is the synonym.",
    "example": "Target: DESECRATE → Defile (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q151",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "desecrate"
  },
  {
    "id": "cet-pyq-047",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word closest in meaning to: CANTANKEROUS",
    "term": "CANTANKEROUS",
    "answer": "Quarrelsome",
    "options": [
      "Quarrelsome",
      "Cheerful",
      "Easygoing",
      "Pleasant",
      "Nice"
    ],
    "hintTitle": "Synonyms · 2025 Slot 3 (Q152)",
    "hintBody": "Cantankerous means bad-tempered and argumentative; quarrelsome.",
    "example": "Target: CANTANKEROUS → Quarrelsome (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q152",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "cantanker"
  },
  {
    "id": "cet-pyq-048",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: EXTOL",
    "term": "EXTOL",
    "answer": "Disparage",
    "options": [
      "loud",
      "Glorify",
      "Celebrate",
      "Disparage",
      "Eulogize"
    ],
    "hintTitle": "Antonyms · 2025 Slot 3 (Q156)",
    "hintBody": "Extol means praise highly; disparage means speak of as having little worth.",
    "example": "Target: EXTOL → Disparage (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q156",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "extol"
  },
  {
    "id": "cet-pyq-049",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: EXALT",
    "term": "EXALT",
    "answer": "Depreciate",
    "options": [
      "Simplify",
      "Depreciate",
      "Glorify",
      "Ennoble",
      "Appreciate"
    ],
    "hintTitle": "Antonyms · 2025 Slot 3 (Q157)",
    "hintBody": "Exalt means elevate or praise highly; depreciate (belittle) is the opposite.",
    "example": "Target: EXALT → Depreciate (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q157",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "exalt"
  },
  {
    "id": "cet-pyq-050",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: FORLORN",
    "term": "FORLORN",
    "answer": "Elated",
    "options": [
      "Desolate",
      "Sad",
      "Woebegone",
      "Elated",
      "Pitiable"
    ],
    "hintTitle": "Antonyms · 2025 Slot 3 (Q158)",
    "hintBody": "Forlorn means unhappy, lonely or abandoned; elated means extremely happy.",
    "example": "Target: FORLORN → Elated (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q158",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "forlorn"
  },
  {
    "id": "cet-pyq-051",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: ASTUTE",
    "term": "ASTUTE",
    "answer": "Foolish",
    "options": [
      "Cowardly",
      "Foolish",
      "Wicked",
      "Impolite",
      "Brilliant"
    ],
    "hintTitle": "Antonyms · 2025 Slot 3 (Q159)",
    "hintBody": "Astute means shrewd and perceptive; foolish is its opposite.",
    "example": "Target: ASTUTE → Foolish (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q159",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "astute"
  },
  {
    "id": "cet-pyq-052",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word most nearly opposite in meaning to: ACCLAMATION",
    "term": "ACCLAMATION",
    "answer": "Denunciation",
    "options": [
      "Denunciation",
      "Jubilation",
      "Plaudits",
      "Applause",
      "Honour"
    ],
    "hintTitle": "Antonyms · 2025 Slot 3 (Q160)",
    "hintBody": "Acclamation is enthusiastic public approval; denunciation is strong condemnation.",
    "example": "Target: ACCLAMATION → Denunciation (2025 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 3",
    "questionNumber": "Q160",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "acclam"
  },
  {
    "id": "cet-pyq-053",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Select the correct synonym of: Taciturnity",
    "term": "Taciturnity",
    "answer": "Reticence",
    "options": [
      "Reticence",
      "Strength",
      "Precious",
      "Courage",
      "Beauty"
    ],
    "hintTitle": "Synonyms · 2025 Slot 4 (Q161)",
    "hintBody": "Taciturnity means habitual reserve or unwillingness to speak; reticence.",
    "example": "Target: Taciturnity → Reticence (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q161",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "taciturn-"
  },
  {
    "id": "cet-pyq-054",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the correct synonym of: Attenuate",
    "term": "Attenuate",
    "answer": "Make Thin",
    "options": [
      "Repent",
      "Make Thin",
      "Force",
      "Divide",
      "Rule"
    ],
    "hintTitle": "Synonyms · 2025 Slot 4 (Q162)",
    "hintBody": "Attenuate means to make thin or weak, reducing in force.",
    "example": "Target: Attenuate → Make Thin (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q162",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "attenuate"
  },
  {
    "id": "cet-pyq-055",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the correct synonym of: Haughty",
    "term": "Haughty",
    "answer": "Imperious",
    "options": [
      "Cemetery",
      "Adamant",
      "Imperious",
      "Recover",
      "Deadly"
    ],
    "hintTitle": "Synonyms · 2025 Slot 4 (Q163)",
    "hintBody": "Haughty means arrogantly proud, looking down on others; imperious.",
    "example": "Target: Haughty → Imperious (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q163",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "haughty"
  },
  {
    "id": "cet-pyq-056",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the correct synonym of: Reprisal",
    "term": "Reprisal",
    "answer": "Retribution",
    "options": [
      "Indulgence",
      "Retribution",
      "Expanse",
      "Reluctance",
      "Cautious"
    ],
    "hintTitle": "Synonyms · 2025 Slot 4 (Q164)",
    "hintBody": "Reprisal means an act of retaliation; retribution matches it.",
    "example": "Target: Reprisal → Retribution (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q164",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "retribut-/repris-"
  },
  {
    "id": "cet-pyq-057",
    "skill": "contextual-vocabulary",
    "difficulty": "medium",
    "prompt": "Select the closest meaning of CONDESCENDED in: 'The manager condescended to explain the simplest task, speaking as though the staff were children.'",
    "term": "CONDESCENDED",
    "answer": "Adopted a patronising attitude",
    "options": [
      "Spoke mysteriously",
      "Laughed with delight",
      "Showed gratitude",
      "Adopted a patronising attitude",
      "Failed to understand"
    ],
    "hintTitle": "Contextual vocabulary · 2025 Slot 4 (Q165)",
    "hintBody": "The manager treats the staff as inferior; condescended means adopted a patronising attitude.",
    "example": "Target: CONDESCENDED → Adopted a patronising attitude (2025 Slot 4)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Contextual vocabulary",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q165",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "condescend"
  },
  {
    "id": "cet-pyq-058",
    "skill": "word-meanings",
    "difficulty": "easy",
    "prompt": "Choose the meaning of: AXIOM",
    "term": "AXIOM",
    "answer": "A statement accepted as a starting point for reasoning",
    "options": [
      "Scenic",
      "Flashy",
      "A statement accepted as a starting point for reasoning",
      "Subtle",
      "Dark"
    ],
    "hintTitle": "Word meanings · 2025 Slot 4 (Q166)",
    "hintBody": "An axiom is an established or self-evident statement accepted as a basis for reasoning.",
    "example": "Target: AXIOM → A statement accepted as a starting point for reasoning (2025 Slot 4)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q166",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "axiom"
  },
  {
    "id": "cet-pyq-059",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Select the correct antonym of: Repudiate",
    "term": "Repudiate",
    "answer": "Accept",
    "options": [
      "Accept",
      "Abandon",
      "Decline",
      "Modest",
      "Orient"
    ],
    "hintTitle": "Antonyms · 2025 Slot 4 (Q167)",
    "hintBody": "Repudiate means reject or refuse to accept; accept is its opposite.",
    "example": "Target: Repudiate → Accept (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q167",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "repudiate"
  },
  {
    "id": "cet-pyq-060",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the correct antonym of: Remonstrate",
    "term": "Remonstrate",
    "answer": "Endorse",
    "options": [
      "Dictate",
      "Neglect",
      "Endorse",
      "Strengthen",
      "Abandon"
    ],
    "hintTitle": "Antonyms · 2025 Slot 4 (Q168)",
    "hintBody": "Remonstrate means to protest or object forcefully; endorse is the opposite.",
    "example": "Target: Remonstrate → Endorse (2025 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 4",
    "questionNumber": "Q168",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "remonstrate"
  },
  {
    "id": "cet-pyq-061",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: MENDACIOUS",
    "term": "MENDACIOUS",
    "answer": "false",
    "options": [
      "truthful",
      "misleading",
      "harmful",
      "false",
      "sober"
    ],
    "hintTitle": "Synonyms · 2025 Slot 5 (Q181)",
    "hintBody": "Mendacious (Latin mendax, liar) means untruthful or false.",
    "example": "Target: MENDACIOUS → false (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q181",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "mendaci"
  },
  {
    "id": "cet-pyq-062",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: PERNICIOUS",
    "term": "PERNICIOUS",
    "answer": "baneful",
    "options": [
      "scientific",
      "baneful",
      "negative",
      "radical",
      "sturdy"
    ],
    "hintTitle": "Synonyms · 2025 Slot 5 (Q182)",
    "hintBody": "Pernicious means having a harmful or destructive effect; baneful.",
    "example": "Target: PERNICIOUS → baneful (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q182",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pernici"
  },
  {
    "id": "cet-pyq-063",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Pick out the nearest correct meaning or synonym of: RIGMAROLE",
    "term": "RIGMAROLE",
    "answer": "hokum",
    "options": [
      "cordon",
      "hokum",
      "apposite",
      "weary",
      "erudite"
    ],
    "hintTitle": "Synonyms · 2025 Slot 5 (Q183)",
    "hintBody": "Rigmarole can refer to lengthy nonsensical talk; hokum is closest.",
    "example": "Target: RIGMAROLE → hokum (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q183",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "rigmarole"
  },
  {
    "id": "cet-pyq-064",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: OSTRACIZED",
    "term": "OSTRACIZED",
    "answer": "Excluded",
    "options": [
      "Initiate",
      "Summarized",
      "Dispelled",
      "Command",
      "Excluded"
    ],
    "hintTitle": "Synonyms · 2025 Slot 5 (Q184)",
    "hintBody": "Ostracized means excluded or shunned by a group.",
    "example": "Target: OSTRACIZED → Excluded (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q184",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ostracis-"
  },
  {
    "id": "cet-pyq-065",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: BUOYANT",
    "term": "BUOYANT",
    "answer": "optimistic",
    "options": [
      "optimistic",
      "tired",
      "empire",
      "anxious",
      "sturdy"
    ],
    "hintTitle": "Synonyms · 2025 Slot 5 (Q185)",
    "hintBody": "Buoyant figuratively means cheerful and optimistic.",
    "example": "Target: BUOYANT → optimistic (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q185",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "buoyant"
  },
  {
    "id": "cet-pyq-066",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym for: RETRIBUTION",
    "term": "RETRIBUTION",
    "answer": "Forgiveness",
    "options": [
      "Forgiveness",
      "grudge",
      "contempt",
      "pretend",
      "compensation"
    ],
    "hintTitle": "Antonyms · 2025 Slot 5 (Q186)",
    "hintBody": "Retribution is punishment inflicted as vengeance; forgiveness is the opposite.",
    "example": "Target: RETRIBUTION → Forgiveness (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q186",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "retribut-/repris-"
  },
  {
    "id": "cet-pyq-067",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym for: ABOMINATE",
    "term": "ABOMINATE",
    "answer": "Love",
    "options": [
      "Love",
      "respect",
      "control",
      "let go",
      "despise"
    ],
    "hintTitle": "Antonyms · 2025 Slot 5 (Q187)",
    "hintBody": "Abominate means to detest or loathe; love is the opposite.",
    "example": "Target: ABOMINATE → Love (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q187",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "abominate"
  },
  {
    "id": "cet-pyq-068",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym for: SANGUINE",
    "term": "SANGUINE",
    "answer": "gloomy",
    "options": [
      "bloody",
      "thin",
      "optimistic",
      "gloomy",
      "dangerous"
    ],
    "hintTitle": "Antonyms · 2025 Slot 5 (Q188)",
    "hintBody": "Sanguine means optimistic; gloomy is the opposite.",
    "example": "Target: SANGUINE → gloomy (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q188",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "sanguine"
  },
  {
    "id": "cet-pyq-069",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym for: CHIMERICAL",
    "term": "CHIMERICAL",
    "answer": "real",
    "options": [
      "exact",
      "real",
      "obvious",
      "particular",
      "talkative"
    ],
    "hintTitle": "Antonyms · 2025 Slot 5 (Q189)",
    "hintBody": "Chimerical means imaginary or fanciful; real is the opposite.",
    "example": "Target: CHIMERICAL → real (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q189",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "chimerical"
  },
  {
    "id": "cet-pyq-070",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym for: VERBOSE",
    "term": "VERBOSE",
    "answer": "laconic",
    "options": [
      "laconic",
      "talkative",
      "vent",
      "suspense",
      "obvious"
    ],
    "hintTitle": "Antonyms · 2025 Slot 5 (Q190)",
    "hintBody": "Verbose means using more words than needed; laconic means brief and concise.",
    "example": "Target: VERBOSE → laconic (2025 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2025,
    "slot": "Slot 5",
    "questionNumber": "Q190",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "talkative-family"
  },
  {
    "id": "cet-pyq-071",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: CONSTRUCT",
    "term": "CONSTRUCT",
    "answer": "Demolish",
    "options": [
      "Demolish",
      "Build",
      "Assemble",
      "Create",
      "Design"
    ],
    "hintTitle": "Antonyms · 2024 Slot 1 (Q156)",
    "hintBody": "Construct means build; its opposite is demolish.",
    "example": "Target: CONSTRUCT → Demolish (2024 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 1",
    "questionNumber": "Q156",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "construct"
  },
  {
    "id": "cet-pyq-072",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: COALESCE",
    "term": "COALESCE",
    "answer": "Merge",
    "options": [
      "Disperse",
      "Merge",
      "Scatter",
      "Divide",
      "Disintegrate"
    ],
    "hintTitle": "Synonyms · 2024 Slot 1 (Q162)",
    "hintBody": "Coalesce means come together to form one; merge matches it.",
    "example": "Target: COALESCE → Merge (2024 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 1",
    "questionNumber": "Q162",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "coalesce"
  },
  {
    "id": "cet-pyq-073",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym of: RECKLESS",
    "term": "RECKLESS",
    "answer": "Cautious",
    "options": [
      "Celebrated",
      "Awkward",
      "Modest",
      "Cautious",
      "perfect"
    ],
    "hintTitle": "Antonyms · 2024 Slot 2 (Q151)",
    "hintBody": "Reckless means incautious; its antonym is cautious.",
    "example": "Target: RECKLESS → Cautious (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q151",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "reckles"
  },
  {
    "id": "cet-pyq-074",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Pick out the nearest correct meaning or synonym of: PROBITY",
    "term": "PROBITY",
    "answer": "Integrity",
    "options": [
      "Integrity",
      "Indiscretion",
      "Insult",
      "Sight",
      "Probability"
    ],
    "hintTitle": "Synonyms · 2024 Slot 2 (Q163)",
    "hintBody": "Probity is uprightness in moral conduct; integrity.",
    "example": "Target: PROBITY → Integrity (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q163",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "prob"
  },
  {
    "id": "cet-pyq-075",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Pick out the nearest correct meaning or synonym of: MISERABLE",
    "term": "MISERABLE",
    "answer": "abject",
    "options": [
      "abject",
      "obstruct",
      "object",
      "abstract",
      "litigate"
    ],
    "hintTitle": "Synonyms · 2024 Slot 2 (Q166)",
    "hintBody": "Abject is the nearest offered synonym for miserable.",
    "example": "Target: MISERABLE → abject (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q166",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "miserable"
  },
  {
    "id": "cet-pyq-076",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the closest antonym of abandon (give up or relinquish).",
    "term": "abandon",
    "answer": "Retain",
    "options": [
      "Quit",
      "Forfeit",
      "Retain",
      "Forsake",
      "Relinquish"
    ],
    "hintTitle": "Antonyms · 2024 Slot 2 (Q169)",
    "hintBody": "Retain means keep possession of, opposite of abandoning.",
    "example": "Target: abandon → Retain (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q169",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "abandon"
  },
  {
    "id": "cet-pyq-077",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: ADVICE",
    "term": "ADVICE",
    "answer": "counsel",
    "options": [
      "practice",
      "counsel",
      "council",
      "proposal",
      "frustrate"
    ],
    "hintTitle": "Synonyms · 2024 Slot 2 (Q170)",
    "hintBody": "Advice is counsel; council denotes a group.",
    "example": "Target: ADVICE → counsel (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q170",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "advice"
  },
  {
    "id": "cet-pyq-078",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Pick out the nearest correct meaning or synonym of: HARMONY",
    "term": "HARMONY",
    "answer": "symmetry",
    "options": [
      "symmetry",
      "ceremony",
      "cemetery",
      "hierarchy",
      "gluttony"
    ],
    "hintTitle": "Synonyms · 2024 Slot 2 (Q173)",
    "hintBody": "Symmetry is the closest offered sense of balanced, harmonious arrangement.",
    "example": "Target: HARMONY → symmetry (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q173",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "harmony"
  },
  {
    "id": "cet-pyq-079",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Pick out the nearest correct meaning or synonym of: FRUGAL",
    "term": "FRUGAL",
    "answer": "Thrifty",
    "options": [
      "Thrifty",
      "Lavish",
      "Fragile",
      "Fruitful",
      "Frank"
    ],
    "hintTitle": "Synonyms · 2024 Slot 2 (Q175)",
    "hintBody": "Frugal means economical or thrifty.",
    "example": "Target: FRUGAL → Thrifty (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q175",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "frugal"
  },
  {
    "id": "cet-pyq-080",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Pick out the antonym of: IMPLICATE",
    "term": "IMPLICATE",
    "answer": "exonerate",
    "options": [
      "adore",
      "exonerate",
      "appease",
      "advocate",
      "glorify"
    ],
    "hintTitle": "Antonyms · 2024 Slot 2 (Q177)",
    "hintBody": "Implicate means involve in wrongdoing; exonerate means clear from blame.",
    "example": "Target: IMPLICATE → exonerate (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q177",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "implicate"
  },
  {
    "id": "cet-pyq-081",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Pick out the antonym of: VACILLATING",
    "term": "VACILLATING",
    "answer": "resolute",
    "options": [
      "indolence",
      "fanaticism",
      "fascinating",
      "resolute",
      "present"
    ],
    "hintTitle": "Antonyms · 2024 Slot 2 (Q180)",
    "hintBody": "Vacillating means wavering; resolute means firm and decided.",
    "example": "Target: VACILLATING → resolute (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q180",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "vacillat-"
  },
  {
    "id": "cet-pyq-082",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Pick out the antonym of: OFFEND",
    "term": "OFFEND",
    "answer": "please",
    "options": [
      "repent",
      "affront",
      "ridicule",
      "please",
      "criticise"
    ],
    "hintTitle": "Antonyms · 2024 Slot 2 (Q183)",
    "hintBody": "Offend is opposed by please.",
    "example": "Target: OFFEND → please (2024 Slot 2)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 2",
    "questionNumber": "Q183",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "offend"
  },
  {
    "id": "cet-pyq-083",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: RECUPERATE",
    "term": "RECUPERATE",
    "answer": "recover",
    "options": [
      "discover",
      "recapture",
      "recover",
      "reclaim",
      "regain"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q151)",
    "hintBody": "Recuperate means recover, especially health or strength.",
    "example": "Target: RECUPERATE → recover (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q151",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "recuperate"
  },
  {
    "id": "cet-pyq-084",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: LOQUACIOUS",
    "term": "LOQUACIOUS",
    "answer": "verbose",
    "options": [
      "ambigous",
      "jealous",
      "verbose",
      "difficult",
      "emotional"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q152)",
    "hintBody": "Loquacious means talkative; verbose is the closest offered synonym.",
    "example": "Target: LOQUACIOUS → verbose (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q152",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "talkative-family"
  },
  {
    "id": "cet-pyq-085",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: BLITHE",
    "term": "BLITHE",
    "answer": "cheerful",
    "options": [
      "grudging",
      "cheerful",
      "joyless",
      "somnolent",
      "awake"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q153)",
    "hintBody": "Blithe means cheerful or carefree.",
    "example": "Target: BLITHE → cheerful (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q153",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "blithe"
  },
  {
    "id": "cet-pyq-086",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: WEARY",
    "term": "WEARY",
    "answer": "fatigued",
    "options": [
      "fallible",
      "fatigued",
      "emotional",
      "sentimental",
      "capable"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q158)",
    "hintBody": "Weary means tired; fatigued preserves physical or mental exhaustion.",
    "example": "Target: WEARY → fatigued (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q158",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "weary"
  },
  {
    "id": "cet-pyq-087",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Select the antonym of: RETRIBUTION",
    "term": "RETRIBUTION",
    "answer": "forgiveness",
    "options": [
      "grudge",
      "forgiveness",
      "compensation",
      "attendance",
      "hesitation"
    ],
    "hintTitle": "Antonyms · 2024 Slot 3 (Q161)",
    "hintBody": "Retribution is punishment; forgiveness is the closest opposite.",
    "example": "Target: RETRIBUTION → forgiveness (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q161",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "retribut-/repris-"
  },
  {
    "id": "cet-pyq-088",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Select the antonym of: GARISH",
    "term": "GARISH",
    "answer": "tasteful",
    "options": [
      "tasteful",
      "vulgar",
      "beautiful",
      "violent",
      "scenic"
    ],
    "hintTitle": "Antonyms · 2024 Slot 3 (Q163)",
    "hintBody": "Garish means excessively showy; tasteful is the best opposite.",
    "example": "Target: GARISH → tasteful (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q163",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "garish"
  },
  {
    "id": "cet-pyq-089",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the closest antonym of vacillate (waver between choices).",
    "term": "vacillate",
    "answer": "Remain resolute",
    "options": [
      "Waver",
      "Hesitate",
      "Remain resolute",
      "Fluctuate",
      "Dither"
    ],
    "hintTitle": "Antonyms · 2024 Slot 3 (Q169)",
    "hintBody": "Vacillate means move indecisively; remain resolute is the opposite.",
    "example": "Target: vacillate → Remain resolute (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q169",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "vacillat-"
  },
  {
    "id": "cet-pyq-090",
    "skill": "word-meanings",
    "difficulty": "easy",
    "prompt": "Which word is NOT a close synonym of push in the sense of applying force?",
    "term": "push",
    "answer": "Reflect",
    "options": [
      "Shove",
      "Thrust",
      "Propel",
      "Press",
      "Reflect"
    ],
    "hintTitle": "Odd word out · 2024 Slot 3 (Q170)",
    "hintBody": "Shove, thrust, propel and press involve applying force; reflect does not.",
    "example": "Target: push → Reflect (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Odd word out",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q170",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "push"
  },
  {
    "id": "cet-pyq-091",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Select the synonym of: TACITURNITY",
    "term": "TACITURNITY",
    "answer": "reserve",
    "options": [
      "reserve",
      "dumbness",
      "support",
      "change",
      "hesitation"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q172)",
    "hintBody": "A taciturn person habitually says little; reserve captures that restraint.",
    "example": "Target: TACITURNITY → reserve (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q172",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "taciturn-"
  },
  {
    "id": "cet-pyq-092",
    "skill": "word-meanings",
    "difficulty": "medium",
    "prompt": "Choose the odd one out from the given options.",
    "term": "incite",
    "answer": "incite",
    "options": [
      "conciliate",
      "pacify",
      "appease",
      "incite",
      "mollify"
    ],
    "hintTitle": "Odd word out · 2024 Slot 3 (Q173)",
    "hintBody": "Conciliate, pacify, appease and mollify mean calm or soothe; incite provokes.",
    "example": "Target: incite → incite (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Odd word out",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q173",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "incite"
  },
  {
    "id": "cet-pyq-093",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: PRUDENT",
    "term": "PRUDENT",
    "answer": "judicious",
    "options": [
      "reckless",
      "arrogant",
      "timid",
      "lazy",
      "judicious"
    ],
    "hintTitle": "Synonyms · 2024 Slot 3 (Q196)",
    "hintBody": "Prudent means showing sound judgment and care; judicious.",
    "example": "Target: PRUDENT → judicious (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q196",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "prudent"
  },
  {
    "id": "cet-pyq-094",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Select the antonym of: AMELIORATE",
    "term": "AMELIORATE",
    "answer": "worsen",
    "options": [
      "improve",
      "relieve",
      "enhance",
      "worsen",
      "soften"
    ],
    "hintTitle": "Antonyms · 2024 Slot 3 (Q197)",
    "hintBody": "Ameliorate means improve; worsen is the opposite.",
    "example": "Target: AMELIORATE → worsen (2024 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 3",
    "questionNumber": "Q197",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ameliorate"
  },
  {
    "id": "cet-pyq-095",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: CORPULENT",
    "term": "CORPULENT",
    "answer": "obese",
    "options": [
      "police",
      "Gaunt",
      "Emaciated",
      "Emancipation",
      "obese"
    ],
    "hintTitle": "Synonyms · 2024 Slot 4 (Q153)",
    "hintBody": "Corpulent means obese or very fat.",
    "example": "Target: CORPULENT → obese (2024 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 4",
    "questionNumber": "Q153",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "corpulent"
  },
  {
    "id": "cet-pyq-096",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: IRASCIBLE",
    "term": "IRASCIBLE",
    "answer": "Hot tempered",
    "options": [
      "Ingenious",
      "Indigenous",
      "Rascist",
      "Hot tempered",
      "Stoic"
    ],
    "hintTitle": "Synonyms · 2024 Slot 4 (Q157)",
    "hintBody": "Irascible means easily angered or hot-tempered.",
    "example": "Target: IRASCIBLE → Hot tempered (2024 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 4",
    "questionNumber": "Q157",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "irascible"
  },
  {
    "id": "cet-pyq-097",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Select the synonym of: SALACITY",
    "term": "SALACITY",
    "answer": "indecent",
    "options": [
      "Illegitimate",
      "indecent",
      "inherent",
      "Pious",
      "Few"
    ],
    "hintTitle": "Synonyms · 2024 Slot 4 (Q159)",
    "hintBody": "Salacity denotes indecency or lewdness.",
    "example": "Target: SALACITY → indecent (2024 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 4",
    "questionNumber": "Q159",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "salac"
  },
  {
    "id": "cet-pyq-098",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: CANNY",
    "term": "CANNY",
    "answer": "Clever",
    "options": [
      "Stout",
      "Liver",
      "Clever",
      "Wooden",
      "Strange"
    ],
    "hintTitle": "Synonyms · 2024 Slot 4 (Q167)",
    "hintBody": "A canny person judges a situation shrewdly; clever preserves that judgement.",
    "example": "Target: CANNY → Clever (2024 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 4",
    "questionNumber": "Q167",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "canny"
  },
  {
    "id": "cet-pyq-099",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the synonym of: INEBRIATED",
    "term": "INEBRIATED",
    "answer": "Drunk",
    "options": [
      "Drunk",
      "Scold",
      "Dreamy",
      "Angry",
      "Prohibition"
    ],
    "hintTitle": "Synonyms · 2024 Slot 4 (Q169)",
    "hintBody": "Inebriated means intoxicated; drunk is the direct substitute.",
    "example": "Target: INEBRIATED → Drunk (2024 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 4",
    "questionNumber": "Q169",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "inebriat"
  },
  {
    "id": "cet-pyq-100",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: IMPEDE",
    "term": "IMPEDE",
    "answer": "Advance",
    "options": [
      "Scold",
      "Thwart",
      "Advance",
      "Retard",
      "Stymie"
    ],
    "hintTitle": "Antonyms · 2024 Slot 5 (Q157)",
    "hintBody": "Impede means hinder; advance is the closest opposite.",
    "example": "Target: IMPEDE → Advance (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q157",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "impede"
  },
  {
    "id": "cet-pyq-101",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the word nearest to the opposite in meaning of: FETTER",
    "term": "FETTER",
    "answer": "Liberate",
    "options": [
      "Exonerate",
      "Liberate",
      "Distract",
      "Restore",
      "Confine"
    ],
    "hintTitle": "Antonyms · 2024 Slot 5 (Q158)",
    "hintBody": "Fetter means restrain; liberate means set free.",
    "example": "Target: FETTER → Liberate (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q158",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "fetter"
  },
  {
    "id": "cet-pyq-102",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which best expresses the meaning of: DEIFY",
    "term": "DEIFY",
    "answer": "worship",
    "options": [
      "reject",
      "select",
      "permit",
      "worship",
      "despise"
    ],
    "hintTitle": "Synonyms · 2024 Slot 5 (Q159)",
    "hintBody": "Deify means treat as a god or worship.",
    "example": "Target: DEIFY → worship (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q159",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "deify"
  },
  {
    "id": "cet-pyq-103",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: NIGGARD",
    "term": "NIGGARD",
    "answer": "Generous",
    "options": [
      "Extravagant",
      "Generous",
      "Avaricious",
      "Miserly",
      "supple"
    ],
    "hintTitle": "Antonyms · 2024 Slot 5 (Q162)",
    "hintBody": "A niggard is a miser; generous is the opposite disposition.",
    "example": "Target: NIGGARD → Generous (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q162",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "niggar"
  },
  {
    "id": "cet-pyq-104",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word nearest to the opposite in meaning of: OSTRACISE",
    "term": "OSTRACISE",
    "answer": "Welcome",
    "options": [
      "Enterain",
      "Welcome",
      "host",
      "Amuse",
      "Boycoott"
    ],
    "hintTitle": "Antonyms · 2024 Slot 5 (Q164)",
    "hintBody": "Ostracise means exclude; welcome is the best opposite.",
    "example": "Target: OSTRACISE → Welcome (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q164",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "ostracis-"
  },
  {
    "id": "cet-pyq-105",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which best expresses the meaning of: DAINTY",
    "term": "DAINTY",
    "answer": "PRETTY",
    "options": [
      "PRETTY",
      "LITTLE",
      "TINY",
      "CAREFREE",
      "BREEZY"
    ],
    "hintTitle": "Synonyms · 2024 Slot 5 (Q167)",
    "hintBody": "Dainty means delicately attractive or pretty.",
    "example": "Target: DAINTY → PRETTY (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q167",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "dainty"
  },
  {
    "id": "cet-pyq-106",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the word nearest to the opposite in meaning of: EXCULPATE",
    "term": "EXCULPATE",
    "answer": "accuse",
    "options": [
      "acquit",
      "prevail",
      "accumulate",
      "accuse",
      "vindicate"
    ],
    "hintTitle": "Antonyms · 2024 Slot 5 (Q169)",
    "hintBody": "Exculpate means clear from blame; accuse is the closest opposite.",
    "example": "Target: EXCULPATE → accuse (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q169",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "exculpate"
  },
  {
    "id": "cet-pyq-107",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which best expresses the meaning of: OBFUSCATE",
    "term": "OBFUSCATE",
    "answer": "confuse",
    "options": [
      "confine",
      "capture",
      "collect",
      "confuse",
      "reveal"
    ],
    "hintTitle": "Synonyms · 2024 Slot 5 (Q174)",
    "hintBody": "Obfuscate means make unclear or confuse.",
    "example": "Target: OBFUSCATE → confuse (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q174",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "obfuscate"
  },
  {
    "id": "cet-pyq-108",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: PESKY",
    "term": "PESKY",
    "answer": "annoying",
    "options": [
      "shocking",
      "sudden",
      "pleasant",
      "annoying",
      "soothing"
    ],
    "hintTitle": "Synonyms · 2024 Slot 5 (Q185)",
    "hintBody": "Pesky means annoying or troublesome.",
    "example": "Target: PESKY → annoying (2024 Slot 5)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2024,
    "slot": "Slot 5",
    "questionNumber": "Q185",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pesky"
  },
  {
    "id": "cet-pyq-109",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Select the most appropriate synonym of: Fleeting",
    "term": "Fleeting",
    "answer": "Transient",
    "options": [
      "Transient",
      "Transparent",
      "Tranquil",
      "Tepid",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 1 (Q89)",
    "hintBody": "Fleeting means lasting only a short time; transient preserves that time limit.",
    "example": "Target: Fleeting → Transient (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q89",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "fleet"
  },
  {
    "id": "cet-pyq-110",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Select the most appropriate synonym of: Guile",
    "term": "Guile",
    "answer": "Chicanery",
    "options": [
      "Honest",
      "Hot",
      "Chicanery",
      "Charming",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 1 (Q90)",
    "hintBody": "Guile means crafty deceit; chicanery is the closest synonym.",
    "example": "Target: Guile → Chicanery (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q90",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "guile"
  },
  {
    "id": "cet-pyq-111",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Select the most appropriate antonym of: Unholy",
    "term": "Unholy",
    "answer": "None of these",
    "options": [
      "Pity",
      "Impious",
      "Pave",
      "Venerate",
      "None of these"
    ],
    "hintTitle": "Antonyms · 2023 Slot 1 (Q91)",
    "hintBody": "Conflicting CETKing key: synonyms-antonyms lists 'E. None of these' (since unholy=impious and venerate=verb), while antonym-synonym-mba-cet-2023-actual-questions lists 'D. Venerate'.",
    "example": "Target: Unholy → None of these (2023 Slot 1)",
    "typeAnswerAllowed": false,
    "pyqStatus": "quarantined",
    "verificationStatus": "conflicting-key",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q91",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "unholy",
    "conflictNote": "CETKing /synonyms-antonyms/ gives E (None of these); CETKing /antonym-synonym-mba-cet-2023-actual-questions/ gives D (Venerate)."
  },
  {
    "id": "cet-pyq-112",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Select the most appropriate antonym of: Lax",
    "term": "Lax",
    "answer": "Firm",
    "options": [
      "Firm",
      "Careless",
      "Loot",
      "Fiction",
      "None of these"
    ],
    "hintTitle": "Antonyms · 2023 Slot 1 (Q92)",
    "hintBody": "Lax means not strict or careful; firm is the opposite.",
    "example": "Target: Lax → Firm (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q92",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "lax"
  },
  {
    "id": "cet-pyq-113",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Find the synonym of: Scorn",
    "term": "Scorn",
    "answer": "Despise",
    "options": [
      "Praise",
      "Bias",
      "Despise",
      "Concise",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 1 (Q95)",
    "hintBody": "Scorn as a verb means despise.",
    "example": "Target: Scorn → Despise (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q95",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "scorn"
  },
  {
    "id": "cet-pyq-114",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Find the synonym of: Camouflage",
    "term": "Camouflage",
    "answer": "Disguise",
    "options": [
      "Disguise",
      "Cover",
      "Demonstrate",
      "Fabric",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 1 (Q96)",
    "hintBody": "Camouflage hides identity or appearance so it blends in; disguise matches that.",
    "example": "Target: Camouflage → Disguise (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q96",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "camouflage"
  },
  {
    "id": "cet-pyq-115",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Find the synonym of: Yearn",
    "term": "Yearn",
    "answer": "Crave",
    "options": [
      "Despise",
      "Crave",
      "Confront",
      "Deny",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 1 (Q97)",
    "hintBody": "To yearn for something is to want it intensely; crave.",
    "example": "Target: Yearn → Crave (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q97",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "yearn"
  },
  {
    "id": "cet-pyq-116",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Find the antonym of: Propensity",
    "term": "Propensity",
    "answer": "Disinclination",
    "options": [
      "Relentless",
      "Stagnation",
      "Forecast",
      "Disinclination",
      "None of these"
    ],
    "hintTitle": "Antonyms · 2023 Slot 1 (Q98)",
    "hintBody": "A propensity is a tendency or inclination; disinclination is its opposite.",
    "example": "Target: Propensity → Disinclination (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q98",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "propens"
  },
  {
    "id": "cet-pyq-117",
    "skill": "antonyms",
    "difficulty": "hard",
    "prompt": "Find the antonym of: Encomium",
    "term": "Encomium",
    "answer": "Hyper-criticism",
    "options": [
      "Hyper-criticism",
      "Diffidence",
      "Unethical",
      "Meager",
      "None of these"
    ],
    "hintTitle": "Antonyms · 2023 Slot 1 (Q99)",
    "hintBody": "An encomium is a speech or piece of writing praising someone; severe criticism reverses it.",
    "example": "Target: Encomium → Hyper-criticism (2023 Slot 1)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 1",
    "questionNumber": "Q99",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "encomium"
  },
  {
    "id": "cet-pyq-118",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "RAPID means:",
    "term": "RAPID",
    "answer": "all of above",
    "options": [
      "quick",
      "fast",
      "speedy",
      "all of above",
      "none of the above"
    ],
    "hintTitle": "Synonyms · 2023 Slot 2 (Q114)",
    "hintBody": "Quick, fast and speedy are all synonyms of rapid.",
    "example": "Target: RAPID → all of above (2023 Slot 2)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 2",
    "questionNumber": "Q114",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "rapid"
  },
  {
    "id": "cet-pyq-119",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word meaning SIMILAR to: TENET",
    "term": "TENET",
    "answer": "Credo",
    "options": [
      "Credo",
      "Skepticism",
      "Unbelief",
      "Reality"
    ],
    "hintTitle": "Synonyms · 2023 Slot 3 (Q164)",
    "hintBody": "A tenet is a principle or belief; a credo expresses such beliefs.",
    "example": "Target: TENET → Credo (2023 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 3",
    "questionNumber": "Q164",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "tenet"
  },
  {
    "id": "cet-pyq-120",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word meaning SIMILAR to: PUGNACIOUS",
    "term": "PUGNACIOUS",
    "answer": "Bellicose",
    "options": [
      "Laid-Back",
      "Bellicose",
      "Mellow",
      "Lax"
    ],
    "hintTitle": "Synonyms · 2023 Slot 3 (Q165)",
    "hintBody": "Pugnacious and bellicose both mean disposed to fight.",
    "example": "Target: PUGNACIOUS → Bellicose (2023 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 3",
    "questionNumber": "Q165",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pugnaci"
  },
  {
    "id": "cet-pyq-121",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word meaning SIMILAR to: POACH",
    "term": "POACH",
    "answer": "Encroach",
    "options": [
      "Calm",
      "Encroach",
      "Order",
      "Harmony",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 3 (Q166)",
    "hintBody": "To poach can mean to intrude or take unlawfully on another's territory.",
    "example": "Target: POACH → Encroach (2023 Slot 3)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 3",
    "questionNumber": "Q166",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "poach"
  },
  {
    "id": "cet-pyq-122",
    "skill": "antonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which is the exact OPPOSITE of: ENORMOUS",
    "term": "ENORMOUS",
    "answer": "Tiny",
    "options": [
      "Soft",
      "Average",
      "Tiny",
      "Weak",
      "Strong"
    ],
    "hintTitle": "Antonyms · 2023 Slot 4 (Q68)",
    "hintBody": "Tiny is the opposite of enormous.",
    "example": "Target: ENORMOUS → Tiny (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q68",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "enorm"
  },
  {
    "id": "cet-pyq-123",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which is the exact OPPOSITE of: COMMISSIONED",
    "term": "COMMISSIONED",
    "answer": "Terminated",
    "options": [
      "Started",
      "Closed",
      "Finished",
      "Terminated",
      "Completed"
    ],
    "hintTitle": "Antonyms · 2023 Slot 4 (Q69)",
    "hintBody": "Terminated is the closest opposite to commissioned (withdrawal from service).",
    "example": "Target: COMMISSIONED → Terminated (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q69",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "commission"
  },
  {
    "id": "cet-pyq-124",
    "skill": "antonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which is the exact OPPOSITE of: EXODUS",
    "term": "EXODUS",
    "answer": "Influx",
    "options": [
      "Influx",
      "Home-coming",
      "Return",
      "Restoration",
      "Comeback"
    ],
    "hintTitle": "Antonyms · 2023 Slot 4 (Q70)",
    "hintBody": "Exodus means mass departure; influx means inflow.",
    "example": "Target: EXODUS → Influx (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Antonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q70",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "exodus"
  },
  {
    "id": "cet-pyq-125",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: CORPULENT",
    "term": "CORPULENT",
    "answer": "Obese",
    "options": [
      "Lean",
      "Gaunt",
      "Emaciated",
      "Obese",
      "Controvert"
    ],
    "hintTitle": "Synonyms · 2023 Slot 4 (Q71)",
    "hintBody": "Corpulent means stout or very overweight; obese matches that meaning.",
    "example": "Target: CORPULENT → Obese (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q71",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "corpulent"
  },
  {
    "id": "cet-pyq-126",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the word which best expresses the meaning of: AUGUST",
    "term": "AUGUST",
    "answer": "Dignified",
    "options": [
      "Common",
      "Ridiculous",
      "Dignified",
      "Petty",
      "None of these"
    ],
    "hintTitle": "Synonyms · 2023 Slot 4 (Q72)",
    "hintBody": "August as an adjective means dignified or imposing.",
    "example": "Target: AUGUST → Dignified (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q72",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "august"
  },
  {
    "id": "cet-pyq-127",
    "skill": "synonyms",
    "difficulty": "easy",
    "prompt": "Choose the word which best expresses the meaning of: RECKLESS",
    "term": "RECKLESS",
    "answer": "Rash",
    "options": [
      "Courageous",
      "Rash",
      "Bold",
      "Daring"
    ],
    "hintTitle": "Synonyms · 2023 Slot 4 (Q104)",
    "hintBody": "Reckless means rash or heedless of risk.",
    "example": "Target: RECKLESS → Rash (2023 Slot 4)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Synonyms",
    "year": 2023,
    "slot": "Slot 4",
    "questionNumber": "Q104",
    "sourceUrl": "https://cetking.com/synonyms-antonyms/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "reckles"
  },
  {
    "id": "cet-pyq-128",
    "skill": "one-word-substitution",
    "difficulty": "easy",
    "prompt": "Which word means 'lasting for a short duration'?",
    "term": "Brief",
    "answer": "Brief",
    "options": [
      "Lengthy",
      "Brief",
      "Endless",
      "Permanent",
      "Durable"
    ],
    "hintTitle": "One-word substitutions · 2022 Slot N/R (Q1)",
    "hintBody": "Brief means lasting for a short duration.",
    "example": "Target: Brief → Brief (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "One-word substitutions",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q1",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "brief"
  },
  {
    "id": "cet-pyq-129",
    "skill": "word-meanings",
    "difficulty": "easy",
    "prompt": "A SHREWD person is:",
    "term": "SHREWD",
    "answer": "Clever",
    "options": [
      "Foolish",
      "Clever",
      "Lazy",
      "Weak",
      "Honest"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q8)",
    "hintBody": "Shrewd means clever, especially in business or politics.",
    "example": "Target: SHREWD → Clever (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q8",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "shrewd"
  },
  {
    "id": "cet-pyq-130",
    "skill": "word-meanings",
    "difficulty": "easy",
    "prompt": "DECEIT means:",
    "term": "DECEIT",
    "answer": "Trickery",
    "options": [
      "Truth",
      "Honesty",
      "Trickery",
      "Loyalty",
      "Care"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q14)",
    "hintBody": "Deceit means trickery or concealment of the truth.",
    "example": "Target: DECEIT → Trickery (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q14",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "deceit"
  },
  {
    "id": "cet-pyq-131",
    "skill": "word-meanings",
    "difficulty": "hard",
    "prompt": "MENDACIOUS means:",
    "term": "MENDACIOUS",
    "answer": "Lying",
    "options": [
      "Honest",
      "Truthful",
      "Lying",
      "Silent",
      "Careful"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q16)",
    "hintBody": "Mendacious means lying or not telling the truth.",
    "example": "Target: MENDACIOUS → Lying (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q16",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "mendaci"
  },
  {
    "id": "cet-pyq-132",
    "skill": "word-meanings",
    "difficulty": "hard",
    "prompt": "OBFUSCATE means:",
    "term": "OBFUSCATE",
    "answer": "Confuse deliberately",
    "options": [
      "Clarify",
      "Simplify",
      "Confuse deliberately",
      "Explain",
      "Reveal"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q17)",
    "hintBody": "Obfuscate means to intentionally make something unclear or confusing.",
    "example": "Target: OBFUSCATE → Confuse deliberately (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P1",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q17",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 2,
    "uniquePaperCount": 2,
    "wordFamily": "obfuscate"
  },
  {
    "id": "cet-pyq-133",
    "skill": "word-meanings",
    "difficulty": "hard",
    "prompt": "BELLIGERENT behavior is:",
    "term": "BELLIGERENT",
    "answer": "Aggressive",
    "options": [
      "Peaceful",
      "Friendly",
      "Aggressive",
      "Calm",
      "Silent"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q22)",
    "hintBody": "Belligerent means hostile and aggressive.",
    "example": "Target: BELLIGERENT → Aggressive (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q22",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "belligerent"
  },
  {
    "id": "cet-pyq-134",
    "skill": "word-meanings",
    "difficulty": "medium",
    "prompt": "SKEPTICAL means:",
    "term": "SKEPTICAL",
    "answer": "Doubtful",
    "options": [
      "Trusting",
      "Certain",
      "Doubtful",
      "Happy",
      "Angry"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q26)",
    "hintBody": "Skeptical means not easily convinced; having doubts.",
    "example": "Target: SKEPTICAL → Doubtful (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q26",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "skeptical"
  },
  {
    "id": "cet-pyq-135",
    "skill": "word-meanings",
    "difficulty": "medium",
    "prompt": "NEGLIGENT means:",
    "term": "NEGLIGENT",
    "answer": "Careless",
    "options": [
      "Careful",
      "Responsible",
      "Careless",
      "Honest",
      "Strict"
    ],
    "hintTitle": "Word meanings · 2022 Slot N/R (Q32)",
    "hintBody": "Negligent means failing to take proper care; careless.",
    "example": "Target: NEGLIGENT → Careless (2022 Slot N/R)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Word meanings",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q32",
    "sourceUrl": "https://cetking.com/mba-cet-2022-vocabulary-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "negligent"
  },
  {
    "id": "cet-pyq-136",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "Sobhraj could be easily arrested because the police were tipped off in advance.",
    "term": "tipped off",
    "answer": "Given advance information",
    "options": [
      "Toppled over",
      "Bribed",
      "Given advance information",
      "Threatened",
      "To emphasise"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q1)",
    "hintBody": "To tip someone off means to give them secret or advance information.",
    "example": "Target: tipped off → Given advance information (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q1",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "tipped off"
  },
  {
    "id": "cet-pyq-137",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "I met him after a long time, but he gave me the cold shoulder.",
    "term": "gave me the cold shoulder",
    "answer": "ignored me",
    "options": [
      "scolded me",
      "insulted me",
      "abused me",
      "ignored me",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q2)",
    "hintBody": "To give someone the cold shoulder means to intentionally ignore them.",
    "example": "Target: gave me the cold shoulder → ignored me (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q2",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "gave me the cold shoulder"
  },
  {
    "id": "cet-pyq-138",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "He passed himself off as a noble man.",
    "term": "passed himself off as",
    "answer": "Pretended to be",
    "options": [
      "Was regarded as",
      "Pretended to be",
      "Was thought to be",
      "Was looked upon",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q3)",
    "hintBody": "Pass oneself off as means to pretend to be someone else.",
    "example": "Target: passed himself off as → Pretended to be (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "quarantined",
    "verificationStatus": "conflicting-key",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q3",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "passed himself off a",
    "conflictNote": "CETKing lists 'Option D (Was looked upon)', which is incorrect; standard meaning is B (Pretended to be). Quarantined for review."
  },
  {
    "id": "cet-pyq-139",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "This matter has been hanging fire for the last many months and must therefore be decided one way or the other.",
    "term": "hanging fire",
    "answer": "going on slowly",
    "options": [
      "going on slowly",
      "hotly debated",
      "stuck up",
      "ignored",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q4)",
    "hintBody": "Hanging fire means being delayed or progressing slowly without resolution.",
    "example": "Target: hanging fire → going on slowly (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q4",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "hanging fire"
  },
  {
    "id": "cet-pyq-140",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "In the armed forces, it is considered a great privilege to die in harness.",
    "term": "die in harness",
    "answer": "die while still working",
    "options": [
      "die on a horse back",
      "die in the battlefield",
      "die while still working",
      "die with honour",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q5)",
    "hintBody": "To die in harness means to die while still actively working or in service.",
    "example": "Target: die in harness → die while still working (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q5",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "die in harnes"
  },
  {
    "id": "cet-pyq-141",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "Choose the correct meaning of: To make clean breast of",
    "term": "make clean breast of",
    "answer": "To confess without reserve",
    "options": [
      "To gain prominence",
      "To praise oneself",
      "To confess without reserve",
      "To destroy before it blooms",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q6)",
    "hintBody": "To make a clean breast of something means to confess fully and openly.",
    "example": "Target: make clean breast of → To confess without reserve (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q6",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "make clean breast of"
  },
  {
    "id": "cet-pyq-142",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Choose the correct meaning of: To keep one's temper",
    "term": "keep one's temper",
    "answer": "To be in good mood",
    "options": [
      "To become hungry",
      "To be in good mood",
      "To preserve one's energy",
      "To be aloof from",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q7)",
    "hintBody": "To keep one's temper means to stay calm and not get angry (listed as B: To be in good mood).",
    "example": "Target: keep one's temper → To be in good mood (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q7",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "keep ones temper"
  },
  {
    "id": "cet-pyq-143",
    "skill": "idioms-phrases",
    "difficulty": "hard",
    "prompt": "Choose the correct meaning of: To catch a tartar",
    "term": "catch a tartar",
    "answer": "To deal with a person who is more than one's match",
    "options": [
      "To trap a wanted criminal with great difficulty",
      "To catch a dangerous person",
      "To meet with disaster",
      "To deal with a person who is more than one's match",
      "None of these"
    ],
    "hintTitle": "Idioms and phrases · 2022 Slot N/R (Q8)",
    "hintBody": "To catch a tartar means to encounter someone unexpectedly formidable.",
    "example": "Target: catch a tartar → To deal with a person who is more than one's match (2022 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "quarantined",
    "verificationStatus": "conflicting-key",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2022,
    "slot": "Slot N/R",
    "questionNumber": "Q8",
    "sourceUrl": "https://cetking.com/idiom-phrases-mba-cet-2022-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "catch a tartar",
    "conflictNote": "CETKing lists 'Option B (To catch a dangerous person)'; standard dictionary meaning is D (more than one's match). Quarantined for review."
  },
  {
    "id": "cet-pyq-144",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Select the most appropriate meaning of: Dance to someone's tune",
    "term": "Dance to someone's tune",
    "answer": "Do what others want you to do",
    "options": [
      "Argue with others on petty matters",
      "Delay in making a decision",
      "Do what others want you to do",
      "Be engaged in an energetic activity"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-1)",
    "hintBody": "To dance to someone's tune means to comply with whatever they want.",
    "example": "Target: Dance to someone's tune → Do what others want you to do (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-1",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "dance to someones tune"
  },
  {
    "id": "cet-pyq-145",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Select the most appropriate meaning of: Leave no stone unturned",
    "term": "Leave no stone unturned",
    "answer": "Try everything possible",
    "options": [
      "Try everything possible",
      "Leave the path halfway",
      "Not make enough efforts",
      "Turn everything upside down"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-2)",
    "hintBody": "To leave no stone unturned means to make every possible effort.",
    "example": "Target: Leave no stone unturned → Try everything possible (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-2",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "leave no stone unturn"
  },
  {
    "id": "cet-pyq-146",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Select the most appropriate meaning of: Throw in the towel",
    "term": "Throw in the towel",
    "answer": "Admit defeat",
    "options": [
      "Think of a solution",
      "Face the situation",
      "Drop something",
      "Admit defeat"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-3)",
    "hintBody": "From boxing, to throw in the towel means to give up or admit defeat.",
    "example": "Target: Throw in the towel → Admit defeat (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-3",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "throw in the towel"
  },
  {
    "id": "cet-pyq-147",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "Select the most appropriate meaning of: To air dirty linen in public",
    "term": "To air dirty linen in public",
    "answer": "To discuss private affairs in public",
    "options": [
      "To hang out clothes in the open",
      "To stand up and fight",
      "To discuss private affairs in public",
      "To continue to complain"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-4)",
    "hintBody": "To air dirty linen in public means to discuss private or embarrassing matters openly.",
    "example": "Target: To air dirty linen in public → To discuss private affairs in public (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-4",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "to air dirty linen in public"
  },
  {
    "id": "cet-pyq-148",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Select the most appropriate meaning of: Tit for tat",
    "term": "Tit for tat",
    "answer": "To do harm as done to you",
    "options": [
      "To reward people for the good done",
      "To do harm as done to you",
      "To make someone angry",
      "To take advantage of someone"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-5)",
    "hintBody": "Tit for tat means equivalent retaliation for a harm done.",
    "example": "Target: Tit for tat → To do harm as done to you (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "quarantined",
    "verificationStatus": "conflicting-key",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-5",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "tit for tat",
    "conflictNote": "CETKing page accidentally copied the previous question's explanation ('C: To discuss private affairs in public'). True answer is B (To do harm as done to you)."
  },
  {
    "id": "cet-pyq-149",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Select the most appropriate meaning of: Bite your tongue",
    "term": "Bite your tongue",
    "answer": "Stop yourself from saying something",
    "options": [
      "Be impossible to be understood",
      "Get bruises in the mouth",
      "Talk for a long time",
      "Stop yourself from saying something"
    ],
    "hintTitle": "Idioms and phrases · 2023 Slot N/R (ID-6)",
    "hintBody": "To bite your tongue means to hold back from saying something you want to say.",
    "example": "Target: Bite your tongue → Stop yourself from saying something (2023 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2023,
    "slot": "Slot N/R",
    "questionNumber": "ID-6",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2023-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "bite your tongue"
  },
  {
    "id": "cet-pyq-150",
    "skill": "idioms-phrases",
    "difficulty": "medium",
    "prompt": "The company decided to play hardball during the merger negotiations, refusing to lower their valuation despite the market downturn.",
    "term": "PLAY HARDBALL",
    "answer": "To act in a tough and uncompromising way to get what you want",
    "options": [
      "To play a professional sport with intensity",
      "To act in a tough and uncompromising way to get what you want",
      "To participate in a risky financial investment",
      "To ignore the rules of a formal agreement",
      "To delegate difficult tasks to subordinates"
    ],
    "hintTitle": "Idioms and phrases · 2026 Slot N/R (ID-1)",
    "hintBody": "Playing hardball means using tough, uncompromising methods to achieve an objective.",
    "example": "Target: PLAY HARDBALL → To act in a tough and uncompromising way to get what you want (2026 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2026,
    "slot": "Slot N/R",
    "questionNumber": "ID-1",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2026/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "play hardball"
  },
  {
    "id": "cet-pyq-151",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "After winning the 'Best Startup' award, the founders warned the team not to rest on their laurels as the competition was already catching up.",
    "term": "REST ON THEIR LAURELS",
    "answer": "To be satisfied with past success and stop putting in effort",
    "options": [
      "To take a well-deserved vacation after a project",
      "To be satisfied with past success and stop putting in effort",
      "To hide one's achievements from the public",
      "To celebrate a victory with great pomp and show",
      "To retire early from a professional career"
    ],
    "hintTitle": "Idioms and phrases · 2026 Slot N/R (ID-2)",
    "hintBody": "To rest on one's laurels means to rely on past achievements and stop striving.",
    "example": "Target: REST ON THEIR LAURELS → To be satisfied with past success and stop putting in effort (2026 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2026,
    "slot": "Slot N/R",
    "questionNumber": "ID-2",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2026/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "rest on their laurel"
  },
  {
    "id": "cet-pyq-152",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Instead of waiting for the management to address the falling sales, Raj decided to take the bull by the horns and implement a new marketing strategy himself.",
    "term": "TAKE THE BULL BY THE HORNS",
    "answer": "To deal with a difficult situation directly and confidently",
    "options": [
      "To engage in a dangerous physical activity",
      "To blame others for a difficult situation",
      "To deal with a difficult situation directly and confidently",
      "To wait for the right moment to act",
      "To avoid a problem until it becomes unmanageable"
    ],
    "hintTitle": "Idioms and phrases · 2026 Slot N/R (ID-3)",
    "hintBody": "This idiom means facing a difficult situation directly and with courage.",
    "example": "Target: TAKE THE BULL BY THE HORNS → To deal with a difficult situation directly and confidently (2026 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2026,
    "slot": "Slot N/R",
    "questionNumber": "ID-3",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2026/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "take the bull by the horn"
  },
  {
    "id": "cet-pyq-153",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "If you want a raise, just ask for it directly instead of beating around the bush for twenty minutes.",
    "term": "BEAT AROUND THE BUSH",
    "answer": "To discuss a matter without coming to the main point",
    "options": [
      "To work hard in an outdoor environment",
      "To search for something that is lost",
      "To discuss a matter without coming to the main point",
      "To physically clear a path through a forest",
      "To criticize someone indirectly"
    ],
    "hintTitle": "Idioms and phrases · 2026 Slot N/R (ID-4)",
    "hintBody": "Beating around the bush means avoiding the main topic instead of speaking directly.",
    "example": "Target: BEAT AROUND THE BUSH → To discuss a matter without coming to the main point (2026 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2026,
    "slot": "Slot N/R",
    "questionNumber": "ID-4",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2026/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "beat around the bush"
  },
  {
    "id": "cet-pyq-154",
    "skill": "idioms-phrases",
    "difficulty": "easy",
    "prompt": "Although the CEO is the face of the company, it is the chairman who actually pulls the strings from behind the scenes.",
    "term": "PULL THE STRINGS",
    "answer": "To control a situation or person, often secretly or indirectly",
    "options": [
      "To be an expert in playing musical instruments",
      "To be involved in a complex manufacturing process",
      "To control a situation or person, often secretly or indirectly",
      "To work harder than anyone else in a team",
      "To cause a system to fail due to interference"
    ],
    "hintTitle": "Idioms and phrases · 2026 Slot N/R (ID-5)",
    "hintBody": "To pull the strings means to exert influence or control behind the scenes.",
    "example": "Target: PULL THE STRINGS → To control a situation or person, often secretly or indirectly (2026 Slot N/R)",
    "typeAnswerAllowed": false,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Idioms and phrases",
    "year": 2026,
    "slot": "Slot N/R",
    "questionNumber": "ID-5",
    "sourceUrl": "https://cetking.com/idioms-phrases-mba-cet-2026/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "pull the string"
  },
  {
    "id": "cet-pyq-155",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the pair that is either synonyms, antonyms, or a synonym–antonym pair of: Boisterous",
    "term": "Boisterous",
    "answer": "Clamorous: Placid",
    "options": [
      "Rowdy: adversity",
      "Calumny: Aspersion",
      "Captivating: Desist",
      "Clamorous: Placid",
      "None of the above"
    ],
    "hintTitle": "Synonyms · New Type New Type (NT-1)",
    "hintBody": "Clamorous is a synonym of boisterous (noisy/rowdy); placid is an antonym (calm).",
    "example": "Target: Boisterous → Clamorous: Placid (CET New Type New Type)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": null,
    "slot": "New Type",
    "questionNumber": "NT-1",
    "sourceUrl": "https://cetking.com/vocabulary-antonyms-or-synonyms-new-type-mba-cet-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "boister",
    "conflictNote": "Year/slot not listed on source page."
  },
  {
    "id": "cet-pyq-156",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the pair that is either synonyms, antonyms, or a synonym–antonym pair of: Contrary",
    "term": "Contrary",
    "answer": "Dissimilar: Conflicting",
    "options": [
      "Earthly: Fleshly",
      "Blunt: Evasive",
      "Dissimilar: Conflicting",
      "Generic: Liberal",
      "None of the above"
    ],
    "hintTitle": "Synonyms · New Type New Type (NT-2)",
    "hintBody": "Both dissimilar and conflicting are synonyms of contrary.",
    "example": "Target: Contrary → Dissimilar: Conflicting (CET New Type New Type)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": null,
    "slot": "New Type",
    "questionNumber": "NT-2",
    "sourceUrl": "https://cetking.com/vocabulary-antonyms-or-synonyms-new-type-mba-cet-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "contrary",
    "conflictNote": "Year/slot not listed on source page."
  },
  {
    "id": "cet-pyq-157",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the pair that is either synonyms, antonyms, or a synonym–antonym pair of: Decipher",
    "term": "Decipher",
    "answer": "Interpret: Distort",
    "options": [
      "Introvert: Intentional",
      "Interpret: Distort",
      "Mocking: Taunting",
      "Rash: Sudden",
      "None of the above"
    ],
    "hintTitle": "Synonyms · New Type New Type (NT-3)",
    "hintBody": "Interpret is a synonym of decipher; distort is an antonym.",
    "example": "Target: Decipher → Interpret: Distort (CET New Type New Type)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": null,
    "slot": "New Type",
    "questionNumber": "NT-3",
    "sourceUrl": "https://cetking.com/vocabulary-antonyms-or-synonyms-new-type-mba-cet-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "decipher",
    "conflictNote": "Year/slot not listed on source page."
  },
  {
    "id": "cet-pyq-158",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the pair that is either synonyms, antonyms, or a synonym–antonym pair of: Efface",
    "term": "Efface",
    "answer": "Destroy: Obliterate",
    "options": [
      "Destroy: Obliterate",
      "Undertake: Aspire",
      "Conspire: Utilize",
      "Secure: Plant",
      "Construct: Demur"
    ],
    "hintTitle": "Synonyms · New Type New Type (NT-4)",
    "hintBody": "Both destroy and obliterate are synonyms of efface (erase/wipe out).",
    "example": "Target: Efface → Destroy: Obliterate (CET New Type New Type)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": null,
    "slot": "New Type",
    "questionNumber": "NT-4",
    "sourceUrl": "https://cetking.com/vocabulary-antonyms-or-synonyms-new-type-mba-cet-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "efface",
    "conflictNote": "Year/slot not listed on source page."
  },
  {
    "id": "cet-pyq-159",
    "skill": "synonyms",
    "difficulty": "medium",
    "prompt": "Choose the pair that is either synonyms, antonyms, or a synonym–antonym pair of: Forsake",
    "term": "Forsake",
    "answer": "Desert: Renounce",
    "options": [
      "Desert: Renounce",
      "Converge: Huddle",
      "Hatred: Grudge",
      "Retard: Prevent",
      "None of the above"
    ],
    "hintTitle": "Synonyms · New Type New Type (NT-5)",
    "hintBody": "Both desert and renounce are synonyms of forsake (abandon).",
    "example": "Target: Forsake → Desert: Renounce (CET New Type New Type)",
    "typeAnswerAllowed": true,
    "pyqStatus": "verified-pyq",
    "verificationStatus": "verified-reported-pyq",
    "priority": "P2",
    "questionCategory": "Synonyms",
    "year": null,
    "slot": "New Type",
    "questionNumber": "NT-5",
    "sourceUrl": "https://cetking.com/vocabulary-antonyms-or-synonyms-new-type-mba-cet-actual-questions/",
    "repetitionCount": 1,
    "uniquePaperCount": 1,
    "wordFamily": "forsake",
    "conflictNote": "Year/slot not listed on source page."
  }
];

export const CET_PYQ_AUDIT = {
  "totalPyqRecords": 159,
  "verifiedPyqRecords": 155,
  "quarantinedRecords": 4,
  "slotWiseCoreRecords2023_2026": 127,
  "additionalReportedCetRecords": 32,
  "existingPrepAtlasPatternOriginalsReused": 400,
  "uniqueDirectlyTestedWords": 148,
  "repeatedExactWords": 11,
  "exactWordRepetitionPct": 7.4,
  "crossYearRepeatedWords": 8,
  "crossSlotRepeatedWords": 11,
  "repeatedWordFamilies": 5,
  "p1WordsCount": 11,
  "p2WordsCount": 137,
  "p3OptionWordsExtracted": 506,
  "p4RcPassageWords": 0,
  "duplicatesRemovedCount": 29,
  "nonCetExcludedCount": 3
} as const;

export const CET_PYQ_COVERAGE = {
  "yearsWithVerifiedSlotWisePyqs": [
    2023,
    2024,
    2025,
    2026
  ],
  "yearsWithPartialNonSlottedPyqs": [
    2022
  ],
  "missingYears": [
    2017,
    2018,
    2019,
    2020,
    2021
  ],
  "slotsCovered2023_2026": "20 of 22 slots (CETKing Synonyms & Antonyms corpus)",
  "missingSlotsNote": "2023–2026: 2 of 22 slots missing from CETKing Synonyms & Antonyms page. 2017–2021: full slot-wise verbatim papers unavailable in accessible public text (not treated as zero)."
} as const;

export const CET_PYQ_BY_YEAR: Record<string, number> = {
  "2022": 16,
  "2023": 25,
  "2024": 38,
  "2025": 40,
  "2026": 35,
  "Unspecified": 5
};

export const CET_PYQ_BY_SLOT: Record<string, number> = {
  "2022 \u00b7 Slot N/R": 16,
  "2023 \u00b7 Slot 1": 9,
  "2023 \u00b7 Slot 2": 1,
  "2023 \u00b7 Slot 3": 3,
  "2023 \u00b7 Slot 4": 6,
  "2023 \u00b7 Slot N/R": 6,
  "2024 \u00b7 Slot 1": 2,
  "2024 \u00b7 Slot 2": 10,
  "2024 \u00b7 Slot 3": 12,
  "2024 \u00b7 Slot 4": 5,
  "2024 \u00b7 Slot 5": 9,
  "2025 \u00b7 Slot 1": 9,
  "2025 \u00b7 Slot 2": 6,
  "2025 \u00b7 Slot 3": 7,
  "2025 \u00b7 Slot 4": 8,
  "2025 \u00b7 Slot 5": 10,
  "2026 \u00b7 Slot 1": 5,
  "2026 \u00b7 Slot 2": 5,
  "2026 \u00b7 Slot 3": 5,
  "2026 \u00b7 Slot 4": 5,
  "2026 \u00b7 Slot 5": 5,
  "2026 \u00b7 Slot 6": 5,
  "2026 \u00b7 Slot N/R": 5,
  "Unspecified \u00b7 New Type": 5
};

export const CET_PYQ_BY_CATEGORY: Record<string, number> = {
  "Synonyms": 74,
  "Antonyms": 52,
  "Idioms and phrases": 19,
  "Word meanings": 8,
  "Contextual vocabulary": 3,
  "Odd word out": 2,
  "One-word substitutions": 1
};

export const CET_PYQ_TOP_WORDS: CetPyqWordSummary[] = [
  {
    "word": "attenuate",
    "occurrences": 2,
    "papers": [
      "2025-Slot 2",
      "2025-Slot 4"
    ],
    "years": [
      2025
    ],
    "priority": "P1",
    "wordFamily": "attenuate"
  },
  {
    "word": "corpulent",
    "occurrences": 2,
    "papers": [
      "2023-Slot 4",
      "2024-Slot 4"
    ],
    "years": [
      2023,
      2024
    ],
    "priority": "P1",
    "wordFamily": "corpulent"
  },
  {
    "word": "elegiac",
    "occurrences": 2,
    "papers": [
      "2025-Slot 1",
      "2025-Slot 2"
    ],
    "years": [
      2025
    ],
    "priority": "P1",
    "wordFamily": "elegiac"
  },
  {
    "word": "exodus",
    "occurrences": 2,
    "papers": [
      "2023-Slot 4",
      "2026-Slot 6"
    ],
    "years": [
      2023,
      2026
    ],
    "priority": "P1",
    "wordFamily": "exodus"
  },
  {
    "word": "haughty",
    "occurrences": 2,
    "papers": [
      "2025-Slot 4",
      "2026-Slot 4"
    ],
    "years": [
      2025,
      2026
    ],
    "priority": "P1",
    "wordFamily": "haughty"
  },
  {
    "word": "mendacious",
    "occurrences": 2,
    "papers": [
      "2022-Slot N/R",
      "2025-Slot 5"
    ],
    "years": [
      2022,
      2025
    ],
    "priority": "P1",
    "wordFamily": "mendaci"
  },
  {
    "word": "obfuscate",
    "occurrences": 2,
    "papers": [
      "2022-Slot N/R",
      "2024-Slot 5"
    ],
    "years": [
      2022,
      2024
    ],
    "priority": "P1",
    "wordFamily": "obfuscate"
  },
  {
    "word": "reckless",
    "occurrences": 2,
    "papers": [
      "2023-Slot 4",
      "2024-Slot 2"
    ],
    "years": [
      2023,
      2024
    ],
    "priority": "P1",
    "wordFamily": "reckles"
  },
  {
    "word": "retribution",
    "occurrences": 2,
    "papers": [
      "2024-Slot 3",
      "2025-Slot 5"
    ],
    "years": [
      2024,
      2025
    ],
    "priority": "P1",
    "wordFamily": "retribut-/repris-"
  },
  {
    "word": "sanguine",
    "occurrences": 2,
    "papers": [
      "2025-Slot 1",
      "2025-Slot 5"
    ],
    "years": [
      2025
    ],
    "priority": "P1",
    "wordFamily": "sanguine"
  },
  {
    "word": "taciturnity",
    "occurrences": 2,
    "papers": [
      "2024-Slot 3",
      "2025-Slot 4"
    ],
    "years": [
      2024,
      2025
    ],
    "priority": "P1",
    "wordFamily": "taciturn-"
  },
  {
    "word": "abandon",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "abandon"
  },
  {
    "word": "abase",
    "occurrences": 1,
    "papers": [
      "2026-Slot 3"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "abase"
  },
  {
    "word": "abominate",
    "occurrences": 1,
    "papers": [
      "2025-Slot 5"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "abominate"
  },
  {
    "word": "acclamation",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "acclam"
  },
  {
    "word": "acme",
    "occurrences": 1,
    "papers": [
      "2025-Slot 1"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "acme"
  },
  {
    "word": "advice",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "advice"
  },
  {
    "word": "ambivalent",
    "occurrences": 1,
    "papers": [
      "2025-Slot 2"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "ambivalent"
  },
  {
    "word": "ameliorate",
    "occurrences": 1,
    "papers": [
      "2024-Slot 3"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "ameliorate"
  },
  {
    "word": "aplomb",
    "occurrences": 1,
    "papers": [
      "2026-Slot 3"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "aplomb"
  },
  {
    "word": "astute",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "astute"
  },
  {
    "word": "august",
    "occurrences": 1,
    "papers": [
      "2023-Slot 4"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "august"
  },
  {
    "word": "axiom",
    "occurrences": 1,
    "papers": [
      "2025-Slot 4"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "axiom"
  },
  {
    "word": "beat around the bush",
    "occurrences": 1,
    "papers": [
      "2026-Slot N/R"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "beat around the bush"
  },
  {
    "word": "belligerent",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "belligerent"
  },
  {
    "word": "bemoan",
    "occurrences": 1,
    "papers": [
      "2026-Slot 4"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "bemoan"
  },
  {
    "word": "bite your tongue",
    "occurrences": 1,
    "papers": [
      "2023-Slot N/R"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "bite your tongue"
  },
  {
    "word": "blithe",
    "occurrences": 1,
    "papers": [
      "2024-Slot 3"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "blithe"
  },
  {
    "word": "boisterous",
    "occurrences": 1,
    "papers": [
      "NT-New Type"
    ],
    "years": [],
    "priority": "P2",
    "wordFamily": "boister"
  },
  {
    "word": "brief",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "brief"
  },
  {
    "word": "buoyant",
    "occurrences": 1,
    "papers": [
      "2025-Slot 5"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "buoyant"
  },
  {
    "word": "camouflage",
    "occurrences": 1,
    "papers": [
      "2023-Slot 1"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "camouflage"
  },
  {
    "word": "canny",
    "occurrences": 1,
    "papers": [
      "2024-Slot 4"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "canny"
  },
  {
    "word": "cantankerous",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "cantanker"
  },
  {
    "word": "catch a tartar",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "catch a tartar"
  },
  {
    "word": "chimerical",
    "occurrences": 1,
    "papers": [
      "2025-Slot 5"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "chimerical"
  },
  {
    "word": "coalesce",
    "occurrences": 1,
    "papers": [
      "2024-Slot 1"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "coalesce"
  },
  {
    "word": "commissioned",
    "occurrences": 1,
    "papers": [
      "2023-Slot 4"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "commission"
  },
  {
    "word": "condescended",
    "occurrences": 1,
    "papers": [
      "2025-Slot 4"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "condescend"
  },
  {
    "word": "construct",
    "occurrences": 1,
    "papers": [
      "2024-Slot 1"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "construct"
  },
  {
    "word": "contrary",
    "occurrences": 1,
    "papers": [
      "NT-New Type"
    ],
    "years": [],
    "priority": "P2",
    "wordFamily": "contrary"
  },
  {
    "word": "contrite",
    "occurrences": 1,
    "papers": [
      "2025-Slot 1"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "contrite"
  },
  {
    "word": "convalescent",
    "occurrences": 1,
    "papers": [
      "2026-Slot 2"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "convalescent"
  },
  {
    "word": "dainty",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "dainty"
  },
  {
    "word": "dance to someones tune",
    "occurrences": 1,
    "papers": [
      "2023-Slot N/R"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "dance to someones tune"
  },
  {
    "word": "debilitate",
    "occurrences": 1,
    "papers": [
      "2026-Slot 2"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "debilitate"
  },
  {
    "word": "deceit",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "deceit"
  },
  {
    "word": "decipher",
    "occurrences": 1,
    "papers": [
      "NT-New Type"
    ],
    "years": [],
    "priority": "P2",
    "wordFamily": "decipher"
  },
  {
    "word": "defendant",
    "occurrences": 1,
    "papers": [
      "2026-Slot 3"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "defendant"
  },
  {
    "word": "deify",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "deify"
  },
  {
    "word": "deride",
    "occurrences": 1,
    "papers": [
      "2026-Slot 4"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "deride"
  },
  {
    "word": "desecrate",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "desecrate"
  },
  {
    "word": "devoid",
    "occurrences": 1,
    "papers": [
      "2026-Slot 5"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "devoid"
  },
  {
    "word": "die in harness",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "die in harnes"
  },
  {
    "word": "dismal",
    "occurrences": 1,
    "papers": [
      "2026-Slot 2"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "dismal"
  },
  {
    "word": "efface",
    "occurrences": 1,
    "papers": [
      "NT-New Type"
    ],
    "years": [],
    "priority": "P2",
    "wordFamily": "efface"
  },
  {
    "word": "eloquent",
    "occurrences": 1,
    "papers": [
      "2026-Slot 3"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "eloquent"
  },
  {
    "word": "emancipate",
    "occurrences": 1,
    "papers": [
      "2025-Slot 1"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "emancipat-"
  },
  {
    "word": "encomium",
    "occurrences": 1,
    "papers": [
      "2023-Slot 1"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "encomium"
  },
  {
    "word": "enormous",
    "occurrences": 1,
    "papers": [
      "2023-Slot 4"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "enorm"
  },
  {
    "word": "entente",
    "occurrences": 1,
    "papers": [
      "2025-Slot 2"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "entente"
  },
  {
    "word": "ephemeral",
    "occurrences": 1,
    "papers": [
      "2026-Slot 1"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "ephemeral"
  },
  {
    "word": "exalt",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "exalt"
  },
  {
    "word": "exculpate",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "exculpate"
  },
  {
    "word": "extol",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "extol"
  },
  {
    "word": "fetter",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "fetter"
  },
  {
    "word": "fiendish",
    "occurrences": 1,
    "papers": [
      "2025-Slot 1"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "fiendish"
  },
  {
    "word": "fleeting",
    "occurrences": 1,
    "papers": [
      "2023-Slot 1"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "fleet"
  },
  {
    "word": "forlorn",
    "occurrences": 1,
    "papers": [
      "2025-Slot 3"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "forlorn"
  },
  {
    "word": "forsake",
    "occurrences": 1,
    "papers": [
      "NT-New Type"
    ],
    "years": [],
    "priority": "P2",
    "wordFamily": "forsake"
  },
  {
    "word": "fostering",
    "occurrences": 1,
    "papers": [
      "2026-Slot 6"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "foster"
  },
  {
    "word": "frugal",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "frugal"
  },
  {
    "word": "garish",
    "occurrences": 1,
    "papers": [
      "2024-Slot 3"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "garish"
  },
  {
    "word": "garrulous",
    "occurrences": 1,
    "papers": [
      "2026-Slot 4"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "garrul"
  },
  {
    "word": "gave me the cold shoulder",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "gave me the cold shoulder"
  },
  {
    "word": "guile",
    "occurrences": 1,
    "papers": [
      "2023-Slot 1"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "guile"
  },
  {
    "word": "hanging fire",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "hanging fire"
  },
  {
    "word": "harmony",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "harmony"
  },
  {
    "word": "imminent",
    "occurrences": 1,
    "papers": [
      "2026-Slot 1"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "imminent"
  },
  {
    "word": "impede",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "impede"
  },
  {
    "word": "implicate",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "implicate"
  },
  {
    "word": "incite",
    "occurrences": 1,
    "papers": [
      "2024-Slot 3"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "incite"
  },
  {
    "word": "inebriated",
    "occurrences": 1,
    "papers": [
      "2024-Slot 4"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "inebriat"
  },
  {
    "word": "initial",
    "occurrences": 1,
    "papers": [
      "2026-Slot 1"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "initial"
  },
  {
    "word": "intrepid",
    "occurrences": 1,
    "papers": [
      "2025-Slot 1"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "intrepi"
  },
  {
    "word": "irascible",
    "occurrences": 1,
    "papers": [
      "2024-Slot 4"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "irascible"
  },
  {
    "word": "keep ones temper",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "keep ones temper"
  },
  {
    "word": "lax",
    "occurrences": 1,
    "papers": [
      "2023-Slot 1"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "lax"
  },
  {
    "word": "leave no stone unturned",
    "occurrences": 1,
    "papers": [
      "2023-Slot N/R"
    ],
    "years": [
      2023
    ],
    "priority": "P2",
    "wordFamily": "leave no stone unturn"
  },
  {
    "word": "loquacious",
    "occurrences": 1,
    "papers": [
      "2024-Slot 3"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "talkative-family"
  },
  {
    "word": "ludicrous",
    "occurrences": 1,
    "papers": [
      "2026-Slot 5"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "ludicr"
  },
  {
    "word": "make clean breast of",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "make clean breast of"
  },
  {
    "word": "malleable",
    "occurrences": 1,
    "papers": [
      "2026-Slot 6"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "malleable"
  },
  {
    "word": "martinet",
    "occurrences": 1,
    "papers": [
      "2025-Slot 2"
    ],
    "years": [
      2025
    ],
    "priority": "P2",
    "wordFamily": "martinet"
  },
  {
    "word": "massive",
    "occurrences": 1,
    "papers": [
      "2026-Slot 6"
    ],
    "years": [
      2026
    ],
    "priority": "P2",
    "wordFamily": "mass"
  },
  {
    "word": "miserable",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "miserable"
  },
  {
    "word": "negligent",
    "occurrences": 1,
    "papers": [
      "2022-Slot N/R"
    ],
    "years": [
      2022
    ],
    "priority": "P2",
    "wordFamily": "negligent"
  },
  {
    "word": "niggard",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "niggar"
  },
  {
    "word": "offend",
    "occurrences": 1,
    "papers": [
      "2024-Slot 2"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "offend"
  },
  {
    "word": "ostracise",
    "occurrences": 1,
    "papers": [
      "2024-Slot 5"
    ],
    "years": [
      2024
    ],
    "priority": "P2",
    "wordFamily": "ostracis-"
  }
];

export const CET_PYQ_P3_OPTIONS: { word: string; optionAppearances: number; priority: 'P3' }[] = [
  {
    "word": "cheerful",
    "optionAppearances": 5,
    "priority": "P3"
  },
  {
    "word": "despise",
    "optionAppearances": 4,
    "priority": "P3"
  },
  {
    "word": "honest",
    "optionAppearances": 4,
    "priority": "P3"
  },
  {
    "word": "arrogant",
    "optionAppearances": 3,
    "priority": "P3"
  },
  {
    "word": "talkative",
    "optionAppearances": 3,
    "priority": "P3"
  },
  {
    "word": "cowardly",
    "optionAppearances": 3,
    "priority": "P3"
  },
  {
    "word": "peaceful",
    "optionAppearances": 3,
    "priority": "P3"
  },
  {
    "word": "glorify",
    "optionAppearances": 3,
    "priority": "P3"
  },
  {
    "word": "uncertain",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "permanent",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "disperse",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "rigid",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "humble",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "pacify",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "praise",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "concise",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "pitiable",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "insolent",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "strange",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "strong",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "little",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "tranquil",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "tepid",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "bashful",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "mournful",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "confused",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "restless",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "liberate",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "bellicose",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "appreciate",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "honour",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "pleasant",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "simplify",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "foolish",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "repent",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "divide",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "cemetery",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "recover",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "cautious",
    "optionAppearances": 2,
    "priority": "P3"
  },
  {
    "word": "scenic",
    "optionAppearances": 2,
    "priority": "P3"
  }
];

export const CET_PYQ_YEARS: string[] = ["2022", "2023", "2024", "2025", "2026", "Unspecified"];

export const CET_PYQ_SLOTS: string[] = ["New Type", "Slot 1", "Slot 2", "Slot 3", "Slot 4", "Slot 5", "Slot 6", "Slot N/R"];

export const CET_PYQ_CATEGORIES: string[] = ["Antonyms", "Contextual vocabulary", "Idioms and phrases", "Odd word out", "One-word substitutions", "Synonyms", "Word meanings"];
