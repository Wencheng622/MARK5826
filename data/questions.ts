import { Question } from "@/types";

export const questions: Question[] = [
  // ───────────────────────── Year 9–10 English Grammar & Reading Mastery ─────────────────────────
  {
    id: "q1",
    packageId: "pkg-english-mastery",
    topic: "Grammar",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question: "Which sentence is grammatically correct?",
    options: [
      {
        id: "A",
        text: "She go to school every day.",
        isCorrect: false,
        explanation:
          "This is not correct because the verb should be 'goes' when the subject is third-person singular.",
      },
      {
        id: "B",
        text: "She goes to school every day.",
        isCorrect: true,
        explanation:
          "This is correct because 'she' is third-person singular, so the verb needs the -s form.",
      },
      {
        id: "C",
        text: "She going to school every day.",
        isCorrect: false,
        explanation:
          "This is not correct because the sentence is missing an auxiliary verb and does not fit the present simple tense.",
      },
      {
        id: "D",
        text: "She gone to school every day.",
        isCorrect: false,
        explanation:
          "This is not correct because 'gone' is a past participle and cannot be used alone in the present simple tense.",
      },
    ],
    learningTip:
      "When describing daily routines with he, she, or it, remember to add -s or -es to the verb.",
  },
  {
    id: "q2",
    packageId: "pkg-english-mastery",
    topic: "Grammar",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question:
      "By the time the bell rang, the students ___ already packed their bags.",
    options: [
      {
        id: "A",
        text: "had",
        isCorrect: true,
        explanation:
          "This is correct because the packing happened before another past event (the bell ringing), which needs the past perfect tense 'had + past participle'.",
      },
      {
        id: "B",
        text: "have",
        isCorrect: false,
        explanation:
          "This is tempting because 'have' also pairs with a past participle, but it forms the present perfect, which does not show that one past action happened before another.",
      },
      {
        id: "C",
        text: "has",
        isCorrect: false,
        explanation:
          "This is not correct because 'has' only pairs with a singular subject, and it still would not correctly show the earlier-past timing needed here.",
      },
      {
        id: "D",
        text: "having",
        isCorrect: false,
        explanation:
          "This is not correct because 'having' cannot stand alone as the main verb of the sentence without an auxiliary verb.",
      },
    ],
    learningTip:
      "Use the past perfect ('had' + past participle) when one past action finished before another past action started.",
  },
  {
    id: "q3",
    packageId: "pkg-english-mastery",
    topic: "Grammar",
    difficulty: "Easy",
    estimatedTime: "45 sec",
    question: "Which sentence uses the apostrophe correctly?",
    options: [
      {
        id: "A",
        text: "The students books were left on the bus.",
        isCorrect: false,
        explanation:
          "This is not correct because a possessive noun needs an apostrophe — without it, the sentence looks like 'students' is just a plural describing word.",
      },
      {
        id: "B",
        text: "The student's book's were left on the bus.",
        isCorrect: false,
        explanation:
          "This is tempting because it uses apostrophes, but 'book's' incorrectly turns a simple plural into a possessive, which changes the meaning.",
      },
      {
        id: "C",
        text: "The students' books were left on the bus.",
        isCorrect: true,
        explanation:
          "This is correct because 'students' is plural and possessive, so the apostrophe goes after the s, while 'books' stays a simple plural.",
      },
      {
        id: "D",
        text: "The students books' were left on the bus.",
        isCorrect: false,
        explanation:
          "This is not correct because the apostrophe is placed on 'books', the object being possessed, instead of on 'students', the possessor.",
      },
    ],
    learningTip:
      "Ask yourself who owns what: the apostrophe belongs on the owner, not on the thing being owned.",
  },
  {
    id: "q4",
    packageId: "pkg-english-mastery",
    topic: "Reading",
    difficulty: "Medium",
    estimatedTime: "90 sec",
    question:
      "Read the passage: 'After the bushfires swept through the valley, dozens of local volunteers arrived with trailers of hay and water tanks for the surviving livestock. Many had never met the farmers before, but they stayed for weeks, rebuilding fences side by side with the families who had lost everything.' What can be inferred about the volunteers?",
    options: [
      {
        id: "A",
        text: "They were professional emergency workers paid by the government.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage describes them as local volunteers, not paid professionals, and gives no mention of government employment.",
      },
      {
        id: "B",
        text: "They were motivated by community spirit rather than personal connection.",
        isCorrect: true,
        explanation:
          "This is correct because the passage states many had never met the farmers before, yet they stayed for weeks helping — showing they acted out of community spirit, not prior friendship.",
      },
      {
        id: "C",
        text: "They only helped for a single afternoon before leaving.",
        isCorrect: false,
        explanation:
          "This is tempting if you skim quickly, but the passage clearly says they 'stayed for weeks', which contradicts a single afternoon.",
      },
      {
        id: "D",
        text: "They were more focused on livestock than on helping the farmers.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage shows them rebuilding fences 'side by side with the families', showing care for people as well as animals.",
      },
    ],
    learningTip:
      "For inference questions, look for details the passage implies rather than states directly — check every option against the exact wording.",
  },
  {
    id: "q5",
    packageId: "pkg-english-mastery",
    topic: "Reading",
    difficulty: "Medium",
    estimatedTime: "75 sec",
    question:
      "Read the passage: 'The old Manly ferry still leaves from Circular Quay every hour, its wooden decks worn smooth by generations of commuters. Tourists often photograph the harbour views, but for locals it is simply the fastest way home.' What is the main idea of this passage?",
    options: [
      {
        id: "A",
        text: "The ferry is a well-known tourist attraction with no other purpose.",
        isCorrect: false,
        explanation:
          "This option looks tempting because tourists are mentioned, but the passage also emphasises the ferry's everyday, practical role for locals.",
      },
      {
        id: "B",
        text: "The ferry serves both as a scenic attraction and a practical commute for locals.",
        isCorrect: true,
        explanation:
          "This is correct because the passage contrasts tourists photographing the views with locals using it simply as transport, showing it serves both roles.",
      },
      {
        id: "C",
        text: "The ferry is too old to be useful anymore.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage describes the ferry still running reliably every hour, not being unusable.",
      },
      {
        id: "D",
        text: "Locals dislike the ferry because of the tourists.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage never mentions locals disliking tourists — it only describes their different reasons for using the ferry.",
      },
    ],
    learningTip:
      "The main idea often sits in the sentence that connects two contrasting details — look for words like 'but' or 'however'.",
  },
  {
    id: "q6",
    packageId: "pkg-english-mastery",
    topic: "Reading",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question:
      "In the passage about the Manly ferry, what does the phrase 'worn smooth by generations of commuters' suggest about the ferry?",
    options: [
      {
        id: "A",
        text: "It has been in regular use for a very long time.",
        isCorrect: true,
        explanation:
          "This is correct because 'worn smooth' and 'generations of commuters' both suggest long-term, repeated use over many years.",
      },
      {
        id: "B",
        text: "It was recently renovated with new decking.",
        isCorrect: false,
        explanation:
          "This is not correct because 'worn smooth' describes gradual wear over time, which is the opposite of something recently renovated.",
      },
      {
        id: "C",
        text: "It is unsafe for daily passengers.",
        isCorrect: false,
        explanation:
          "This is tempting if 'worn' is read negatively, but the passage does not suggest safety issues — it simply highlights long history of use.",
      },
      {
        id: "D",
        text: "It is used only by tourists, not commuters.",
        isCorrect: false,
        explanation:
          "This is not correct because the phrase directly references 'commuters', showing regular local use.",
      },
    ],
    learningTip:
      "When a question asks about a specific phrase, re-read just the sentence around it rather than relying on your memory of the whole passage.",
  },
  {
    id: "q7",
    packageId: "pkg-english-mastery",
    topic: "Vocabulary",
    difficulty: "Easy",
    estimatedTime: "45 sec",
    question:
      "Choose the word that is closest in meaning to 'reluctant' in: 'She was reluctant to hand in her assignment early.'",
    options: [
      {
        id: "A",
        text: "eager",
        isCorrect: false,
        explanation:
          "This is not correct because 'eager' means keen or enthusiastic, which is the opposite of 'reluctant'.",
      },
      {
        id: "B",
        text: "unwilling",
        isCorrect: true,
        explanation:
          "This is correct because 'reluctant' means hesitant or unwilling to do something.",
      },
      {
        id: "C",
        text: "confused",
        isCorrect: false,
        explanation:
          "This is tempting because both words describe an internal state, but 'confused' is about understanding, not willingness.",
      },
      {
        id: "D",
        text: "prepared",
        isCorrect: false,
        explanation:
          "This is not correct because 'prepared' describes readiness, which does not match the hesitation shown by 'reluctant'.",
      },
    ],
    learningTip:
      "When checking synonyms, replace the word in the sentence and see if the meaning stays the same.",
  },
  {
    id: "q8",
    packageId: "pkg-english-mastery",
    topic: "Vocabulary",
    difficulty: "Medium",
    estimatedTime: "50 sec",
    question:
      "Which word best completes the sentence? 'The lab technician was extremely ___, checking every measurement twice before recording it.'",
    options: [
      {
        id: "A",
        text: "meticulous",
        isCorrect: true,
        explanation:
          "This is correct because 'meticulous' means showing great attention to detail, which matches checking every measurement twice.",
      },
      {
        id: "B",
        text: "careless",
        isCorrect: false,
        explanation:
          "This is not correct because 'careless' means lacking attention, which contradicts checking measurements twice.",
      },
      {
        id: "C",
        text: "spontaneous",
        isCorrect: false,
        explanation:
          "This is tempting because it is also a personality-style word, but 'spontaneous' means acting without planning, which does not fit careful checking.",
      },
      {
        id: "D",
        text: "impatient",
        isCorrect: false,
        explanation:
          "This is not correct because 'impatient' suggests rushing, which is the opposite of double-checking every measurement.",
      },
    ],
    learningTip:
      "Look for context clues in the rest of the sentence — the action described often hints at the exact meaning needed.",
  },

  // ───────────────────────── NSW Selective School Preparation ─────────────────────────
  {
    id: "q9",
    packageId: "pkg-nsw-selective",
    topic: "Reading",
    difficulty: "Medium",
    estimatedTime: "90 sec",
    question:
      "Read the passage: 'The Great Barrier Reef stretches over 2,300 kilometres and is home to thousands of marine species. Scientists monitor coral bleaching closely, as rising sea temperatures threaten this delicate ecosystem.' What is the passage mainly about?",
    options: [
      {
        id: "A",
        text: "The size and threats facing the Great Barrier Reef.",
        isCorrect: true,
        explanation:
          "This is correct because the passage mentions both the reef's scale (2,300 kilometres) and the threat of coral bleaching from rising temperatures.",
      },
      {
        id: "B",
        text: "A list of marine species found in Australia.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage mentions marine species only briefly and does not list them.",
      },
      {
        id: "C",
        text: "How scientists became marine biologists.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage never discusses how scientists chose their careers.",
      },
      {
        id: "D",
        text: "The history of the reef's discovery.",
        isCorrect: false,
        explanation:
          "This is tempting because the reef is old, but the passage focuses on its current size and present-day threats, not its discovery.",
      },
    ],
    learningTip:
      "For 'main idea' questions, summarise each sentence in a few words first, then find what they have in common.",
  },
  {
    id: "q10",
    packageId: "pkg-nsw-selective",
    topic: "Reading",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question:
      "In the same passage, why does the author most likely mention that scientists 'monitor coral bleaching closely'?",
    options: [
      {
        id: "A",
        text: "To show that coral bleaching is not a serious concern.",
        isCorrect: false,
        explanation:
          "This is not correct because monitoring 'closely' signals concern and importance, not a lack of concern.",
      },
      {
        id: "B",
        text: "To highlight the seriousness of the threat to the reef.",
        isCorrect: true,
        explanation:
          "This is correct because close monitoring by scientists signals that rising temperatures are a genuine, ongoing threat worth tracking carefully.",
      },
      {
        id: "C",
        text: "To explain how coral reproduces.",
        isCorrect: false,
        explanation:
          "This is tempting because it is a science-related detail, but coral reproduction is never discussed in the passage.",
      },
      {
        id: "D",
        text: "To describe a tourist activity.",
        isCorrect: false,
        explanation:
          "This is not correct because monitoring by scientists is a research activity, not a tourist activity.",
      },
    ],
    learningTip:
      "Author's purpose questions ask 'why include this detail?' — connect the detail back to the passage's overall message.",
  },
  {
    id: "q11",
    packageId: "pkg-nsw-selective",
    topic: "Mathematics",
    difficulty: "Medium",
    estimatedTime: "75 sec",
    question:
      "A jar contains red and blue marbles in the ratio 3:5. If there are 24 red marbles, how many blue marbles are there?",
    options: [
      {
        id: "A",
        text: "32",
        isCorrect: false,
        explanation:
          "This is not correct because it comes from dividing 24 by 3 and multiplying by 4 instead of 5 — check the ratio order carefully.",
      },
      {
        id: "B",
        text: "40",
        isCorrect: true,
        explanation:
          "This is correct because each 'part' equals 24 ÷ 3 = 8, so blue marbles = 8 × 5 = 40.",
      },
      {
        id: "C",
        text: "45",
        isCorrect: false,
        explanation:
          "This is tempting if you multiply 24 by 5 then divide by a wrong number, but it does not match the ratio scaling correctly.",
      },
      {
        id: "D",
        text: "15",
        isCorrect: false,
        explanation:
          "This is not correct because it would only be right if red and blue were swapped in the ratio.",
      },
    ],
    learningTip:
      "In ratio problems, always find the value of 'one part' first, then scale up to each quantity you need.",
  },
  {
    id: "q12",
    packageId: "pkg-nsw-selective",
    topic: "Mathematics",
    difficulty: "Easy",
    estimatedTime: "60 sec",
    question:
      "A rectangular garden bed is 4.5 metres long and 2 metres wide. What is its area?",
    options: [
      {
        id: "A",
        text: "6.5 m²",
        isCorrect: false,
        explanation:
          "This is not correct because it adds the length and width instead of multiplying them.",
      },
      {
        id: "B",
        text: "9 m²",
        isCorrect: true,
        explanation:
          "This is correct because area = length × width = 4.5 × 2 = 9 square metres.",
      },
      {
        id: "C",
        text: "13 m²",
        isCorrect: false,
        explanation:
          "This is tempting if you mistakenly double the perimeter formula instead of using area.",
      },
      {
        id: "D",
        text: "4.5 m²",
        isCorrect: false,
        explanation:
          "This is not correct because it only reflects the length, ignoring the width entirely.",
      },
    ],
    learningTip:
      "Remember: area of a rectangle is always length multiplied by width, not added.",
  },
  {
    id: "q13",
    packageId: "pkg-nsw-selective",
    topic: "Logical Reasoning",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question: "What comes next in the sequence? 2, 6, 12, 20, 30, ___",
    options: [
      {
        id: "A",
        text: "36",
        isCorrect: false,
        explanation:
          "This is tempting if you add a constant difference, but the gaps here actually increase by 2 each time, not stay constant.",
      },
      {
        id: "B",
        text: "40",
        isCorrect: false,
        explanation:
          "This is not correct because it overshoots the pattern — the correct next gap should be 12, not 10 more than the previous gap.",
      },
      {
        id: "C",
        text: "42",
        isCorrect: true,
        explanation:
          "This is correct because the differences increase by 2 each time (4, 6, 8, 10, 12), so 30 + 12 = 42.",
      },
      {
        id: "D",
        text: "32",
        isCorrect: false,
        explanation:
          "This is not correct because it only adds 2 instead of following the growing gap pattern.",
      },
    ],
    learningTip:
      "For number sequences, always write out the differences between terms first — a pattern often hides there.",
  },
  {
    id: "q14",
    packageId: "pkg-nsw-selective",
    topic: "Logical Reasoning",
    difficulty: "Hard",
    estimatedTime: "75 sec",
    question:
      "All Year 7 students at Riverside High study Science. Mia is a Year 7 student at Riverside High. Which conclusion is definitely true?",
    options: [
      {
        id: "A",
        text: "Mia studies Science.",
        isCorrect: true,
        explanation:
          "This is correct because the rule applies to all Year 7 students at that school, and Mia fits both conditions exactly.",
      },
      {
        id: "B",
        text: "Mia is the best Science student in her year.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage never compares students' performance, only whether they study the subject.",
      },
      {
        id: "C",
        text: "Mia does not study any other subjects.",
        isCorrect: false,
        explanation:
          "This is tempting if you over-extend the rule, but the statement only guarantees Science, not an exclusive subject list.",
      },
      {
        id: "D",
        text: "All students at Riverside High are in Year 7.",
        isCorrect: false,
        explanation:
          "This is not correct because the original statement describes Year 7 students specifically, not the whole school.",
      },
    ],
    learningTip:
      "In logic questions, only accept conclusions that must be true from the given facts — avoid adding your own assumptions.",
  },
  {
    id: "q15",
    packageId: "pkg-nsw-selective",
    topic: "Vocabulary",
    difficulty: "Medium",
    estimatedTime: "45 sec",
    question: "Which word is most nearly opposite to 'abundant'?",
    options: [
      {
        id: "A",
        text: "plentiful",
        isCorrect: false,
        explanation:
          "This is not correct because 'plentiful' is a synonym of 'abundant', not an opposite.",
      },
      {
        id: "B",
        text: "scarce",
        isCorrect: true,
        explanation:
          "This is correct because 'scarce' means in short supply, which is the opposite of 'abundant' (plentiful).",
      },
      {
        id: "C",
        text: "generous",
        isCorrect: false,
        explanation:
          "This is tempting because 'generous' also relates to giving freely, but it describes a person's behaviour, not quantity.",
      },
      {
        id: "D",
        text: "expensive",
        isCorrect: false,
        explanation:
          "This is not correct because price is unrelated to how much of something is available.",
      },
    ],
    learningTip:
      "For antonym questions, first define the given word clearly, then look for its direct opposite in meaning.",
  },
  {
    id: "q16",
    packageId: "pkg-nsw-selective",
    topic: "Vocabulary",
    difficulty: "Hard",
    estimatedTime: "50 sec",
    question:
      "Choose the best word: 'Despite the ___ evidence against him, the defendant maintained his innocence.'",
    options: [
      {
        id: "A",
        text: "compelling",
        isCorrect: true,
        explanation:
          "This is correct because 'compelling' means convincing or persuasive, which fits evidence strong enough to work against him.",
      },
      {
        id: "B",
        text: "irrelevant",
        isCorrect: false,
        explanation:
          "This is not correct because 'irrelevant' evidence would not need to be 'maintained against' with innocence — it would simply be dismissed.",
      },
      {
        id: "C",
        text: "scarce",
        isCorrect: false,
        explanation:
          "This is tempting because it is a plausible adjective for evidence, but 'scarce' evidence wouldn't create the strong contrast the sentence implies with 'despite'.",
      },
      {
        id: "D",
        text: "delayed",
        isCorrect: false,
        explanation:
          "This is not correct because timing is not the focus of the sentence — its strength or persuasiveness is.",
      },
    ],
    learningTip:
      "Words like 'despite' signal contrast — look for an adjective that creates tension with the rest of the sentence.",
  },

  // ───────────────────────── Australian Scholarship Exam Booster ─────────────────────────
  {
    id: "q17",
    packageId: "pkg-scholarship-booster",
    topic: "Vocabulary",
    difficulty: "Medium",
    estimatedTime: "45 sec",
    question:
      "Choose the word closest in meaning to 'candid' in: 'Her candid feedback helped the team improve quickly.'",
    options: [
      {
        id: "A",
        text: "honest",
        isCorrect: true,
        explanation:
          "This is correct because 'candid' means open and truthful, matching 'honest'.",
      },
      {
        id: "B",
        text: "harsh",
        isCorrect: false,
        explanation:
          "This is tempting because honest feedback can feel direct, but 'candid' describes truthfulness, not harshness.",
      },
      {
        id: "C",
        text: "vague",
        isCorrect: false,
        explanation:
          "This is not correct because 'vague' means unclear, which is the opposite of candid, direct feedback.",
      },
      {
        id: "D",
        text: "delayed",
        isCorrect: false,
        explanation:
          "This is not correct because timing is not related to the meaning of 'candid'.",
      },
    ],
    learningTip:
      "When unsure of a word, check whether the sentence shows a positive or negative outcome — 'helped the team improve' suggests a positive quality.",
  },
  {
    id: "q18",
    packageId: "pkg-scholarship-booster",
    topic: "Vocabulary",
    difficulty: "Hard",
    estimatedTime: "50 sec",
    question: "Which word means 'to make something less severe'?",
    options: [
      {
        id: "A",
        text: "aggravate",
        isCorrect: false,
        explanation:
          "This is not correct because 'aggravate' means to make something worse, the opposite of the intended meaning.",
      },
      {
        id: "B",
        text: "alleviate",
        isCorrect: true,
        explanation:
          "This is correct because 'alleviate' means to make a problem or symptom less severe.",
      },
      {
        id: "C",
        text: "accelerate",
        isCorrect: false,
        explanation:
          "This is tempting because it starts with the same letters, but 'accelerate' means to speed something up, unrelated to severity.",
      },
      {
        id: "D",
        text: "assimilate",
        isCorrect: false,
        explanation:
          "This is not correct because 'assimilate' means to absorb or blend in, which does not match reducing severity.",
      },
    ],
    learningTip:
      "Be careful with similar-sounding words — always check the root meaning rather than just the spelling.",
  },
  {
    id: "q19",
    packageId: "pkg-scholarship-booster",
    topic: "Reading",
    difficulty: "Medium",
    estimatedTime: "90 sec",
    question:
      "Read the passage: 'Applicants for the scholarship must submit a personal statement, two references, and a portfolio of recent work. Late submissions are only considered in exceptional circumstances, such as documented illness.' Based on the passage, which statement is true?",
    options: [
      {
        id: "A",
        text: "Late submissions are never accepted under any condition.",
        isCorrect: false,
        explanation:
          "This is not correct because the passage explicitly allows exceptions for documented illness.",
      },
      {
        id: "B",
        text: "A portfolio is optional for applicants.",
        isCorrect: false,
        explanation:
          "This is tempting if skimmed quickly, but the passage lists the portfolio as one of the required items, not optional.",
      },
      {
        id: "C",
        text: "Exceptional circumstances may allow a late submission.",
        isCorrect: true,
        explanation:
          "This is correct because the passage states late submissions are 'only considered in exceptional circumstances, such as documented illness'.",
      },
      {
        id: "D",
        text: "References are not required for this scholarship.",
        isCorrect: false,
        explanation:
          "This is not correct because two references are explicitly listed as a requirement.",
      },
    ],
    learningTip:
      "'True/false' passage questions reward re-checking the exact wording — do not rely on a general impression of the text.",
  },
  {
    id: "q20",
    packageId: "pkg-scholarship-booster",
    topic: "Reading",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question:
      "In the same passage, the word 'exceptional' most nearly means:",
    options: [
      {
        id: "A",
        text: "unusual or rare",
        isCorrect: true,
        explanation:
          "This is correct because 'exceptional circumstances' refers to rare situations that fall outside the normal rule.",
      },
      {
        id: "B",
        text: "excellent",
        isCorrect: false,
        explanation:
          "This is tempting because 'exceptional' can mean excellent in other contexts, but here it describes a rare situation, not quality.",
      },
      {
        id: "C",
        text: "expected",
        isCorrect: false,
        explanation:
          "This is not correct because 'exceptional' circumstances are the opposite of expected — they are the rare exception to the rule.",
      },
      {
        id: "D",
        text: "immediate",
        isCorrect: false,
        explanation:
          "This is not correct because timing is not part of the word's meaning here.",
      },
    ],
    learningTip:
      "Context can shift a word's usual meaning — always re-read the sentence around it before choosing.",
  },
  {
    id: "q21",
    packageId: "pkg-scholarship-booster",
    topic: "Logical Reasoning",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question:
      "If all scholarship winners study consistently, and Daniel does not study consistently, what can we conclude?",
    options: [
      {
        id: "A",
        text: "Daniel is not a scholarship winner.",
        isCorrect: true,
        explanation:
          "This is correct because if all winners study consistently, then anyone who does not study consistently cannot be a winner — this is valid logical reasoning.",
      },
      {
        id: "B",
        text: "Daniel will never win a scholarship.",
        isCorrect: false,
        explanation:
          "This is tempting because it feels similar, but the statement only describes the current situation, not future possibilities.",
      },
      {
        id: "C",
        text: "All non-winners do not study consistently.",
        isCorrect: false,
        explanation:
          "This is not correct because the original rule does not say anything about non-winners' study habits in general.",
      },
      {
        id: "D",
        text: "Daniel studies sometimes, just not consistently.",
        isCorrect: false,
        explanation:
          "This is not correct because this detail is not stated or implied — it assumes information not given.",
      },
    ],
    learningTip:
      "Practise reversing 'if A then B' statements: if B is false, then A must be false too.",
  },
  {
    id: "q22",
    packageId: "pkg-scholarship-booster",
    topic: "Logical Reasoning",
    difficulty: "Hard",
    estimatedTime: "75 sec",
    question: "What comes next in the pattern? A, C, F, J, O, ___",
    options: [
      {
        id: "A",
        text: "T",
        isCorrect: false,
        explanation:
          "This is tempting if you count too many letters ahead, but the growing-gap rule points to a different letter.",
      },
      {
        id: "B",
        text: "U",
        isCorrect: true,
        explanation:
          "This is correct because the gaps between letters increase by one each time (skip 1, 2, 3, 4, then 5), so from O, skipping 5 letters lands on U.",
      },
      {
        id: "C",
        text: "S",
        isCorrect: false,
        explanation:
          "This is not correct because it undercounts the growing gap pattern by one letter.",
      },
      {
        id: "D",
        text: "V",
        isCorrect: false,
        explanation:
          "This is not correct because it overshoots the pattern by one letter.",
      },
    ],
    learningTip:
      "For letter sequences, convert letters to numbers (A=1, B=2...) to reveal the numeric pattern more clearly.",
  },
  {
    id: "q23",
    packageId: "pkg-scholarship-booster",
    topic: "Mathematics",
    difficulty: "Medium",
    estimatedTime: "75 sec",
    question:
      "A scholarship fund grows by 8% each year. If it starts at $2,500, approximately how much will it be worth after one year?",
    options: [
      {
        id: "A",
        text: "$2,580",
        isCorrect: false,
        explanation:
          "This is not correct because it only adds a flat $80 rather than calculating 8% of $2,500.",
      },
      {
        id: "B",
        text: "$2,700",
        isCorrect: true,
        explanation:
          "This is correct because 8% of $2,500 is $200, and $2,500 + $200 = $2,700.",
      },
      {
        id: "C",
        text: "$2,750",
        isCorrect: false,
        explanation:
          "This is tempting if you round 8% up to 10%, but that overestimates the actual growth.",
      },
      {
        id: "D",
        text: "$3,000",
        isCorrect: false,
        explanation:
          "This is not correct because it treats the growth as 20%, far more than the stated 8%.",
      },
    ],
    learningTip:
      "To find a percentage increase, calculate the percentage of the original amount first, then add it back on.",
  },
  {
    id: "q24",
    packageId: "pkg-scholarship-booster",
    topic: "Mathematics",
    difficulty: "Easy",
    estimatedTime: "60 sec",
    question:
      "A test has 40 questions. A student answers 34 correctly. What is their accuracy percentage?",
    options: [
      {
        id: "A",
        text: "80%",
        isCorrect: false,
        explanation:
          "This is not correct because it rounds down too far from the actual calculation.",
      },
      {
        id: "B",
        text: "85%",
        isCorrect: true,
        explanation:
          "This is correct because 34 ÷ 40 = 0.85, which is 85%.",
      },
      {
        id: "C",
        text: "90%",
        isCorrect: false,
        explanation:
          "This is tempting as a common round number, but it does not match the exact calculation of 34 out of 40.",
      },
      {
        id: "D",
        text: "34%",
        isCorrect: false,
        explanation:
          "This is not correct because it mistakes the raw score for a percentage without dividing by the total.",
      },
    ],
    learningTip:
      "To calculate accuracy, always divide the number correct by the total number of questions, then convert to a percentage.",
  },

  // ───────────────────────── Year 11–12 Maths Methods Practice ─────────────────────────
  {
    id: "q25",
    packageId: "pkg-maths-methods",
    topic: "Mathematics",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question: "If f(x) = 2x² − 3x + 1, what is f(2)?",
    options: [
      {
        id: "A",
        text: "3",
        isCorrect: true,
        explanation:
          "This is correct because f(2) = 2(2)² − 3(2) + 1 = 8 − 6 + 1 = 3.",
      },
      {
        id: "B",
        text: "5",
        isCorrect: false,
        explanation:
          "This is tempting if you forget to square 2 before multiplying by 2, giving an incorrect first term.",
      },
      {
        id: "C",
        text: "9",
        isCorrect: false,
        explanation:
          "This is not correct because it likely comes from adding instead of subtracting the middle term.",
      },
      {
        id: "D",
        text: "1",
        isCorrect: false,
        explanation:
          "This is not correct because it ignores the first two terms of the function entirely.",
      },
    ],
    learningTip:
      "Always follow order of operations: square the input first, then multiply, then combine terms left to right.",
  },
  {
    id: "q26",
    packageId: "pkg-maths-methods",
    topic: "Mathematics",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question: "Solve for x: 3(x − 4) = 2x + 1",
    options: [
      {
        id: "A",
        text: "x = 13",
        isCorrect: true,
        explanation:
          "This is correct because expanding gives 3x − 12 = 2x + 1, so x = 13 after subtracting 2x and adding 12 to both sides.",
      },
      {
        id: "B",
        text: "x = 7",
        isCorrect: false,
        explanation:
          "This is tempting if you make a sign error while moving the 2x term across the equation.",
      },
      {
        id: "C",
        text: "x = -13",
        isCorrect: false,
        explanation:
          "This is not correct because it flips the sign of the correct answer, likely from an error while isolating x.",
      },
      {
        id: "D",
        text: "x = 5",
        isCorrect: false,
        explanation:
          "This is not correct because it does not satisfy the original equation when substituted back in.",
      },
    ],
    learningTip:
      "After solving an equation, substitute your answer back into the original to check it balances both sides.",
  },
  {
    id: "q27",
    packageId: "pkg-maths-methods",
    topic: "Mathematics",
    difficulty: "Medium",
    estimatedTime: "75 sec",
    question:
      "The gradient of a line passing through (1, 2) and (4, 11) is:",
    options: [
      {
        id: "A",
        text: "3",
        isCorrect: true,
        explanation:
          "This is correct because gradient = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.",
      },
      {
        id: "B",
        text: "9",
        isCorrect: false,
        explanation:
          "This is not correct because it uses only the change in y without dividing by the change in x.",
      },
      {
        id: "C",
        text: "1/3",
        isCorrect: false,
        explanation:
          "This is tempting because it inverts the correct fraction — remember gradient is rise over run, not run over rise.",
      },
      {
        id: "D",
        text: "4",
        isCorrect: false,
        explanation:
          "This is not correct because it doesn't correspond to any correct step in the gradient formula.",
      },
    ],
    learningTip:
      "Gradient = (change in y) ÷ (change in x) — write out both differences before dividing to avoid mixing them up.",
  },
  {
    id: "q28",
    packageId: "pkg-maths-methods",
    topic: "Mathematics",
    difficulty: "Hard",
    estimatedTime: "90 sec",
    question: "What is the derivative of f(x) = 3x² + 5x − 2?",
    options: [
      {
        id: "A",
        text: "6x + 5",
        isCorrect: true,
        explanation:
          "This is correct because using the power rule, the derivative of 3x² is 6x, of 5x is 5, and constants disappear.",
      },
      {
        id: "B",
        text: "3x + 5",
        isCorrect: false,
        explanation:
          "This is tempting if you forget to multiply the exponent by the coefficient when differentiating 3x².",
      },
      {
        id: "C",
        text: "6x − 2",
        isCorrect: false,
        explanation:
          "This is not correct because it drops the derivative of the 5x term and incorrectly keeps the constant.",
      },
      {
        id: "D",
        text: "6x + 5x",
        isCorrect: false,
        explanation:
          "This is not correct because the derivative of 5x is simply 5, not 5x.",
      },
    ],
    learningTip:
      "When differentiating, multiply each term's coefficient by its exponent, then reduce the exponent by one — constants always drop to zero.",
  },
  {
    id: "q29",
    packageId: "pkg-maths-methods",
    topic: "Logical Reasoning",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question:
      "If it is true that 'all functions that are linear have a constant gradient', and g(x) has a changing gradient, what can we conclude?",
    options: [
      {
        id: "A",
        text: "g(x) is not linear.",
        isCorrect: true,
        explanation:
          "This is correct because if all linear functions have a constant gradient, a changing gradient means g(x) cannot be linear.",
      },
      {
        id: "B",
        text: "g(x) must be quadratic.",
        isCorrect: false,
        explanation:
          "This is tempting because quadratics have changing gradients, but the statement only rules out linear — it doesn't confirm the exact type.",
      },
      {
        id: "C",
        text: "g(x) has no gradient at all.",
        isCorrect: false,
        explanation:
          "This is not correct because a 'changing' gradient still means a gradient exists, just not constant.",
      },
      {
        id: "D",
        text: "The original rule about linear functions must be false.",
        isCorrect: false,
        explanation:
          "This is not correct because the rule can remain true while simply not applying to g(x).",
      },
    ],
    learningTip:
      "Be careful not to over-conclude: ruling out one category doesn't always prove exactly which other category applies.",
  },
  {
    id: "q30",
    packageId: "pkg-maths-methods",
    topic: "Logical Reasoning",
    difficulty: "Hard",
    estimatedTime: "75 sec",
    question: "What comes next in the sequence? 1, 4, 9, 16, 25, ___",
    options: [
      {
        id: "A",
        text: "30",
        isCorrect: false,
        explanation:
          "This is tempting if you just add the previous gap (9) again, but the gaps themselves are increasing.",
      },
      {
        id: "B",
        text: "36",
        isCorrect: true,
        explanation:
          "This is correct because these are perfect squares (1², 2², 3², 4², 5²), so the next term is 6² = 36.",
      },
      {
        id: "C",
        text: "35",
        isCorrect: false,
        explanation:
          "This is not correct because it does not match any perfect square near this point in the sequence.",
      },
      {
        id: "D",
        text: "49",
        isCorrect: false,
        explanation:
          "This is not correct because 49 is 7², which skips ahead one term too many.",
      },
    ],
    learningTip:
      "When differences keep growing by odd numbers (3, 5, 7, 9...), suspect a perfect-square pattern.",
  },
  {
    id: "q31",
    packageId: "pkg-maths-methods",
    topic: "Logical Reasoning",
    difficulty: "Medium",
    estimatedTime: "60 sec",
    question:
      "Three friends, Ana, Ben, and Chloe, sit in a row. Ana is not at either end. Ben is to the left of Ana. What must be true?",
    options: [
      {
        id: "A",
        text: "The order is Ben, Ana, Chloe.",
        isCorrect: true,
        explanation:
          "This is correct because Ana must be in the middle (not at either end), and Ben must sit to her left, leaving Chloe on the right.",
      },
      {
        id: "B",
        text: "The order is Chloe, Ana, Ben.",
        isCorrect: false,
        explanation:
          "This is tempting because Ana is correctly in the middle, but this places Ben to the right of Ana, contradicting the clue.",
      },
      {
        id: "C",
        text: "The order is Ana, Ben, Chloe.",
        isCorrect: false,
        explanation:
          "This is not correct because it places Ana at an end, which directly contradicts the given condition.",
      },
      {
        id: "D",
        text: "The order cannot be determined.",
        isCorrect: false,
        explanation:
          "This is not correct because the two clues together are enough to fully determine one exact order.",
      },
    ],
    learningTip:
      "In seating/order puzzles, apply the most restrictive clue first (like 'not at either end') to narrow down positions quickly.",
  },
  {
    id: "q32",
    packageId: "pkg-maths-methods",
    topic: "Mathematics",
    difficulty: "Medium",
    estimatedTime: "75 sec",
    question:
      "A car travels 180 km in 2.5 hours. What is its average speed?",
    options: [
      {
        id: "A",
        text: "60 km/h",
        isCorrect: false,
        explanation:
          "This is tempting as a round number, but it does not match the exact division of distance by time.",
      },
      {
        id: "B",
        text: "72 km/h",
        isCorrect: true,
        explanation:
          "This is correct because average speed = distance ÷ time = 180 ÷ 2.5 = 72 km/h.",
      },
      {
        id: "C",
        text: "80 km/h",
        isCorrect: false,
        explanation:
          "This is not correct because it likely comes from dividing by 2 instead of 2.5.",
      },
      {
        id: "D",
        text: "450 km/h",
        isCorrect: false,
        explanation:
          "This is not correct because it multiplies distance and time instead of dividing.",
      },
    ],
    learningTip:
      "Average speed is always total distance divided by total time — double check you're dividing, not multiplying.",
  },
];

export const getQuestionsByPackage = (packageId: string) =>
  questions.filter((q) => q.packageId === packageId);

export const getQuestionsByTopic = (topic: string) =>
  questions.filter((q) => q.topic === topic);
