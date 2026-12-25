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
],...[{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"By next June, the team _____ the project.","options":["will have completed","completed","has complete","completing","will completing"],"answer":0,"explanation":"Doğru yapı: will have completed. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Water _____ at 100°C at standard atmospheric pressure.","options":["boils","boiling","have boiled","is boil","boil"],"answer":0,"explanation":"Doğru yapı: boils. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Yesterday the researchers _____ the final report.","options":["submitted","submit","have submit","will submit","submitting"],"answer":0,"explanation":"Doğru yapı: submitted. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Look! The liquid _____ out of the container.","options":["is leaking","leak","has leak","will leaking","leaked yesterday"],"answer":0,"explanation":"Doğru yapı: is leaking. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"She _____ in this laboratory since 2021 and still works there.","options":["has worked","worked yesterday","will work","had work","working"],"answer":0,"explanation":"Doğru yapı: has worked. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Before the meeting began, the secretary _____ the agenda.","options":["had prepared","prepares","will prepare","has prepare","preparing"],"answer":0,"explanation":"Doğru yapı: had prepared. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"At 8 p.m. yesterday, the team _____ the experiment.","options":["was conducting","conducts","will conduct","has conduct","conducting"],"answer":0,"explanation":"Doğru yapı: was conducting. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"By the end of this decade, scientists _____ the survey, according to the schedule.","options":["will have finished","finished yesterday","have finish","finishing","finish yesterday"],"answer":0,"explanation":"Doğru yapı: will have finished. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"The instrument usually _____ automatically.","options":["operates","operate","operating","has operate","is operate"],"answer":0,"explanation":"Doğru yapı: operates. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Last week, the committee _____ the proposal.","options":["approved","approves","will approve","has approve","approving"],"answer":0,"explanation":"Doğru yapı: approved. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"Since the policy was introduced, costs _____ considerably.","options":["have fallen","falls","fall yesterday","has fallen","falling"],"answer":0,"explanation":"Doğru yapı: have fallen. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Tenses","rule":"Zaman belirteçleri ve olay sırası uygun zamanı belirler.","prompt":"At this time tomorrow, we _____ to the conference.","options":["will be travelling","travelled yesterday","have travel","travelling","had travel"],"answer":0,"explanation":"Doğru yapı: will be travelling. Zaman belirteçleri ve olay sırası uygun zamanı belirler."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"The results _____ by two independent reviewers yesterday.","options":["were checked","checked","was checked","checking","have checking"],"answer":0,"explanation":"Doğru yapı: were checked. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"The samples must _____ in a sterile container.","options":["be kept","keep","be keeping","kept","have keep"],"answer":0,"explanation":"Doğru yapı: be kept. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"A new clinic _____ next year, according to the plan.","options":["will be opened","will opening","will open it","has open","be opened"],"answer":0,"explanation":"Doğru yapı: will be opened. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"The documents have already _____ by the committee.","options":["been approved","approved them","being approved","be approve","approve"],"answer":0,"explanation":"Doğru yapı: been approved. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"The machine is _____ at the moment by a technician.","options":["being repaired","repairing itself yesterday","been repaired","be repaired","repair"],"answer":0,"explanation":"Doğru yapı: being repaired. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"All applicants should _____ of the decision.","options":["be informed","inform","be informing","informed them","have inform"],"answer":0,"explanation":"Doğru yapı: be informed. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Passive Voice","rule":"Edilgen yapı uygun zamanda be + V3 ile kurulur.","prompt":"The building _____ in 1998 by a local company.","options":["was constructed","constructed itself","is construct","has construct","were constructed"],"answer":0,"explanation":"Doğru yapı: was constructed. Edilgen yapı uygun zamanda be + V3 ile kurulur."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If water freezes, it _____.","options":["expands","would expanded","had expand","expanding","will expanded"],"answer":0,"explanation":"Doğru yapı: expands. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If the weather improves tomorrow, we _____ the fieldwork.","options":["will resume","resumed yesterday","would have resumed","resuming","had resumed"],"answer":0,"explanation":"Doğru yapı: will resume. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If I had more time now, I _____ the entire report.","options":["would read","will read yesterday","had read","reading","would have read yesterday"],"answer":0,"explanation":"Doğru yapı: would read. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If they had checked the device yesterday, they _____ the fault before the test.","options":["would have found","will find","finds","would finding","have find"],"answer":0,"explanation":"Doğru yapı: would have found. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"Unless the sample is contaminated, the test _____ as planned tomorrow.","options":["will proceed","proceeded yesterday","had proceed","proceeding","would have proceeded yesterday"],"answer":0,"explanation":"Doğru yapı: will proceed. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If the data were available now, we _____ the analysis immediately.","options":["could begin","could began","will began","had begin","beginning"],"answer":0,"explanation":"Doğru yapı: could begin. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Conditionals","rule":"Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir.","prompt":"If the driver had reacted sooner, the collision _____ avoided.","options":["might have been","might be yesterday","might have be","will been","was being tomorrow"],"answer":0,"explanation":"Doğru yapı: might have been. Koşul cümlelerinde gerçeklik ve zaman uyumu önemlidir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The researcher _____ led the study received an award.","options":["who","where","when","whose","what"],"answer":0,"explanation":"Doğru yapı: who. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The laboratory _____ equipment was damaged is closed.","options":["whose","who","when","what","whom"],"answer":0,"explanation":"Doğru yapı: whose. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The city _____ the conference took place is coastal.","options":["where","who","whose","what","whom"],"answer":0,"explanation":"Doğru yapı: where. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The year _____ the law was passed marked a turning point.","options":["when","who","whose","whom","what"],"answer":0,"explanation":"Doğru yapı: when. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The device, _____ weighs only 2 kg, is portable.","options":["which","that","who","where","what"],"answer":0,"explanation":"Doğru yapı: which. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The scientist to _____ the letter was addressed replied promptly.","options":["whom","whoever","which","where","whose"],"answer":0,"explanation":"Doğru yapı: whom. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Relative Clauses","rule":"İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir.","prompt":"The reason _____ she resigned remains unclear.","options":["why","who","whom","whose","what"],"answer":0,"explanation":"Doğru yapı: why. İlgi zamiri nitelenen sözcüğe ve yan cümledeki görevine göre seçilir."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"We do not know _____ the device failed.","options":["why","despite","during","although","because of"],"answer":0,"explanation":"Doğru yapı: why. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"The report explains _____ the process works.","options":["how","despite","during","unless","because of"],"answer":0,"explanation":"Doğru yapı: how. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"Nobody knows where _____.","options":["the samples are","are the samples","the samples is","is samples","samples being"],"answer":0,"explanation":"Doğru yapı: the samples are. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"It is essential _____ all staff follow the protocol.","options":["that","despite","during","because of","in spite of"],"answer":0,"explanation":"Doğru yapı: that. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"Researchers asked whether _____.","options":["the method was reliable","was the method reliable","the method reliable was","reliable was method","method being reliable"],"answer":0,"explanation":"Doğru yapı: the method was reliable. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"_____ the team discovered surprised everyone.","options":["What","Despite","During","Unless","Because of"],"answer":0,"explanation":"Doğru yapı: What. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Noun Clauses","rule":"İsim cümleciklerinde düz cümle dizilimi kullanılır.","prompt":"She explained why _____ the meeting.","options":["she had missed","had she missed","she miss yesterday","did she missed","she missing"],"answer":0,"explanation":"Doğru yapı: she had missed. İsim cümleciklerinde düz cümle dizilimi kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"All staff must _____ protective equipment.","options":["wear","wears","wearing","to wear","wore"],"answer":0,"explanation":"Doğru yapı: wear. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"The lights are off; they may _____ left already.","options":["have","has","had","having","to have"],"answer":0,"explanation":"Doğru yapı: have. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"You should _____ the instructions carefully.","options":["read","reads","reading","to read","have readed"],"answer":0,"explanation":"Doğru yapı: read. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"Visitors must not _____ this restricted area.","options":["enter","enters","entering","to enter","entered"],"answer":0,"explanation":"Doğru yapı: enter. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"The error could _____ been prevented.","options":["have","has","had","having","to have"],"answer":0,"explanation":"Doğru yapı: have. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"Participants need not _____ the form twice.","options":["complete","completes","completed","completing","to complete"],"answer":0,"explanation":"Doğru yapı: complete. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Modals","rule":"Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır.","prompt":"The device can _____ small changes in pressure.","options":["detect","detects","detecting","to detect","detected"],"answer":0,"explanation":"Doğru yapı: detect. Modal fiilden sonra yalın fiil; geçmiş çıkarımda modal + have + V3 kullanılır."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"After reviewing the safety protocol, the team decided _____ the experiment.","options":["to repeat","repeat","repeated","to repeating","repeats"],"answer":0,"explanation":"Doğru yapı: to repeat. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"She suggested _____ the results again.","options":["checking","to checking","check","checked","checks"],"answer":0,"explanation":"Doğru yapı: checking. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"They agreed _____ the report by Friday.","options":["to submit","submitting it yesterday","submit","submitted","to submitting"],"answer":0,"explanation":"Doğru yapı: to submit. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"The method involves _____ the samples.","options":["heating","to heat","heat","heated","heats"],"answer":0,"explanation":"Doğru yapı: heating. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"He refused _____ the document.","options":["to sign","sign","signed","to signing","signs"],"answer":0,"explanation":"Doğru yapı: to sign. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"We look forward to _____ your response.","options":["receiving","receive","received","receives","be receive"],"answer":0,"explanation":"Doğru yapı: receiving. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Gerund & Infinitive","rule":"Fiilin gerektirdiği gerund veya infinitive yapısı seçilir.","prompt":"The researchers managed _____ the problem.","options":["to solve","solve","solving","solved","to solving"],"answer":0,"explanation":"Doğru yapı: to solve. Fiilin gerektirdiği gerund veya infinitive yapısı seçilir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"_____ the sample was small, the findings were useful.","options":["Although","Because of","Despite of","During","In spite of"],"answer":0,"explanation":"Doğru yapı: Although. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The trial was delayed _____ a shortage of supplies.","options":["because of","although","whereas","unless","even though"],"answer":0,"explanation":"Doğru yapı: because of. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The device is inexpensive, _____ the older model is costly.","options":["whereas","because of","despite","during","in spite of"],"answer":0,"explanation":"Doğru yapı: whereas. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"_____ the heavy rain, the team continued working.","options":["Despite","Although","Even though","Whereas","Unless"],"answer":0,"explanation":"Doğru yapı: Despite. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The data were incomplete; _____, no firm conclusion was drawn.","options":["therefore","although","unless","whereas","despite"],"answer":0,"explanation":"Doğru yapı: therefore. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"_____ you follow the instructions, the device may malfunction.","options":["Unless","Despite","During","Because of","In spite of"],"answer":0,"explanation":"Doğru yapı: Unless. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The team worked carefully _____ avoid errors.","options":["in order to","although","despite","whereas","because of"],"answer":0,"explanation":"Doğru yapı: in order to. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"She stayed at home _____ she was ill.","options":["because","despite","during","because of","in spite of"],"answer":0,"explanation":"Doğru yapı: because. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The procedure is simple; _____, it requires precision.","options":["however","although","unless","whereas","despite"],"answer":0,"explanation":"Doğru yapı: however. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"_____ the cost is high, the benefits are substantial.","options":["Even though","Because of","Despite of","During","In spite of"],"answer":0,"explanation":"Doğru yapı: Even though. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The samples were refrigerated _____ they would remain stable.","options":["so that","despite","during","because of","in spite of"],"answer":0,"explanation":"Doğru yapı: so that. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Conjunctions","rule":"Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir.","prompt":"The study was cancelled _____ funding was withdrawn.","options":["because","despite","during","because of","in spite of"],"answer":0,"explanation":"Doğru yapı: because. Bağlaçlar neden, sonuç, koşul veya karşıtlık ilişkisini gösterir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Rarely _____ such clear evidence.","options":["do we see","we do see","we sees","we seeing","does we see"],"answer":0,"explanation":"Doğru yapı: do we see. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Not until midnight _____ the work.","options":["did they finish","they did finish","they finishes","did they finished","they finishing"],"answer":0,"explanation":"Doğru yapı: did they finish. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Only then _____ the problem.","options":["did she understand","she did understand","she understands yesterday","did she understood","she understanding"],"answer":0,"explanation":"Doğru yapı: did she understand. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Under no circumstances _____ the door be opened.","options":["should","it should","should it","does it","it does"],"answer":0,"explanation":"Doğru yapı: should. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"No sooner had the test ended _____ the alarm sounded.","options":["than","when","while","that","because"],"answer":0,"explanation":"Doğru yapı: than. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Seldom _____ such a rapid recovery.","options":["have doctors witnessed","doctors have witnessed","doctors witnessing","has doctors witnessed","doctors has witnessed"],"answer":0,"explanation":"Doğru yapı: have doctors witnessed. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."},{"topic":"Inversion","rule":"Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir.","prompt":"Little _____ about the consequences at the time.","options":["did they know","they did know","did they knew","they knowing","they knows"],"answer":0,"explanation":"Doğru yapı: did they know. Olumsuz veya sınırlayıcı ifade başa geldiğinde yardımcı fiil özneden önce gelir."}]];if(typeof module==="object"&&module.exports)module.exports=data;else root.WordSpringGrammarDataV2=data;})(globalThis);