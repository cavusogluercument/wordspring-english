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
,...[
  {
    "topic": "Tenses",
    "rule": "Since + geçmiş başlangıç noktası, devam eden durumlarda present perfect.",
    "prompt": "Since 2020, the laboratory _____ several new methods.",
    "options": [
      "has developed",
      "develops",
      "will develop",
      "had develop"
    ],
    "answer": 0,
    "explanation": "Since 2020 geçmişten bugüne uzanan zaman dilimidir."
  },
  {
    "topic": "Tenses",
    "rule": "Past continuous geçmişte sürmekte olan eylemi anlatır.",
    "prompt": "While the researchers _____ the samples, the power went out.",
    "options": [
      "were examining",
      "have examined",
      "will examine",
      "examine"
    ],
    "answer": 0,
    "explanation": "While ile kesintiye uğrayan geçmiş eylem past continuous olur."
  },
  {
    "topic": "Passive Voice",
    "rule": "Modal passive: modal + be + V3.",
    "prompt": "The equipment must _____ before use.",
    "options": [
      "be calibrated",
      "calibrate",
      "be calibrating",
      "have calibrate"
    ],
    "answer": 0,
    "explanation": "Ekipman kalibre edilir; must be + V3."
  },
  {
    "topic": "Passive Voice",
    "rule": "Present perfect passive: has/have been + V3.",
    "prompt": "Several new guidelines _____ since January.",
    "options": [
      "have been published",
      "has published",
      "are publishing",
      "have publish"
    ],
    "answer": 0,
    "explanation": "Çoğul özne ve since ile have been published."
  },
  {
    "topic": "Conditionals",
    "rule": "Second conditional: if + past simple, would + V1.",
    "prompt": "If the device were cheaper, more laboratories _____ it.",
    "options": [
      "would purchase",
      "will purchased",
      "had purchased",
      "would purchasing"
    ],
    "answer": 0,
    "explanation": "Varsayımsal şimdiki durum için would + yalın fiil."
  },
  {
    "topic": "Conditionals",
    "rule": "Unless = if not.",
    "prompt": "The samples will deteriorate unless they _____ refrigerated.",
    "options": [
      "are",
      "were being",
      "will be",
      "would be"
    ],
    "answer": 0,
    "explanation": "Gerçek gelecek koşulunda unless yan cümlesi present simple alır."
  },
  {
    "topic": "Relative Clauses",
    "rule": "Whose sahiplik bildirir.",
    "prompt": "The scientist _____ research won the award works here.",
    "options": [
      "whose",
      "which",
      "whom",
      "where"
    ],
    "answer": 0,
    "explanation": "Research bilim insanına ait olduğundan whose gerekir."
  },
  {
    "topic": "Relative Clauses",
    "rule": "Where yer bildiren ilgi cümlesi kurar.",
    "prompt": "This is the laboratory _____ the experiments were conducted.",
    "options": [
      "where",
      "who",
      "whose",
      "what"
    ],
    "answer": 0,
    "explanation": "Where burada in which anlamındadır."
  },
  {
    "topic": "Noun Clauses",
    "rule": "Dolaylı sorularda düz cümle dizilimi kullanılır.",
    "prompt": "The team investigated why _____ so rapidly.",
    "options": [
      "the temperature had risen",
      "had the temperature risen",
      "did the temperature rise",
      "the temperature rising"
    ],
    "answer": 0,
    "explanation": "Why + özne + fiil; soru devrikliği kullanılmaz."
  },
  {
    "topic": "Noun Clauses",
    "rule": "That isim cümleciği başlatabilir.",
    "prompt": "The evidence suggests _____ the intervention was effective.",
    "options": [
      "that",
      "despite",
      "during",
      "because of"
    ],
    "answer": 0,
    "explanation": "Suggests that + tam cümle."
  },
  {
    "topic": "Modals",
    "rule": "Must have + V3 geçmişe ilişkin güçlü çıkarım.",
    "prompt": "The sealed container is empty; someone _____ it before sealing.",
    "options": [
      "must have emptied",
      "must emptying",
      "must to empty",
      "must has emptied"
    ],
    "answer": 0,
    "explanation": "Geçmişe ilişkin güçlü çıkarım must have + V3 ile kurulur."
  },
  {
    "topic": "Modals",
    "rule": "Need not + V1 zorunluluk olmadığını bildirir.",
    "prompt": "Participants need not _____ their names on the anonymous form.",
    "options": [
      "write",
      "to write",
      "writing",
      "written"
    ],
    "answer": 0,
    "explanation": "Modal need not ardından yalın fiil gelir."
  },
  {
    "topic": "Gerund & Infinitive",
    "rule": "Consider + V-ing.",
    "prompt": "The committee is considering _____ the protocol.",
    "options": [
      "revising",
      "to revise",
      "revise",
      "revised"
    ],
    "answer": 0,
    "explanation": "Consider fiilinden sonra gerund kullanılır."
  },
  {
    "topic": "Gerund & Infinitive",
    "rule": "Decide + to V1.",
    "prompt": "The team decided _____ the experiment.",
    "options": [
      "to repeat",
      "repeating",
      "repeat",
      "repeated"
    ],
    "answer": 0,
    "explanation": "Decide ardından to-infinitive gelir."
  },
  {
    "topic": "Conjunctions",
    "rule": "Despite + isim veya gerund.",
    "prompt": "_____ the limited budget, the project was completed.",
    "options": [
      "Despite",
      "Although",
      "Because",
      "Unless"
    ],
    "answer": 0,
    "explanation": "The limited budget isim grubudur; despite uygundur."
  },
  {
    "topic": "Conjunctions",
    "rule": "Whereas iki durum arasında karşıtlık kurar.",
    "prompt": "Copper conducts electricity well, _____ rubber is an insulator.",
    "options": [
      "whereas",
      "because of",
      "despite",
      "therefore of"
    ],
    "answer": 0,
    "explanation": "İki farklı özellik whereas ile karşılaştırılır."
  },
  {
    "topic": "Inversion",
    "rule": "Only after başta olduğunda ana cümle devrik olur.",
    "prompt": "Only after the data were checked _____ the report.",
    "options": [
      "did they publish",
      "they published",
      "they did published",
      "had they publishing"
    ],
    "answer": 0,
    "explanation": "Only after + yan cümle, did + özne + V1."
  },
  {
    "topic": "Inversion",
    "rule": "Hardly had + özne + V3 + when.",
    "prompt": "Hardly _____ the test begun when the equipment failed.",
    "options": [
      "had",
      "has",
      "did",
      "was"
    ],
    "answer": 0,
    "explanation": "Hardly had the test begun when... kalıbı."
  }
]];if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringGrammarDataV2=data;})(globalThis);