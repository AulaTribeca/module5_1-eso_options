(() => {
  "use strict";

  const QUESTIONS = [
    // Level 1: vocabulary, very easy
    { level: 1, category: "Animals", q: "What is the English word for \"oso\"?", options: ["bear", "bee", "bird", "beetle"], correct: 0, exp: "\"Oso\" is bear." },
    { level: 1, category: "Animals", q: "What is the English word for \"abeja\"?", options: ["bee", "beetle", "bear", "butterfly"], correct: 0, exp: "\"Abeja\" is bee. Beetle means \"escarabajo\"." },
    { level: 1, category: "Animals", q: "What is the English word for \"pájaro\"?", options: ["bird", "beach", "bee", "bear"], correct: 0, exp: "\"Pájaro\" is bird." },
    { level: 1, category: "Animals", q: "Which animal is a \"cow\"?", options: ["vaca", "caballo", "cerdo", "oveja"], correct: 0, exp: "Cow means \"vaca\"." },
    { level: 1, category: "Animals", q: "Which animal is a \"duck\"?", options: ["pato", "rana", "ratón", "tortuga"], correct: 0, exp: "Duck means \"pato\"." },
    { level: 1, category: "Nature", q: "What is the English word for \"playa\"?", options: ["beach", "forest", "hill", "lake"], correct: 0, exp: "Beach means \"playa\"." },
    { level: 1, category: "Nature", q: "What is the English word for \"río\"?", options: ["river", "ocean", "island", "valley"], correct: 0, exp: "River means \"río\"." },
    { level: 1, category: "Nature", q: "What is the English word for \"montaña\"?", options: ["mountain", "coast", "desert", "waterfall"], correct: 0, exp: "Mountain means \"montaña\"." },
    { level: 1, category: "Nature", q: "What is the English word for \"bosque\"?", options: ["forest", "beach", "volcano", "sand dune"], correct: 0, exp: "Forest means \"bosque\"." },
    { level: 1, category: "Science", q: "Which word means \"insecto\"?", options: ["insect", "mammal", "reptile", "amphibian"], correct: 0, exp: "Insect means \"insecto\"." },

    // Level 2: vocabulary and basic forms
    { level: 2, category: "Animals", q: "What is the plural of \"mouse\"?", options: ["mice", "mouses", "mousees", "mices"], correct: 0, exp: "The irregular plural is mouse, mice." },
    { level: 2, category: "Animals", q: "Which animal lives in the ocean?", options: ["whale", "horse", "rabbit", "cow"], correct: 0, exp: "A whale is a sea mammal." },
    { level: 2, category: "Animals", q: "Which animal is usually associated with a herd?", options: ["cow", "bee", "spider", "shark"], correct: 0, exp: "A herd is a group of animals such as cows, elephants or sheep." },
    { level: 2, category: "Nature", q: "Which word means \"isla\"?", options: ["island", "hill", "lake", "valley"], correct: 0, exp: "Island means \"isla\"." },
    { level: 2, category: "Nature", q: "Which word means \"cascada\"?", options: ["waterfall", "volcano", "coast", "ocean"], correct: 0, exp: "Waterfall means \"cascada\"." },
    { level: 2, category: "Science", q: "Which word means \"en peligro de extinción\"?", options: ["endangered", "survival", "further north", "view"], correct: 0, exp: "Endangered means \"en peligro de extinción\"." },
    { level: 2, category: "Science", q: "A frog is an...", options: ["amphibian", "mammal", "insect", "bird"], correct: 0, exp: "A frog is an amphibian." },
    { level: 2, category: "Science", q: "A snake is a...", options: ["reptile", "mammal", "bird", "fish"], correct: 0, exp: "A snake is a reptile." },
    { level: 2, category: "Past of be", q: "Choose the correct sentence.", options: ["I was at the beach yesterday.", "I were at the beach yesterday.", "I be at the beach yesterday.", "I is at the beach yesterday."], correct: 0, exp: "With I in the past, we use was." },
    { level: 2, category: "Past of be", q: "Choose the correct sentence.", options: ["They were in the forest.", "They was in the forest.", "They is in the forest.", "They be in the forest."], correct: 0, exp: "With they in the past, we use were." },

    // Level 3: regular past and was/were
    { level: 3, category: "Regular verbs", q: "Complete: Yesterday, they ___ the animals.", options: ["protected", "protect", "protects", "protecting"], correct: 0, exp: "In Past Simple affirmative, regular verbs take -ed: protect, protected." },
    { level: 3, category: "Regular verbs", q: "What is the Past Simple of \"destroy\"?", options: ["destroyed", "destroied", "destroyyed", "destroy"], correct: 0, exp: "Destroy ends in vowel + y, so we add -ed: destroyed." },
    { level: 3, category: "Regular verbs", q: "What is the Past Simple of \"change\"?", options: ["changed", "changeed", "changied", "changes"], correct: 0, exp: "Verbs ending in -e take -d: change, changed." },
    { level: 3, category: "Regular verbs", q: "What is the Past Simple of \"drag\"?", options: ["dragged", "draged", "dragied", "drag"], correct: 0, exp: "Drag doubles the final consonant before -ed: dragged." },
    { level: 3, category: "Regular verbs", q: "What is the Past Simple of \"happen\"?", options: ["happened", "happenned", "happen", "happend"], correct: 0, exp: "Happen is regular: happened. It does not double the final n here." },
    { level: 3, category: "Past of be", q: "Complete: The crocodile ___ very big.", options: ["was", "were", "are", "be"], correct: 0, exp: "The crocodile is singular, so the past form is was." },
    { level: 3, category: "Past of be", q: "Complete: The sharks ___ dangerous.", options: ["were", "was", "is", "be"], correct: 0, exp: "The sharks is plural, so the past form is were." },
    { level: 3, category: "Past of be", q: "Complete: She ___ happy with the prize.", options: ["was", "were", "did", "had"], correct: 0, exp: "With she, we use was." },
    { level: 3, category: "Past Simple", q: "Choose the correct negative sentence.", options: ["They didn’t protect the forest.", "They didn’t protected the forest.", "They don’t protected the forest.", "They wasn’t protect the forest."], correct: 0, exp: "After didn’t, the verb goes in the base form: didn’t protect." },
    { level: 3, category: "Past Simple", q: "Choose the correct question.", options: ["Did they save the whale?", "Did they saved the whale?", "Did they saves the whale?", "Were they save the whale?"], correct: 0, exp: "In Past Simple questions, use Did + subject + base verb." },

    // Level 4: there was/there were and negatives
    { level: 4, category: "There was / were", q: "Complete: ___ a dolphin in the ocean.", options: ["There was", "There were", "There are", "There be"], correct: 0, exp: "A dolphin is singular, so we use There was." },
    { level: 4, category: "There was / were", q: "Complete: ___ many bees near the flowers.", options: ["There were", "There was", "There is", "There be"], correct: 0, exp: "Many bees is plural, so we use There were." },
    { level: 4, category: "There was / were", q: "Choose the correct negative sentence.", options: ["There wasn’t a lake near the valley.", "There weren’t a lake near the valley.", "There didn’t a lake near the valley.", "There isn’t a lake yesterday."], correct: 0, exp: "A lake is singular, so the negative form is There wasn’t." },
    { level: 4, category: "There was / were", q: "Choose the correct question.", options: ["Were there many turtles?", "Was there many turtles?", "Did there were many turtles?", "There were many turtles?"], correct: 0, exp: "With plural nouns, the question is Were there...?" },
    { level: 4, category: "Past of be", q: "Complete: The elephants ___ in the desert.", options: ["weren’t", "wasn’t", "didn’t be", "not were"], correct: 0, exp: "Elephants is plural, so the correct negative is weren’t." },
    { level: 4, category: "Past Simple", q: "Transform to negative: \"She discovered a new island.\"", options: ["She didn’t discover a new island.", "She didn’t discovered a new island.", "She wasn’t discovered a new island.", "She don’t discover a new island."], correct: 0, exp: "Use didn’t + base verb: didn’t discover." },
    { level: 4, category: "Past Simple", q: "Transform to question: \"They created a hashtag.\"", options: ["Did they create a hashtag?", "Did they created a hashtag?", "Were they created a hashtag?", "Do they created a hashtag?"], correct: 0, exp: "Use Did + subject + base verb." },
    { level: 4, category: "Regular verbs", q: "What is the Past Simple of \"receive\"?", options: ["received", "receiveed", "receivied", "receives"], correct: 0, exp: "Receive ends in -e, so it takes -d: received." },
    { level: 4, category: "Regular verbs", q: "What is the Past Simple of \"succeed\"?", options: ["succeeded", "succeded", "succeed", "succeedied"], correct: 0, exp: "Succeed is regular: succeeded." },
    { level: 4, category: "Vocabulary", q: "Which word means \"premio\"?", options: ["prize", "view", "herd", "soon"], correct: 0, exp: "Prize means \"premio\"." },

    // Level 5: irregular verbs and translations
    { level: 5, category: "Irregular verbs", q: "What is the Past Simple of \"begin\"?", options: ["began", "begun", "begined", "begin"], correct: 0, exp: "Begin is irregular: begin, began." },
    { level: 5, category: "Irregular verbs", q: "What is the Past Simple of \"go\"?", options: ["went", "goed", "goes", "gone"], correct: 0, exp: "Go is irregular: go, went." },
    { level: 5, category: "Irregular verbs", q: "What is the Past Simple of \"have\"?", options: ["had", "haved", "has", "have"], correct: 0, exp: "Have is irregular: have, had." },
    { level: 5, category: "Irregular verbs", q: "What is the Past Simple of \"see\"?", options: ["saw", "seen", "seed", "seeed"], correct: 0, exp: "See is irregular: see, saw." },
    { level: 5, category: "Irregular verbs", q: "What is the Past Simple of \"hear\"?", options: ["heard", "heared", "heart", "hear"], correct: 0, exp: "Hear is irregular: hear, heard." },
    { level: 5, category: "Irregular verbs", q: "Choose the correct sentence.", options: ["I read a book last night.", "I readed a book last night.", "I did readed a book last night.", "I was read a book last night."], correct: 0, exp: "Read is irregular. The past spelling is read, pronounced /red/." },
    { level: 5, category: "Translation", q: "Translate: \"Ayer vimos una ballena.\"", options: ["Yesterday, we saw a whale.", "Yesterday, we see a whale.", "Yesterday, we saw a walrus.", "Yesterday, we were see a whale."], correct: 0, exp: "Vimos is saw. Ballena is whale." },
    { level: 5, category: "Translation", q: "Translate: \"Ellos fueron al lago la semana pasada.\"", options: ["They went to the lake last week.", "They goed to the lake last week.", "They were to the lake last week.", "They go to the lake last week."], correct: 0, exp: "Fueron, when it means went, is went. \"La semana pasada\" is last week." },
    { level: 5, category: "Translation", q: "Translate: \"Había tres ranas en el río.\"", options: ["There were three frogs in the river.", "There was three frogs in the river.", "There were three ducks in the river.", "There are three frogs yesterday."], correct: 0, exp: "Three frogs is plural, so use There were." },
    { level: 5, category: "Vocabulary", q: "Which word means \"morsa\"?", options: ["walrus", "whale", "shark", "turtle"], correct: 0, exp: "Walrus means \"morsa\". Whale means \"ballena\"." },

    // Level 6: corrections and grammar contrast
    { level: 6, category: "Error correction", q: "Find the correct version: \"Did she went to the beach?\"", options: ["Did she go to the beach?", "Did she was go to the beach?", "Did she goes to the beach?", "Was she went to the beach?"], correct: 0, exp: "After Did, use the base verb: go." },
    { level: 6, category: "Error correction", q: "Find the correct version: \"They wasn’t in the forest.\"", options: ["They weren’t in the forest.", "They didn’t in the forest.", "They wasn’t were in the forest.", "They not were in the forest."], correct: 0, exp: "With they, use were or weren’t." },
    { level: 6, category: "Error correction", q: "Find the correct version: \"There were a volcano on the island.\"", options: ["There was a volcano on the island.", "There were volcano on the island.", "There did a volcano on the island.", "There was volcanoes on the island."], correct: 0, exp: "A volcano is singular, so use There was." },
    { level: 6, category: "Error correction", q: "Find the correct version: \"The tiger didn’t disappeared.\"", options: ["The tiger didn’t disappear.", "The tiger wasn’t disappear.", "The tiger don’t disappeared.", "The tiger didn’t disappears."], correct: 0, exp: "After didn’t, the verb stays in the base form." },
    { level: 6, category: "Spelling", q: "Which past form follows the -y to -ied rule?", options: ["try, tried", "destroy, destroied", "play, plaied", "stay, staied"], correct: 0, exp: "Consonant + y changes to -ied. Vowel + y usually takes -ed, as in destroyed." },
    { level: 6, category: "Spelling", q: "Which spelling is correct?", options: ["planned", "planed", "planied", "plannd"], correct: 0, exp: "Plan doubles the final consonant: planned." },
    { level: 6, category: "Past Simple", q: "Complete: The explorers ___ the island in 2020.", options: ["discovered", "discover", "discovers", "were discover"], correct: 0, exp: "In affirmative Past Simple, use discovered." },
    { level: 6, category: "Past Simple", q: "Complete: The elephant ___ 6,000 kilos.", options: ["weighed", "weight", "weigh", "was weigh"], correct: 0, exp: "Weigh is a verb. Its Past Simple is weighed." },
    { level: 6, category: "Time expressions", q: "Choose the correct preposition: ___ 2019, they protected the beach.", options: ["In", "On", "At", "Ago"], correct: 0, exp: "Use in with years: in 2019." },
    { level: 6, category: "Time expressions", q: "Choose the correct preposition: ___ Monday, we saw a dolphin.", options: ["On", "In", "At", "Ago"], correct: 0, exp: "Use on with days: on Monday." },

    // Level 7: mixed grammar and time expressions
    { level: 7, category: "Time expressions", q: "Choose the correct sentence.", options: ["They arrived at 8 o’clock.", "They arrived on 8 o’clock.", "They arrived in 8 o’clock.", "They arrived ago 8 o’clock."], correct: 0, exp: "Use at with hours: at 8 o’clock." },
    { level: 7, category: "Time expressions", q: "Choose the correct sentence.", options: ["The turtle disappeared two years ago.", "The turtle disappeared ago two years.", "The turtle disappeared in two years ago.", "The turtle disappeared on two years ago."], correct: 0, exp: "The correct order is two years ago." },
    { level: 7, category: "There was / were", q: "Choose the best translation: \"No había muchos árboles en la isla.\"", options: ["There weren’t many trees on the island.", "There wasn’t many trees on the island.", "There didn’t many trees on the island.", "There weren’t much trees in the island."], correct: 0, exp: "Many trees is plural, so use There weren’t." },
    { level: 7, category: "Past Simple", q: "Choose the best translation: \"¿Recibiste el premio ayer?\"", options: ["Did you receive the prize yesterday?", "Did you received the prize yesterday?", "Were you receive the prize yesterday?", "Did you receive the view yesterday?"], correct: 0, exp: "Question form: Did + subject + base verb." },
    { level: 7, category: "Past Simple", q: "Choose the best translation: \"No esperábamos ver un tiburón.\"", options: ["We didn’t expect to see a shark.", "We didn’t expected to see a shark.", "We weren’t expect to see a shark.", "We didn’t expect seeing a shark."], correct: 0, exp: "Use didn’t + base verb. The expression here is expect to see." },
    { level: 7, category: "Past of be", q: "Choose the correct short answer: \"Were the zebras near the lake?\"", options: ["Yes, they were.", "Yes, they was.", "Yes, there were.", "Yes, they did."], correct: 0, exp: "The question uses Were + subject, so the short answer is Yes, they were." },
    { level: 7, category: "Past of be", q: "Choose the correct short answer: \"Was the beach clean?\"", options: ["No, it wasn’t.", "No, it weren’t.", "No, it didn’t.", "No, there wasn’t."], correct: 0, exp: "The question uses Was + subject, so the answer is No, it wasn’t." },
    { level: 7, category: "There was / were", q: "Choose the correct short answer: \"Were there snakes in the forest?\"", options: ["Yes, there were.", "Yes, they were.", "Yes, there was.", "Yes, it was."], correct: 0, exp: "For Were there...?, use Yes, there were or No, there weren’t." },
    { level: 7, category: "Vocabulary", q: "Which sentence uses \"further north\" correctly?", options: ["The island was further north than the coast.", "The island was further north the coast.", "The island further north went.", "The island was north further than."], correct: 0, exp: "Further north means \"más al norte\"." },
    { level: 7, category: "Vocabulary", q: "Which word means \"proteger\"?", options: ["protect", "endanger", "destroy", "crash"], correct: 0, exp: "Protect means \"proteger\". Endanger means \"poner en peligro\"." },

    // Level 8: reading and integrated grammar
    { level: 8, category: "Reading", q: "Read: \"Last year, a storm destroyed part of the coast, but volunteers protected the turtle eggs.\" What did the volunteers protect?", options: ["The turtle eggs", "The storm", "The coast", "The volunteers"], correct: 0, exp: "The text says volunteers protected the turtle eggs." },
    { level: 8, category: "Reading", q: "Read: \"There were five dolphins near the island, but there wasn’t a whale.\" Which sentence is true?", options: ["There were dolphins.", "There was a whale.", "There wasn’t an island.", "There were five whales."], correct: 0, exp: "The text says there were five dolphins and there wasn’t a whale." },
    { level: 8, category: "Reading", q: "Read: \"In 2018, scientists discovered a new insect in a forest.\" When did they discover it?", options: ["In 2018", "Last night", "Two years ago", "On Monday"], correct: 0, exp: "The time expression in the sentence is in 2018." },
    { level: 8, category: "Reading", q: "Read: \"The hikers heard a strange sound and saw a bear near the river.\" Which two verbs are irregular past forms?", options: ["heard and saw", "hikers and bear", "strange and near", "river and sound"], correct: 0, exp: "Heard is the past of hear, and saw is the past of see." },
    { level: 8, category: "Reading", q: "Read: \"A herd of elephants went to the lake because the weather changed.\" Which verb is regular?", options: ["changed", "went", "herd", "elephants"], correct: 0, exp: "Changed is regular. Went is irregular." },
    { level: 8, category: "Reading", q: "Read: \"The bird didn’t build a nest on the hill.\" What is the base verb after didn’t?", options: ["build", "built", "builded", "building"], correct: 0, exp: "After didn’t, use the base form: build." },
    { level: 8, category: "Translation", q: "Translate: \"Había arena en la playa, pero no había dunas.\"", options: ["There was sand on the beach, but there weren’t sand dunes.", "There were sand on the beach, but there wasn’t sand dunes.", "There was sand in the beach, but there wasn’t sand dunes.", "There did sand on the beach, but there didn’t sand dunes."], correct: 0, exp: "Sand is uncountable, so use There was. Sand dunes is plural, so use there weren’t." },
    { level: 8, category: "Grammar", q: "Choose the sentence that is fully correct.", options: ["Did the shark disappear last year?", "Did the shark disappeared last year?", "Was the shark disappear last year?", "Did disappeared the shark last year?"], correct: 0, exp: "Question form: Did + subject + base verb." },
    { level: 8, category: "Grammar", q: "Choose the sentence that is fully correct.", options: ["There was an endangered reptile near the river.", "There were an endangered reptile near the river.", "There was a endangered reptile near the river.", "There did an endangered reptile near the river."], correct: 0, exp: "Reptile is singular, so use There was. Before a vowel sound, use an: an endangered reptile." },
    { level: 8, category: "Vocabulary", q: "Which sentence uses \"survival\" correctly?", options: ["Water is important for animal survival.", "Water survivaled the animal.", "The animal was a survival yesterday.", "They survival the forest."], correct: 0, exp: "Survival is a noun. It means \"supervivencia\"." },

    // Level 9: advanced corrections and transformations
    { level: 9, category: "Transformation", q: "Change to negative: \"There were many mammals in the valley.\"", options: ["There weren’t many mammals in the valley.", "There wasn’t many mammals in the valley.", "There didn’t were many mammals in the valley.", "There weren’t much mammals in the valley."], correct: 0, exp: "Mammals is plural, so use there weren’t. With countable plural nouns, many is correct." },
    { level: 9, category: "Transformation", q: "Change to interrogative: \"The scientists invented a new machine.\"", options: ["Did the scientists invent a new machine?", "Did the scientists invented a new machine?", "Were the scientists invented a new machine?", "Invented the scientists a new machine?"], correct: 0, exp: "In Past Simple questions, use Did + subject + base verb." },
    { level: 9, category: "Mixed grammar", q: "Choose the only correct sentence.", options: ["They had a beautiful view of the ocean last night.", "They haved a beautiful view of the ocean last night.", "They were have a beautiful view of the ocean last night.", "They didn’t had a beautiful view of the ocean last night."], correct: 0, exp: "Have is irregular: had. In negative, it would be didn’t have." },
    { level: 9, category: "Mixed grammar", q: "Choose the only correct sentence.", options: ["The project began two months ago.", "The project begun two months ago.", "The project begined two months ago.", "The project did began two months ago."], correct: 0, exp: "Begin in Past Simple is began." },
    { level: 9, category: "Spelling", q: "Which group contains only correct Past Simple forms?", options: ["created, saved, dragged, received", "createed, saved, draged, received", "created, saveed, dragged, receivied", "creatted, saved, drag, received"], correct: 0, exp: "Created, saved, dragged and received are correct." },
    { level: 9, category: "Article + vocabulary", q: "Choose the correct sentence.", options: ["A bee is an insect, but a zebra is a mammal.", "A bee is a insect, but a zebra is an mammal.", "A bee is an mammal, but a zebra is a insect.", "Bee is insect, but zebra is mammal."], correct: 0, exp: "Use an before insect because it begins with a vowel sound. Zebra is a mammal." },
    { level: 9, category: "Reading", q: "Read: \"The old bridge crashed into the river in 1999, and people built a new one soon after.\" Which verb is irregular?", options: ["built", "crashed", "received", "protected"], correct: 0, exp: "Build is irregular: build, built." },
    { level: 9, category: "Reading", q: "Read: \"The island was small, but there were many endangered birds.\" Which statement is grammatically equivalent?", options: ["There were many birds in danger on the island.", "There was many birds in danger on the island.", "The island were small and endangered.", "There did many endangered birds."], correct: 0, exp: "Many birds is plural, so use there were." },
    { level: 9, category: "Correction", q: "Correct this sentence: \"They didn’t let the animals disappeared.\"", options: ["They didn’t let the animals disappear.", "They didn’t let the animals disappeared.", "They weren’t let the animals disappear.", "They didn’t let the animals disappearing."], correct: 0, exp: "After let, use the base form in this structure: let the animals disappear." },
    { level: 9, category: "Correction", q: "Correct this sentence: \"Was there many insects in the forest yesterday?\"", options: ["Were there many insects in the forest yesterday?", "Was there much insects in the forest yesterday?", "Did there were many insects in the forest yesterday?", "Were there much insect in the forest yesterday?"], correct: 0, exp: "Insects is plural, so the question begins Were there." },

    // Level 10: highest difficulty, writing style and integrated exam questions
    { level: 10, category: "Writing", q: "Choose the best short paragraph in the past.", options: ["Last week, we went to the coast. There were dolphins near the island, and we saw a whale.", "Last week, we go to the coast. There was dolphins near the island, and we see a whale.", "Last week, we went to the coast. There were dolphins near the island, and we see a whale.", "Last week, we goed to the coast. There were dolphins near the island, and we saw a whale."], correct: 0, exp: "The best paragraph consistently uses Past Simple and there were with plural dolphins." },
    { level: 10, category: "Writing", q: "Choose the best short paragraph in the past.", options: ["Yesterday, the students protected the beach. They collected rubbish and saved a turtle.", "Yesterday, the students protect the beach. They collected rubbish and save a turtle.", "Yesterday, the students protected the beach. They collect rubbish and saved a turtle.", "Yesterday, the students did protected the beach. They saved a turtle."], correct: 0, exp: "Protected, collected and saved are regular past forms. In affirmative sentences, do not use did + past." },
    { level: 10, category: "Integrated grammar", q: "Which answer correctly combines Past Simple, there was/were and a time expression?", options: ["In 2021, there was a fire in the forest and many animals disappeared.", "In 2021, there were a fire in the forest and many animals disappear.", "On 2021, there was a fire in the forest and many animals disappeared.", "In 2021, there did a fire in the forest and many animals disappeared."], correct: 0, exp: "Use in with years, there was with singular a fire, and disappeared in Past Simple." },
    { level: 10, category: "Integrated grammar", q: "Which sentence is correct and natural?", options: ["Did the scientists discover why the frogs disappeared?", "Did the scientists discovered why the frogs disappeared?", "Were the scientists discover why the frogs disappeared?", "Did the scientists discover why the frogs disappear yesterday?"], correct: 0, exp: "The first clause uses Did + base verb. The second verb is Past Simple because the frogs disappeared in the past." },
    { level: 10, category: "Translation", q: "Translate: \"¿Había un volcán en la isla hace muchos años?\"", options: ["Was there a volcano on the island many years ago?", "Were there a volcano on the island many years ago?", "Did there was a volcano on the island many years ago?", "Was there a volcano in the island many years ago?"], correct: 0, exp: "A volcano is singular: Was there...? With islands, on the island is the usual expression." },
    { level: 10, category: "Translation", q: "Translate: \"Los científicos no descubrieron el insecto en el desierto.\"", options: ["The scientists didn’t discover the insect in the desert.", "The scientists didn’t discovered the insect in the desert.", "The scientists weren’t discover the insect in the desert.", "The scientists didn’t discover the insect on the desert."], correct: 0, exp: "Use didn’t + base verb. For desert as a place, use in the desert." },
    { level: 10, category: "Correction", q: "Choose the sentence with no grammar mistake.", options: ["There weren’t any reptiles near the waterfall last month.", "There wasn’t any reptiles near the waterfall last month.", "There weren’t any reptile near the waterfall last month.", "There didn’t were any reptiles near the waterfall last month."], correct: 0, exp: "Reptiles is plural, so use there weren’t any reptiles." },
    { level: 10, category: "Correction", q: "Choose the sentence with no grammar mistake.", options: ["The rabbit didn’t weigh much when it was born.", "The rabbit didn’t weighed much when it was born.", "The rabbit wasn’t weigh much when it born.", "The rabbit didn’t weigh much when it were born."], correct: 0, exp: "After didn’t, use weigh. With it, use was." },
    { level: 10, category: "Reading", q: "Read: \"The campaign began in 2017. People created a hashtag, raised money and saved an endangered mammal.\" Which summary is correct?", options: ["The campaign started in 2017 and helped an endangered mammal.", "The campaign begins in 2017 and helped a reptile.", "The campaign began in 2017 and destroyed a mammal.", "The campaign started last night and saved an insect."], correct: 0, exp: "Began means started. The text says it saved an endangered mammal." },
    { level: 10, category: "Reading", q: "Read: \"At 6 o’clock, the storm ended. Soon, the birds returned to the coast.\" Which time expression is used correctly?", options: ["At 6 o’clock", "On 6 o’clock", "In 6 o’clock", "Ago 6 o’clock"], correct: 0, exp: "Use at with hours: at 6 o’clock." }
  ];

  const EXTRA_GRAMMAR_QUESTIONS = [
    { level: 1, category: "Past Simple", q: "Choose the correct sentence.", options: ["Yesterday, the tiger walked near the river.", "Yesterday, the tiger walk near the river.", "Yesterday, the tiger walks near the river.", "Yesterday, the tiger walking near the river."], correct: 0, exp: "Use Past Simple for a finished action in the past: walked." },
    { level: 1, category: "Past of be", q: "Choose the correct sentence.", options: ["The whale was in the ocean yesterday.", "The whale were in the ocean yesterday.", "The whale is in the ocean yesterday.", "The whale be in the ocean yesterday."], correct: 0, exp: "Use was with singular subjects in the past." },
    { level: 1, category: "Past Simple", q: "Choose the correct negative sentence.", options: ["The bee didn’t sting the boy.", "The bee didn’t stung the boy.", "The bee not sting the boy.", "The bee wasn’t sting the boy."], correct: 0, exp: "In negative Past Simple, use didn’t + base verb." },
    { level: 2, category: "Irregular verbs", q: "Choose the correct sentence.", options: ["Last week, we saw dolphins near the island.", "Last week, we seed dolphins near the island.", "Last week, we seen dolphins near the island.", "Last week, we see dolphins near the island."], correct: 0, exp: "The Past Simple of see is saw." },
    { level: 2, category: "Irregular verbs", q: "Choose the correct sentence.", options: ["The students went to the beach yesterday.", "The students goed to the beach yesterday.", "The students gone to the beach yesterday.", "The students go to the beach yesterday."], correct: 0, exp: "The Past Simple of go is went." },
    { level: 2, category: "Past Simple", q: "Transform to question: \"The scientists protected the turtle.\"", options: ["Did the scientists protect the turtle?", "Did the scientists protected the turtle?", "Were the scientists protect the turtle?", "Do the scientists protect the turtle?"], correct: 0, exp: "Questions in Past Simple use Did + subject + base verb." },
    { level: 3, category: "Irregular verbs", q: "Choose the correct sentence.", options: ["The campaign began last year.", "The campaign beginned last year.", "The campaign begun last year.", "The campaign begin last year."], correct: 0, exp: "The Past Simple of begin is began." },
    { level: 3, category: "Irregular verbs", q: "Choose the correct sentence.", options: ["The children had a great view from the mountain.", "The children haved a great view from the mountain.", "The children have a great view from the mountain yesterday.", "The children were have a great view from the mountain."], correct: 0, exp: "The Past Simple of have is had." },
    { level: 4, category: "Irregular verbs", q: "Choose the correct question.", options: ["Did you hear the birds last night?", "Did you heard the birds last night?", "Were you hear the birds last night?", "Do you heard the birds last night?"], correct: 0, exp: "Use did + base verb. The Past Simple of hear is heard, but after did we use hear." },
    { level: 5, category: "Past Simple", q: "Choose the correct sentence.", options: ["The zebra stopped near the lake.", "The zebra stoped near the lake.", "The zebra was stop near the lake.", "The zebra didn’t stopped near the lake."], correct: 0, exp: "Stop ends in consonant-vowel-consonant, so the final consonant doubles: stopped." },
    { level: 6, category: "Correction", q: "Choose the sentence with no grammar mistake.", options: ["The explorers didn’t discover a volcano on the island.", "The explorers didn’t discovered a volcano on the island.", "The explorers weren’t discover a volcano on the island.", "The explorers didn’t discovered a volcano in the island."], correct: 0, exp: "After didn’t, the verb stays in the base form: discover." }
  ];

  const QUESTION_POOL = QUESTIONS.concat(EXTRA_GRAMMAR_QUESTIONS);

  const ROUTE_PREFERENCES = {
    1: ["Past Simple", "Past of be", "Irregular verbs"],
    2: ["Irregular verbs", "Past Simple", "Past of be"],
    3: ["Irregular verbs", "Past Simple", "Past of be"],
    4: ["Past Simple", "Irregular verbs", "Transformation"],
    5: ["There was / were", "Past Simple", "Irregular verbs"],
    6: ["Translation", "Correction", "Past Simple"],
    7: ["Correction", "Past of be", "There was / were"],
    8: ["Integrated grammar", "Translation", "Correction"],
    9: ["Integrated grammar", "Reading", "Translation"],
    10: ["Integrated grammar", "Writing", "Correction", "Translation"]
  };

  const LETTERS = ["A", "B", "C", "D"];
  const PRIZES = [
    "Inicio", "100", "250", "500", "1.000", "2.000", "5.000", "10.000", "25.000", "50.000", "100.000"
  ];
  const SAFE_LEVELS = { 2: "Seguro 1", 5: "Seguro 2", 10: "Premio" };

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const els = {
    start: $("#screen-start"),
    game: $("#screen-game"),
    gameStage: $("#screen-game .stage"),
    form: $("#start-form"),
    playerName: $("#player-name"),
    rulesStart: $("#btn-rules-start"),
    exitStart: $("#btn-exit-start"),
    soundStart: $("#btn-sound-start"),
    soundStartLabel: $("#sound-start-label"),
    playerBadge: $("#player-badge"),
    timer: $("#timer"),
    ladder: $("#ladder"),
    questionMeta: $("#question-meta"),
    statusFlash: $("#status-flash"),
    questionText: $("#question-text"),
    answers: $$(".answer"),
    pause: $("#btn-pause"),
    restart: $("#btn-restart"),
    exitGame: $("#btn-exit-game"),
    lifelines: {
      audience: $("#lifeline-audience"),
      phone: $("#lifeline-phone"),
      fifty: $("#lifeline-fifty")
    },
    modalLayer: $("#modal-layer"),
    modalTitle: $("#modal-title"),
    modalBody: $("#modal-body"),
    modalActions: $("#modal-actions"),
    modalClose: $("#modal-close")
  };

  const Sound = {
    ctx: null,
    enabled: localStorage.getItem("ec_sound") !== "off",
    ticked: false,
    init() {
      if (!this.ctx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) this.ctx = new AudioContext();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    setEnabled(value) {
      this.enabled = value;
      localStorage.setItem("ec_sound", value ? "on" : "off");
      updateSoundLabel();
      if (value) this.play("toggle");
    },
    tone(freq, duration = 0.12, type = "sine", gain = 0.06, when = 0) {
      if (!this.enabled || !this.ctx) return;
      const t = this.ctx.currentTime + when;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      osc.connect(g).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    },
    noise(duration = 0.16, gain = 0.06) {
      if (!this.enabled || !this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const buffer = this.ctx.createBuffer(1, Math.max(1, Math.floor(sampleRate * duration)), sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
      const source = this.ctx.createBufferSource();
      const g = this.ctx.createGain();
      g.gain.value = gain;
      source.buffer = buffer;
      source.connect(g).connect(this.ctx.destination);
      source.start();
    },
    play(name) {
      this.init();
      if (!this.enabled || !this.ctx) return;
      if (name === "click") { this.tone(520, 0.06, "triangle", 0.035); this.tone(780, 0.07, "triangle", 0.025, 0.04); }
      if (name === "start") { [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.12, "sawtooth", 0.04, i * 0.08)); }
      if (name === "correct") { [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.18, "triangle", 0.06, i * 0.09)); }
      if (name === "wrong") { this.tone(180, 0.28, "sawtooth", 0.06); this.tone(110, 0.38, "sawtooth", 0.04, 0.12); this.noise(0.25, 0.025); }
      if (name === "tick") { this.tone(1000, 0.035, "square", 0.025); }
      if (name === "warning") { this.tone(740, 0.055, "square", 0.03); this.tone(480, 0.055, "square", 0.02, 0.055); }
      if (name === "lifeline") { [880, 660, 880].forEach((f, i) => this.tone(f, 0.10, "sine", 0.04, i * 0.07)); }
      if (name === "pause") { this.tone(330, 0.10, "triangle", 0.04); this.tone(247, 0.12, "triangle", 0.035, 0.08); }
      if (name === "victory") { [523, 659, 784, 1046, 1318].forEach((f, i) => this.tone(f, 0.22, "triangle", 0.07, i * 0.11)); }
      if (name === "toggle") { this.tone(600, 0.07, "sine", 0.035); }
    }
  };

  const state = {
    player: "",
    route: [],
    current: 0,
    timeLeft: 60,
    timerId: null,
    paused: false,
    answerLocked: false,
    hidden: new Set(),
    used: { audience: false, phone: false, fifty: false },
    review: [],
    modalShouldResume: false,
    inGame: false,
    best: JSON.parse(localStorage.getItem("ec_best") || "{}"),
    statusTimer: null
  };

  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch]));
  }

  function updateSoundLabel() {
    els.soundStartLabel.textContent = Sound.enabled ? "SOUND ON" : "SOUND OFF";
    els.soundStart.setAttribute("aria-label", Sound.enabled ? "Desactivar sonido" : "Activar sonido");
  }

  function setScreen(name) {
    els.start.classList.toggle("active", name === "start");
    els.game.classList.toggle("active", name === "game");
  }

  function buildLadder() {
    els.ladder.innerHTML = "";
    for (let level = 10; level >= 1; level--) {
      const row = document.createElement("div");
      row.className = "ladder-row";
      if (SAFE_LEVELS[level]) row.classList.add(level === 10 ? "top" : "safe");
      row.dataset.level = level;
      row.setAttribute("aria-label", `Nivel ${level}: ${SAFE_LEVELS[level] || PRIZES[level]}`);
      row.title = `Nivel ${level}: ${SAFE_LEVELS[level] || PRIZES[level]}`;
      row.innerHTML = `<span class="level">${level}</span><span class="gem">◆</span><span class="label">${SAFE_LEVELS[level] || PRIZES[level]}</span>`;
      els.ladder.appendChild(row);
    }
  }

  function updateLadder() {
    const currentLevel = state.current + 1;
    $$(".ladder-row").forEach((row) => {
      const level = Number(row.dataset.level);
      row.classList.toggle("current", level === currentLevel);
      row.classList.toggle("done", level < currentLevel);
    });
  }

  function getCurrentQuestion() {
    return state.route[state.current];
  }

  function shuffleQuestion(question) {
    const pairs = question.options.map((text, index) => ({ text, isCorrect: index === question.correct }));
    const shuffled = shuffle(pairs);
    return {
      ...question,
      options: shuffled.map((item) => item.text),
      correct: shuffled.findIndex((item) => item.isCorrect)
    };
  }

  function preferredPool(level) {
    const pool = QUESTION_POOL.filter((q) => q.level === level);
    const preferences = ROUTE_PREFERENCES[level] || [];
    for (const pref of preferences) {
      const matches = pool.filter((q) => q.category.toLowerCase().includes(pref.toLowerCase()));
      if (matches.length) return matches;
    }
    return pool;
  }

  function buildRoute() {
    const route = [];
    for (let level = 1; level <= 10; level++) {
      const pool = preferredPool(level);
      route.push(shuffleQuestion(shuffle(pool)[0]));
    }
    return route;
  }

  function flashStatus(message, type = "info", duration = 1000) {
    if (!els.statusFlash) return;
    clearTimeout(state.statusTimer);
    els.statusFlash.textContent = message;
    els.statusFlash.className = `status-flash ${type}`;
    void els.statusFlash.offsetWidth;
    els.statusFlash.classList.add("show");
    state.statusTimer = setTimeout(() => {
      if (!els.statusFlash) return;
      els.statusFlash.className = "status-flash";
      els.statusFlash.textContent = "";
    }, duration);
  }

  function advanceToNextQuestion() {
    els.gameStage.classList.add("advance-glow");
    setTimeout(() => els.gameStage.classList.remove("advance-glow"), 900);
    setTimeout(() => {
      state.current += 1;
      loadQuestion();
    }, 1050);
  }

  function startGame() {
    Sound.play("start");
    state.player = els.playerName.value.trim() || "Player";
    localStorage.setItem("ec_last_player", state.player);
    state.route = buildRoute();
    state.current = 0;
    state.review = [];
    state.used = { audience: false, phone: false, fifty: false };
    state.inGame = true;
    state.paused = false;
    Object.values(els.lifelines).forEach((btn) => btn.classList.remove("used"));
    els.playerBadge.textContent = `${state.player} · Module 5`;
    setScreen("game");
    closeModal(false);
    loadQuestion();
  }

  function loadQuestion() {
    const question = getCurrentQuestion();
    if (!question) return endGame(true);
    state.answerLocked = false;
    state.hidden = new Set();
    state.timeLeft = 60;
    state.paused = false;
    els.timer.classList.remove("warning", "danger");
    els.timer.textContent = "60";
    els.questionMeta.textContent = `Pregunta ${state.current + 1} de 10 · ${question.category}`;
    if (els.statusFlash) { els.statusFlash.className = "status-flash"; els.statusFlash.textContent = ""; }
    els.gameStage.classList.remove("advance-glow");
    els.questionText.textContent = question.q;
    els.questionText.classList.toggle("long", question.q.length > 110);
    els.answers.forEach((btn, index) => {
      btn.disabled = false;
      btn.classList.remove("hidden-option", "selected", "correct", "wrong");
      btn.querySelector(".answer-copy").textContent = question.options[index];
    });
    updateLadder();
    startTimer();
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(() => {
      if (state.paused || state.answerLocked) return;
      state.timeLeft -= 1;
      els.timer.textContent = String(state.timeLeft).padStart(2, "0");
      els.timer.classList.toggle("warning", state.timeLeft <= 15 && state.timeLeft > 5);
      els.timer.classList.toggle("danger", state.timeLeft <= 5);
      if (state.timeLeft <= 10 && state.timeLeft > 0) Sound.play(state.timeLeft <= 5 ? "warning" : "tick");
      if (state.timeLeft <= 0) timeOut();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
  }

  function timeOut() {
    stopTimer();
    state.answerLocked = true;
    Sound.play("wrong");
    revealAnswer(null);
    const q = getCurrentQuestion();
    state.review.push({ q, selected: null, ok: false, timeout: true, level: state.current + 1 });
    setTimeout(() => {
      openModal("Tiempo agotado", `<p>Se acabaron los 60 segundos.</p><p><strong>Respuesta correcta:</strong> ${LETTERS[q.correct]}. ${escapeHtml(q.options[q.correct])}</p><p>${escapeHtml(q.exp)}</p><p>Premio conseguido: <strong>${safePrizeLabel()}</strong>.</p>`, [
        { label: "Ver resumen", className: "gold", action: showReview },
        { label: "Nueva partida", action: startGame },
        { label: "Salir", className: "secondary", action: exitToStart }
      ], { allowClose: false });
    }, 850);
  }

  function chooseAnswer(index) {
    if (!state.inGame || state.answerLocked || state.hidden.has(index)) return;
    const q = getCurrentQuestion();
    state.answerLocked = true;
    stopTimer();
    Sound.play("click");
    els.answers[index].classList.add("selected");
    els.answers.forEach((btn) => btn.disabled = true);
    setTimeout(() => {
      const ok = index === q.correct;
      revealAnswer(index);
      state.review.push({ q, selected: index, ok, timeout: false, level: state.current + 1 });
      Sound.play(ok ? "correct" : "wrong");
      setTimeout(() => ok ? correctFlow(q) : wrongFlow(q, index), 920);
    }, 650);
  }

  function revealAnswer(selectedIndex) {
    const q = getCurrentQuestion();
    els.answers.forEach((btn, index) => {
      btn.classList.remove("selected");
      if (index === q.correct) btn.classList.add("correct");
      if (selectedIndex !== null && index === selectedIndex && index !== q.correct) btn.classList.add("wrong");
    });
  }

  function correctFlow(q) {
    const level = state.current + 1;
    if (level >= 10) {
      endGame(true);
      return;
    }
    flashStatus(`Correcto · nivel ${level}`, "good", 980);
    advanceToNextQuestion();
  }

  function wrongFlow(q, selectedIndex) {
    openModal("Respuesta incorrecta", `<p>Tu respuesta: <strong>${LETTERS[selectedIndex]}. ${escapeHtml(q.options[selectedIndex])}</strong></p><p>Respuesta correcta: <strong>${LETTERS[q.correct]}. ${escapeHtml(q.options[q.correct])}</strong></p><p>${escapeHtml(q.exp)}</p><p>Premio conseguido: <strong>${safePrizeLabel()}</strong>.</p>`, [
      { label: "Ver resumen", className: "gold", action: showReview },
      { label: "Nueva partida", action: startGame },
      { label: "Salir", className: "secondary", action: exitToStart }
    ], { allowClose: false });
  }

  function safePrizeLevel() {
    const answered = state.review.filter((r) => r.ok).length;
    if (answered >= 10) return 10;
    if (answered >= 5) return 5;
    if (answered >= 2) return 2;
    return 0;
  }

  function safePrizeLabel() {
    const level = safePrizeLevel();
    if (level === 10) return "Premio máximo";
    if (level === 5) return "Seguro 2";
    if (level === 2) return "Seguro 1";
    return "0 puntos";
  }

  function endGame(won, voluntary = false) {
    stopTimer();
    state.inGame = false;
    const correct = state.review.filter((r) => r.ok).length;
    const bestKey = state.player || "Player";
    const previousBest = Number(state.best[bestKey] || 0);
    if (correct > previousBest) {
      state.best[bestKey] = correct;
      localStorage.setItem("ec_best", JSON.stringify(state.best));
    }
    if (won) Sound.play("victory");
    const title = won ? "Premio máximo" : voluntary ? "Partida cerrada" : "Fin de la partida";
    const body = won
      ? `<p>Excelente, ${escapeHtml(state.player)}. Has completado las 10 preguntas del Module 5.</p><p>Resultado: <strong>${correct}/10</strong>. Premio: <strong>Premio máximo</strong>.</p>`
      : `<p>Resultado de ${escapeHtml(state.player)}: <strong>${correct}/10</strong>.</p><p>Premio conseguido: <strong>${safePrizeLabel()}</strong>.</p>`;
    openModal(title, body, [
      { label: "Ver resumen", className: "gold", action: showReview },
      { label: "Nueva partida", action: startGame },
      { label: "Salir", className: "secondary", action: exitToStart }
    ], { allowClose: false });
  }

  function showReview() {
    stopTimer();
    const rows = state.review.length ? state.review.map((item) => {
      const selected = item.selected === null ? "Sin respuesta" : `${LETTERS[item.selected]}. ${escapeHtml(item.q.options[item.selected])}`;
      const correct = `${LETTERS[item.q.correct]}. ${escapeHtml(item.q.options[item.q.correct])}`;
      return `<div class="review-item ${item.ok ? "ok" : "ko"}">
        <p><span class="tag">Nivel ${item.level}</span> <span class="tag">${escapeHtml(item.q.category)}</span></p>
        <p><strong>${escapeHtml(item.q.q)}</strong></p>
        <p class="small">Tu respuesta: ${selected}</p>
        <p class="small">Correcta: ${correct}</p>
        <p class="small">${escapeHtml(item.q.exp)}</p>
      </div>`;
    }).join("") : "<p>Todavía no hay respuestas registradas.</p>";
    const correct = state.review.filter((r) => r.ok).length;
    openModal("Resumen", `<p>Jugador: <strong>${escapeHtml(state.player || "Player")}</strong>. Aciertos: <strong>${correct}/${state.review.length}</strong>.</p><div class="review-list">${rows}</div>`, [
      { label: "Nueva partida", action: startGame },
      { label: "Salir", className: "secondary", action: exitToStart }
    ], { allowClose: true });
  }

  function openRules() {
    const bestName = els.playerName.value.trim() || localStorage.getItem("ec_last_player") || "Player";
    const best = state.best[bestName] ? `<p>Mejor marca guardada para <strong>${escapeHtml(bestName)}</strong>: <strong>${state.best[bestName]}/10</strong>.</p>` : "";
    openModal("Reglas del juego", `
      <p>Objetivo: completar 10 preguntas del Module 5 y llegar al premio máximo.</p>
      <ol>
        <li>Cada pregunta tiene cuatro opciones: A, B, C y D.</li>
        <li>Tienes 60 segundos por pregunta. Si el tiempo llega a cero, la partida termina.</li>
        <li>Las preguntas se centran sobre todo en la construcción correcta del pasado, incluidos los verbos irregulares, y usan el vocabulario del Module 5 como contexto.</li>
        <li>Hay tres comodines, cada uno de un solo uso: público, llamada y 50/50.</li>
        <li>Los niveles 2 y 5 funcionan como seguros. Si fallas después de alcanzarlos, conservas ese seguro.</li>
        <li>Puedes pausar, reiniciar o salir a la pantalla de inicio durante la partida.</li>
      </ol>
      <p>Atajos: A, B, C, D para responder; P para pausar; R para reiniciar; M para activar o desactivar sonido; Esc para cerrar una ventana.</p>
      ${best}
    `, [
      { label: "Entendido", className: "gold", action: () => closeModal(true) }
    ], { allowClose: true, pauseGame: state.inGame });
  }

  function pauseGame() {
    if (!state.inGame || state.answerLocked) return;
    state.paused = true;
    stopTimer();
    Sound.play("pause");
    openModal("Pausa", `<p>Partida pausada.</p><p>Jugador: <strong>${escapeHtml(state.player)}</strong>. Pregunta actual: <strong>${state.current + 1}/10</strong>. Tiempo restante: <strong>${state.timeLeft} segundos</strong>.</p>`, [
      { label: "Continuar", className: "gold", action: () => { closeModal(false); resumeGame(); } },
      { label: Sound.enabled ? "Silenciar" : "Activar sonido", className: "secondary", action: () => { Sound.setEnabled(!Sound.enabled); pauseGame(); } },
      { label: "Reiniciar", action: confirmRestart },
      { label: "Salir", className: "danger", action: confirmExit }
    ], { allowClose: false });
  }

  function resumeGame() {
    if (!state.inGame || state.answerLocked) return;
    state.paused = false;
    startTimer();
  }

  function confirmRestart() {
    stopTimer();
    openModal("Reiniciar partida", `<p>¿Quieres reiniciar la partida actual? Se perderá el progreso de esta ronda.</p>`, [
      { label: "Sí, reiniciar", className: "danger", action: startGame },
      { label: "Cancelar", className: "secondary", action: () => { closeModal(false); if (state.inGame && !state.answerLocked) resumeGame(); } }
    ], { allowClose: false });
  }

  function confirmExit() {
    stopTimer();
    openModal("Salir de la partida", `<p>¿Quieres volver a la pantalla de inicio? Se perderá el progreso de esta ronda.</p>`, [
      { label: "Sí, salir", className: "danger", action: exitToStart },
      { label: "Cancelar", className: "secondary", action: () => { closeModal(false); if (state.inGame && !state.answerLocked) resumeGame(); } }
    ], { allowClose: false });
  }

  function exitToStart() {
    stopTimer();
    state.inGame = false;
    state.answerLocked = false;
    closeModal(false);
    setScreen("start");
    els.playerName.focus();
  }

  function useFifty() {
    if (!canUseLife("fifty")) return;
    const q = getCurrentQuestion();
    const wrong = [0, 1, 2, 3].filter((i) => i !== q.correct && !state.hidden.has(i));
    const toHide = shuffle(wrong).slice(0, 2);
    toHide.forEach((i) => {
      state.hidden.add(i);
      els.answers[i].classList.add("hidden-option");
    });
    markLifeUsed("fifty");
    flashStatus("Comodín 50/50", "info", 900);
    resumeGame();
  }

  function useAudience() {
    if (!canUseLife("audience")) return;
    const q = getCurrentQuestion();
    const visible = [0, 1, 2, 3].filter((i) => !state.hidden.has(i));
    const level = state.current + 1;
    const baseCorrect = Math.max(42, Math.min(78, 82 - level * 3 + Math.floor(Math.random() * 8)));
    let remaining = 100 - baseCorrect;
    const wrongVisible = visible.filter((i) => i !== q.correct);
    const poll = { [q.correct]: baseCorrect };
    wrongVisible.forEach((i, idx) => {
      const value = idx === wrongVisible.length - 1 ? remaining : Math.max(3, Math.floor(Math.random() * (remaining / 2 + 7)));
      poll[i] = value;
      remaining -= value;
    });
    if (!visible.includes(q.correct)) poll[q.correct] = 0;
    const diff = 100 - Object.values(poll).reduce((a, b) => a + b, 0);
    poll[q.correct] = (poll[q.correct] || 0) + diff;
    markLifeUsed("audience");
    flashStatus("Comodín del público", "info", 900);
    const bars = [0, 1, 2, 3].map((i) => {
      const pct = state.hidden.has(i) ? 0 : Math.max(0, poll[i] || 0);
      return `<div class="poll-row"><strong>${LETTERS[i]}</strong><div class="poll-bar"><div class="poll-fill" style="width:${pct}%"></div></div><strong>${pct}%</strong></div>`;
    }).join("");
    openModal("Comodín del público", `<p>El público ha votado. Recuerda que es una ayuda, no una corrección automática.</p><div class="poll">${bars}</div>`, [
      { label: "Volver a la pregunta", className: "gold", action: () => { closeModal(false); resumeGame(); } }
    ], { allowClose: false });
  }

  function usePhone() {
    if (!canUseLife("phone")) return;
    const q = getCurrentQuestion();
    const visibleCorrect = !state.hidden.has(q.correct);
    const answer = visibleCorrect ? q.correct : [0, 1, 2, 3].find((i) => !state.hidden.has(i));
    const confidence = Math.max(63, 90 - (state.current + 1) * 3 + Math.floor(Math.random() * 9));
    markLifeUsed("phone");
    flashStatus("Comodín de la llamada", "info", 900);
    openModal("Comodín de la llamada", `<p>Tu contacto dice:</p><p><strong>\"Creo que la respuesta es ${LETTERS[answer]}: ${escapeHtml(q.options[answer])}. Mi seguridad es de aproximadamente ${confidence}%.\"</strong></p><p>Pista gramatical: ${escapeHtml(phoneHint(q))}</p>`, [
      { label: "Volver a la pregunta", className: "gold", action: () => { closeModal(false); resumeGame(); } }
    ], { allowClose: false });
  }

  function phoneHint(q) {
    const cat = q.category.toLowerCase();
    if (cat.includes("there")) return "Comprueba si el nombre es singular, incontable o plural.";
    if (cat.includes("past") || cat.includes("grammar") || cat.includes("transformation")) return "Recuerda: en preguntas y negativas con did, el verbo principal va en forma base.";
    if (cat.includes("spelling")) return "Fíjate en la terminación del verbo antes de añadir -ed.";
    if (cat.includes("reading")) return "Busca la información literal en el texto y evita cambiar el tiempo verbal.";
    if (cat.includes("vocabulary") || cat.includes("animals") || cat.includes("nature")) return "Piensa en el significado exacto de la palabra del Module 5.";
    return "Revisa sujeto, verbo y expresión temporal antes de responder.";
  }

  function canUseLife(name) {
    if (!state.inGame || state.answerLocked || state.used[name]) return false;
    Sound.play("lifeline");
    stopTimer();
    state.paused = true;
    return true;
  }

  function markLifeUsed(name) {
    state.used[name] = true;
    els.lifelines[name].classList.add("used");
  }

  function openModal(title, body, actions = [], options = {}) {
    const pauseGame = Boolean(options.pauseGame);
    const shouldResume = pauseGame && state.inGame && !state.answerLocked && !state.paused;
    if (pauseGame && state.inGame && !state.answerLocked) {
      state.paused = true;
      stopTimer();
    }
    state.modalShouldResume = shouldResume;
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = body;
    els.modalActions.innerHTML = "";
    actions.forEach((action) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = action.label;
      if (action.className) btn.className = action.className;
      btn.addEventListener("click", () => {
        Sound.play("click");
        action.action();
      });
      els.modalActions.appendChild(btn);
    });
    els.modalClose.style.display = options.allowClose === false ? "none" : "grid";
    els.modalLayer.classList.remove("hidden");
    const firstButton = els.modalActions.querySelector("button");
    setTimeout(() => (firstButton || els.modalClose).focus(), 0);
  }

  function closeModal(resumeIfNeeded = true) {
    const shouldResume = resumeIfNeeded && state.modalShouldResume;
    els.modalLayer.classList.add("hidden");
    state.modalShouldResume = false;
    if (shouldResume) resumeGame();
  }

  function bindEvents() {
    document.addEventListener("pointerdown", () => Sound.init(), { once: true });
    els.form.addEventListener("submit", (event) => {
      event.preventDefault();
      startGame();
    });
    els.rulesStart.addEventListener("click", () => { Sound.play("click"); openRules(); });
    els.exitStart.addEventListener("click", () => {
      Sound.play("click");
      openModal("Salir", `<p>El navegador suele bloquear el cierre automático de una pestaña abierta por el usuario. Puedes cerrar esta pestaña manualmente cuando termines.</p>`, [
        { label: "Entendido", className: "gold", action: () => closeModal(true) }
      ], { allowClose: true });
    });
    els.soundStart.addEventListener("click", () => Sound.setEnabled(!Sound.enabled));

    els.answers.forEach((btn) => {
      btn.addEventListener("click", () => chooseAnswer(Number(btn.dataset.index)));
    });
    els.pause.addEventListener("click", pauseGame);
    els.restart.addEventListener("click", () => { Sound.play("click"); confirmRestart(); });
    els.exitGame.addEventListener("click", () => { Sound.play("click"); confirmExit(); });
    els.lifelines.fifty.addEventListener("click", useFifty);
    els.lifelines.audience.addEventListener("click", useAudience);
    els.lifelines.phone.addEventListener("click", usePhone);
    els.modalClose.addEventListener("click", () => { Sound.play("click"); closeModal(true); });
    els.modalLayer.addEventListener("click", (event) => {
      if (event.target === els.modalLayer && els.modalClose.style.display !== "none") closeModal(true);
    });

    window.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if (!els.modalLayer.classList.contains("hidden")) {
        if (key === "escape" && els.modalClose.style.display !== "none") closeModal(true);
        return;
      }
      if (key === "m") { Sound.setEnabled(!Sound.enabled); return; }
      if (!state.inGame) return;
      if (["a", "b", "c", "d"].includes(key)) chooseAnswer(LETTERS.findIndex((l) => l.toLowerCase() === key));
      if (key === "p") pauseGame();
      if (key === "r") confirmRestart();
      if (key === "escape") confirmExit();
    });

    window.addEventListener("beforeunload", () => stopTimer());
  }

  function init() {
    buildLadder();
    bindEvents();
    updateSoundLabel();
    const lastPlayer = localStorage.getItem("ec_last_player");
    if (lastPlayer) els.playerName.value = lastPlayer;
    setScreen("start");
  }

  init();
})();
