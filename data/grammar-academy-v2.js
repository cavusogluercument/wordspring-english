(function(root){const data=[
  {
    "topic": "Tenses",
    "rule": "Past perfect, geçmişte başka bir olaydan önce tamamlanan eylemi anlatır.",
    "prompt": "By the time the trial ended, the team _____ all samples.",
    "options": [
      "had collected",
      "collects",
      "will collect",
      "is collecting"
    ],
    "answer": 0,
    "explanation": "By the time + geçmiş olay, önceki eylem için had + V3."
  },
  {
    "topic": "Passive Voice",
    "rule": "Edilgen yapı: be + V3.",
    "prompt": "The samples _____ at room temperature yesterday.",
    "options": [
      "stored",
      "were stored",
      "are storing",
      "have storing"
    ],
    "answer": 1,
    "explanation": "Yesterday geçmiş zamanı, samples ise edilgen yapıyı gerektirir."
  },
  {
    "topic": "Conditionals",
    "rule": "Third conditional: if + had V3, would have V3.",
    "prompt": "If the device had worked, we _____ the data.",
    "options": [
      "will obtain",
      "obtain",
      "would have obtained",
      "are obtaining"
    ],
    "answer": 2,
    "explanation": "Geçmişte gerçekleşmemiş koşul."
  },
  {
    "topic": "Relative Clauses",
    "rule": "Which nesne ve kavramları niteleyebilir.",
    "prompt": "The method, _____ was developed last year, is reliable.",
    "options": [
      "who",
      "where",
      "whose",
      "which"
    ],
    "answer": 3,
    "explanation": "Virgüllü ilgi cümlesinde method için which kullanılır."
  },
  {
    "topic": "Noun Clauses",
    "rule": "Whether, iki olasılık arasında belirsizlik bildirir.",
    "prompt": "It is unclear _____ the treatment will work.",
    "options": [
      "whether",
      "despite",
      "during",
      "unless"
    ],
    "answer": 0,
    "explanation": "Whether isim cümleciği başlatır."
  },
  {
    "topic": "Modals",
    "rule": "May + V1 olasılık bildirir.",
    "prompt": "The new approach _____ reduce costs.",
    "options": [
      "may to",
      "may",
      "may reducing",
      "may reduces"
    ],
    "answer": 1,
    "explanation": "Modal ardından yalın fiil gelir."
  },
  {
    "topic": "Gerund & Infinitive",
    "rule": "Avoid + V-ing; decide + to V1.",
    "prompt": "Researchers should avoid _____ conclusions too early.",
    "options": [
      "draw",
      "to draw",
      "drawing",
      "drawn"
    ],
    "answer": 2,
    "explanation": "Avoid fiilinden sonra gerund kullanılır."
  },
  {
    "topic": "Conjunctions",
    "rule": "Although zıtlık, therefore sonuç bildirir.",
    "prompt": "The sample was small; _____, the findings should be interpreted cautiously.",
    "options": [
      "although",
      "unless",
      "whereas",
      "therefore"
    ],
    "answer": 3,
    "explanation": "İkinci ifade ilk ifadenin sonucudur."
  },
  {
    "topic": "Inversion",
    "rule": "Never gibi olumsuz zarflar başta olduğunda yardımcı fiil özneden önce gelir.",
    "prompt": "Never before _____ such a result.",
    "options": [
      "have we observed",
      "we have observed",
      "we observing",
      "we observes"
    ],
    "answer": 0,
    "explanation": "Never before + yardımcı fiil + özne + V3."
  }
];if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringGrammarDataV2=data;})(globalThis);