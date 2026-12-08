// Question bank for the quiz page. Each category is shuffled and trimmed per round.
const qatarQuestions = {
  history: [
    {
      question: "When was Qatar's independence declared?",
      correct: "1971",
      incorrect: ["1965", "1980", "1950"],
      explanation: "Qatar declared its independence on September 3, 1971, after being a British protectorate."
    },
    {
      question: "Which ancient civilization influenced Qatar?",
      correct: "Dilmun",
      incorrect: ["Mesopotamia", "Indus Valley", "Phoenician"],
      explanation: "The Dilmun civilization, centered around Bahrain and Eastern Arabia, influenced Qatar's early history."
    },
    {
      question: "When did Qatar become a British protectorate?",
      correct: "1916",
      incorrect: ["1900", "1920", "1895"],
      explanation: "Qatar became a British protectorate in 1916, securing British protection from external threats."
    },
    {
      question: "Which country did Qatar initially have a conflict with over territory in the 19th century?",
      correct: "Bahrain",
      incorrect: ["Saudi Arabia", "UAE", "Oman"],
      explanation: "Qatar and Bahrain had territorial disputes, particularly over the Hawar Islands."
    },
    {
      question: "Who was the first ruler of Qatar?",
      correct: "Sheikh Mohammed bin Thani",
      incorrect: ["Sheikh Jassim bin Mohammed Al Thani", "Sheikh Tamim bin Hamad Al Thani", "Sheikh Khalifa bin Hamad Al Thani"],
      explanation: "Sheikh Mohammed bin Thani was the first ruler of Qatar, ruling from 1850 to 1878."
    },
    {
      question: "Which treaty established Qatar as a British protectorate?",
      correct: "The 1916 Treaty of Protection",
      incorrect: ["Treaty of Jeddah", "Treaty of Doha", "Treaty of Riyadh"],
      explanation: "The 1916 Treaty of Protection established Qatar as a British protectorate, safeguarding it from external threats."
    },
    {
      question: "In which year did Qatar become a member of the United Nations?",
      correct: "1971",
      incorrect: ["1960", "1980", "1990"],
      explanation: "Qatar became a member of the United Nations in 1971, the same year it gained independence."
    },
    {
      question: "Who was Qatar's first prime minister?",
      correct: "Sheikh Khalifa bin Hamad Al Thani",
      incorrect: ["Sheikh Abdullah bin Jassim Al Thani", "Sheikh Hamad bin Jassim Al Thani", "Sheikh Tamim bin Hamad Al Thani"],
      explanation: "Sheikh Khalifa bin Hamad Al Thani became Qatar's first prime minister in 1970, before becoming Emir in 1972."
    },
    {
      question: "Which was the first oil field discovered in Qatar?",
      correct: "Dukhan Field",
      incorrect: ["Al Shaheen Field", "Ras Laffan Field", "Bahrain Field"],
      explanation: "The Dukhan Field, discovered in 1939, was the first significant oil field in Qatar."
    },
    {
      question: "What was Qatar's main trade before oil was discovered?",
      correct: "Pearling",
      incorrect: ["Fishing", "Agriculture", "Silk Trade"],
      explanation: "Before oil, Qatar's economy was largely based on pearling and trade."
    },
    {
      question: "In which city was the 2022 FIFA World Cup final played?",
      correct: "Lusail",
      incorrect: ["Doha", "Al Wakrah", "Al Khor"],
      explanation: "The final between Argentina and France was played at Lusail Stadium on 18 December 2022."
    },
    {
      question: "When did Qatar first host the Gulf Cup of Nations?",
      correct: "1976",
      incorrect: ["1984", "1982", "1980"],
      explanation: "Qatar first hosted the Gulf Cup of Nations in 1976."
    },
    {
      question: "Which country did Qatar have a territorial dispute with in the 1990s?",
      correct: "Bahrain",
      incorrect: ["Saudi Arabia", "UAE", "Oman"],
      explanation: "Qatar and Bahrain had a territorial dispute over the Hawar Islands during the 1990s."
    },
    {
      question: "When did Qatar establish its first oil refinery?",
      correct: "1959",
      incorrect: ["1945", "1965", "1971"],
      explanation: "Qatar's first oil refinery was established in 1959 at the Dukhan oil field."
    },
    {
      question: "Which major event in the early 2000s boosted Qatar's international profile?",
      correct: "2006 Asian Games",
      incorrect: ["2002 World Cup", "1998 FIFA World Cup", "2010 Winter Olympics"],
      explanation: "Qatar's hosting of the 2006 Asian Games boosted its international profile."
    },
    {
      question: "Which famous event was held in Qatar in 2022?",
      correct: "FIFA World Cup",
      incorrect: ["Asian Cup", "Dubai World Expo", "Copa América"],
      explanation: "Qatar hosted the 2022 FIFA World Cup, making history as the first Middle Eastern country to do so."
    },
    {
      question: "What is the name of Qatar's giant offshore natural gas field?",
      correct: "North Field",
      incorrect: ["Dukhan Field", "Ghawar Field", "South Pars Field"],
      explanation: "The North Field, discovered in 1971, is the world's largest natural gas field. Iran's side of the same reservoir is called South Pars."
    },
    {
      question: "Which country did Qatar dispute maritime boundaries with in the 20th century?",
      correct: "Bahrain",
      incorrect: ["Saudi Arabia", "UAE", "Oman"],
      explanation: "Qatar had several maritime boundary disputes with Bahrain in the 20th century."
    },
    {
      question: "In what year did Qatar join the World Trade Organization?",
      correct: "1996",
      incorrect: ["2001", "1990", "1985"],
      explanation: "Qatar became a member of the World Trade Organization (WTO) in 1996."
    }
  ],
  landmarks: [
    {
      question: "What is the most iconic building in Doha?",
      correct: "Museum of Islamic Art",
      incorrect: ["Katara Cultural Village", "The Pearl", "Doha Tower"],
      explanation: "The Museum of Islamic Art, designed by I.M. Pei, is considered the most iconic building in Doha and houses a significant collection of Islamic art."
    },
    {
      question: "Which fort is famous in Al Zubarah?",
      correct: "Al Zubarah Fort",
      incorrect: ["Doha Fort", "Umm Salal Fort", "Barzan Towers"],
      explanation: "Al Zubarah Fort is a UNESCO World Heritage site and an important archaeological landmark in Qatar."
    },
    {
      question: "Which island is known for its luxury resorts in Qatar?",
      correct: "The Pearl-Qatar",
      incorrect: ["Banana Island", "Palm Jumeirah", "Al Reem Island"],
      explanation: "The Pearl-Qatar is a man-made island known for its luxury residences and resorts."
    },
    {
      question: "What is the name of the traditional market in Doha?",
      correct: "Souq Waqif",
      incorrect: ["Souq Al Qais", "Doha Bazaar", "Al Mubarakiya"],
      explanation: "Souq Waqif is a traditional market in Doha known for its vibrant atmosphere and local goods."
    },
    {
      question: "Which museum in Qatar showcases artifacts from ancient civilizations?",
      correct: "National Museum of Qatar",
      incorrect: ["Museum of Islamic Art", "Qatar Museum of Modern Art", "Doha Art Gallery"],
      explanation: "The National Museum of Qatar showcases artifacts and exhibits related to the history and heritage of Qatar."
    },
    {
      question: "What is the tallest building in Doha?",
      correct: "Aspire Tower",
      incorrect: ["Doha Tower", "The Gate Mall", "Al Bidda Tower"],
      explanation: "Aspire Tower, also known as the Torch, is the tallest building in Doha, standing at 300 meters."
    },
    {
      question: "What is the famous cultural village in Qatar?",
      correct: "Katara Cultural Village",
      incorrect: ["Al Reem Island", "Doha Corniche", "The Pearl-Qatar"],
      explanation: "Katara Cultural Village is a hub for arts and culture in Doha, offering theaters, galleries, and more."
    },
    {
      question: "Which tower is known as the ‘Torch’ in Doha?",
      correct: "Aspire Tower",
      incorrect: ["Doha Tower", "Al Bidda Tower", "West Bay Tower"],
      explanation: "Aspire Tower, also known as the Torch, is a well-known landmark in Doha and was used for the 2006 Asian Games."
    },
    {
      question: "What is the name of the large shopping mall in Doha?",
      correct: "Villaggio Mall",
      incorrect: ["The Mall of Qatar", "Doha Mall", "City Center Mall"],
      explanation: "Villaggio Mall is a popular shopping destination in Doha, featuring Venetian-style canals and a wide variety of stores."
    },
    {
      question: "Which beach resort is located on an artificial island in Doha?",
      correct: "Banana Island Resort",
      incorrect: ["The Pearl-Qatar", "Al Hazm Mall", "Al Maha Island"],
      explanation: "Banana Island Resort is a luxury resort located on an artificial island just off the coast of Doha."
    },
    {
      question: "Which tower in Doha is famous for its unique twisting design?",
      correct: "Doha Tower",
      incorrect: ["Aspire Tower", "West Bay Tower", "Al Reem Tower"],
      explanation: "Doha Tower is known for its unique twisting design and is a prominent feature of the city’s skyline."
    },
    {
      question: "Which traditional Qatari house is open to the public as a museum?",
      correct: "The House of Sheikh Abdullah bin Jassim Al Thani",
      incorrect: ["Al Zubarah Fort", "Qatar National Museum", "Doha Fort"],
      explanation: "The House of Sheikh Abdullah bin Jassim Al Thani is a traditional Qatari house that has been converted into a museum."
    },
    {
      question: "What is the landmark in Doha known for its futuristic architecture?",
      correct: "Qatar National Convention Centre",
      incorrect: ["The Gate Mall", "Doha Tower", "Museum of Islamic Art"],
      explanation: "The Qatar National Convention Centre is known for its striking modern architecture and serves as a venue for international conferences."
    },
    {
      question: "What is the largest park in Doha?",
      correct: "Al Bida Park",
      incorrect: ["Doha Corniche", "Al Wakra Park", "Musherib Park"],
      explanation: "Al Bida Park is the largest park in Doha and a popular spot for leisure and outdoor activities."
    },
    {
      question: "What is the famous mall located in Lusail?",
      correct: "Lusail Marina Mall",
      incorrect: ["Doha Mall", "Villaggio Mall", "The Pearl-Qatar"],
      explanation: "Lusail Marina Mall is a major shopping mall located in the Lusail city development."
    }
  ],

  rulers: [
  {
    question: "Who is the current Emir of Qatar?",
    correct: "Sheikh Tamim bin Hamad Al Thani",
    incorrect: ["Sheikh Hamad bin Khalifa Al Thani", "Sheikh Khalifa bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Tamim bin Hamad Al Thani became the Emir of Qatar on 25 June 2013, after his father Sheikh Hamad bin Khalifa Al Thani abdicated."
  },
  {
    question: "Who founded modern Qatar?",
    correct: "Sheikh Jassim bin Mohammed Al Thani",
    incorrect: ["Sheikh Abdullah bin Jassim Al Thani", "Sheikh Hamad bin Abdullah", "Sheikh Tamim bin Hamad"],
    explanation: "Sheikh Jassim bin Mohammed Al Thani is considered the founder of modern Qatar, uniting the peninsula's tribes after he became ruler in 1878."
  },
  {
    question: "Who became Emir of Qatar in 1972 and ruled until 1995?",
    correct: "Sheikh Khalifa bin Hamad Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani", "Sheikh Hamad bin Khalifa Al Thani"],
    explanation: "Sheikh Khalifa bin Hamad Al Thani became Emir in February 1972 and ruled until 1995."
  },
  {
    question: "Which Emir of Qatar was responsible for major modernization during the late 20th century?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani", "Sheikh Khalifa bin Hamad Al Thani"],
    explanation: "Sheikh Hamad bin Khalifa Al Thani was responsible for the modernization of Qatar in the late 20th century, including the development of infrastructure, education, and healthcare."
  },
  {
    question: "Who was the Emir of Qatar during the Gulf War in 1990-1991?",
    correct: "Sheikh Khalifa bin Hamad Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Hamad bin Khalifa Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Khalifa bin Hamad Al Thani was Emir during the Gulf War, and Qatar supported the coalition forces."
  },
  {
    question: "Which Emir of Qatar introduced a new constitution in 2005?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Khalifa bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "In 2005, Sheikh Hamad bin Khalifa Al Thani introduced a new constitution for Qatar, which provided for a new political system, including the establishment of an elected advisory council."
  },
  {
    question: "Which ruling family does the Emir of Qatar belong to?",
    correct: "Al Thani",
    incorrect: ["Al Nuaimi", "Al Khalifa", "Al Saud"],
    explanation: "The Emir of Qatar belongs to the Al Thani family, which has ruled Qatar since the 19th century."
  },
  {
    question: "Who was the Emir of Qatar during the major investments in global sports?",
    correct: "Sheikh Tamim bin Hamad Al Thani",
    incorrect: ["Sheikh Hamad bin Khalifa Al Thani", "Sheikh Khalifa bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Tamim bin Hamad Al Thani oversaw Qatar's major investments in global sports, including hosting the 2022 FIFA World Cup and investing in sports infrastructure and sponsorships."
  },
  {
    question: "Who served as Qatar’s prime minister from 1996 to 2013?",
    correct: "Sheikh Hamad bin Jassim Al Thani",
    incorrect: ["Sheikh Khalifa bin Hamad Al Thani", "Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Hamad bin Jassim Al Thani served as the Prime Minister of Qatar from 1996 to 2013, playing a key role in shaping Qatar's foreign policy and economic development."
  },
  {
    question: "Which Emir introduced Qatar’s National Vision 2030?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Khalifa bin Hamad Al Thani", "Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Hamad bin Khalifa Al Thani launched Qatar’s National Vision 2030 in 2008, a plan to transform Qatar into an advanced country capable of sustaining its development while ensuring a high standard of living for its people."
  },
  {
    question: "Who succeeded Sheikh Khalifa bin Hamad Al Thani as Emir of Qatar?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani", "Sheikh Abdullah bin Jassim Al Thani"],
    explanation: "Sheikh Hamad bin Khalifa Al Thani succeeded his father, Sheikh Khalifa bin Hamad Al Thani, as Emir of Qatar in 1995, following a coup."
  },
  {
    question: "Who became Emir of Qatar in 1995?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Khalifa bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "Sheikh Hamad bin Khalifa Al Thani staged a coup in 1995 to take power from his father, Sheikh Khalifa bin Hamad Al Thani, and became the Emir."
  },
  {
    question: "Who led Qatar’s diplomatic efforts during the blockade in 2017?",
    correct: "Sheikh Tamim bin Hamad Al Thani",
    incorrect: ["Sheikh Hamad bin Khalifa Al Thani", "Sheikh Khalifa bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani"],
    explanation: "During the 2017 blockade, Sheikh Tamim bin Hamad Al Thani led Qatar’s diplomatic efforts, which included establishing new trade routes and seeking support from international allies."
  },
  {
    question: "Who is the longest-reigning Emir of Qatar?",
    correct: "Sheikh Jassim bin Mohammed Al Thani",
    incorrect: ["Sheikh Khalifa bin Hamad Al Thani", "Sheikh Hamad bin Khalifa Al Thani", "Sheikh Tamim bin Hamad Al Thani"],
    explanation: "Sheikh Jassim bin Mohammed Al Thani ruled from 1878 until his death in 1913, about 35 years."
  },
  {
    question: "Under which Emir was the Al Jazeera news network launched?",
    correct: "Sheikh Hamad bin Khalifa Al Thani",
    incorrect: ["Sheikh Tamim bin Hamad Al Thani", "Sheikh Jassim bin Mohammed Al Thani", "Sheikh Khalifa bin Hamad Al Thani"],
    explanation: "Al Jazeera launched in 1996, early in the reign of Sheikh Hamad bin Khalifa Al Thani."
  }
],
  "time-periods": [
  {
    question: "When was oil discovered in Qatar?",
    correct: "1939",
    incorrect: ["1945", "1925", "1950"],
    explanation: "Oil was discovered in Qatar in 1939, which marked the beginning of its transformation into a major oil-producing nation."
  },
  {
    question: "What was the main trade in Qatar before oil?",
    correct: "Pearling",
    incorrect: ["Fishing", "Agriculture", "Silk Trade"],
    explanation: "Before the discovery of oil, Qatar's economy was primarily based on pearling, with the country known for its high-quality pearls."
  },
  {
    question: "When did Qatar join the United Nations?",
    correct: "1971",
    incorrect: ["1960", "1980", "1990"],
    explanation: "Qatar became a member of the United Nations in 1971, shortly after gaining independence from Britain."
  },
  {
    question: "In what year did Qatar become a member of the Gulf Cooperation Council (GCC)?",
    correct: "1981",
    incorrect: ["1971", "1990", "1985"],
    explanation: "Qatar became a member of the Gulf Cooperation Council (GCC) in 1981, a political and economic alliance with its neighbors."
  },
  {
    question: "When did Qatar establish its first oil refinery?",
    correct: "1959",
    incorrect: ["1945", "1965", "1971"],
    explanation: "Qatar established its first oil refinery in 1959, marking a significant step in its development as an oil-exporting nation."
  },
  {
    question: "In what year did Qatar gain independence from Britain?",
    correct: "1971",
    incorrect: ["1965", "1980", "1950"],
    explanation: "Qatar gained independence from Britain in 1971, officially ending British protection and becoming a sovereign state."
  },
  {
    question: "When did Qatar start its natural gas production?",
    correct: "1991",
    incorrect: ["1985", "1995", "2000"],
    explanation: "Qatar began its large-scale natural gas production in 1991, establishing itself as one of the world's largest exporters of liquefied natural gas (LNG)."
  },
  {
    question: "When did Qatar host the Asian Games?",
    correct: "2006",
    incorrect: ["2002", "1998", "2010"],
    explanation: "Qatar hosted the 15th Asian Games in 2006, a major event that helped boost its sports infrastructure."
  },
  {
    question: "When did Qatar start its first school?",
    correct: "1952",
    incorrect: ["1960", "1945", "1958"],
    explanation: "Qatar's first school was established in 1952, marking the beginning of modern education in the country."
  },
  {
    question: "When was Qatar's National Museum established?",
    correct: "1975",
    incorrect: ["1980", "1990", "1965"],
    explanation: "Qatar's National Museum was established in 1975 to preserve and showcase the nation's history, culture, and heritage."
  },
  {
    question: "When did Qatar establish its airline, Qatar Airways?",
    correct: "1993",
    incorrect: ["1990", "2000", "1985"],
    explanation: "Qatar Airways was established in 1993 and has since become one of the world's leading airlines."
  },
  {
    question: "In which year did Qatar hold the World Cup?",
    correct: "2022",
    incorrect: ["2020", "2021", "2024"],
    explanation: "Qatar hosted the 2022 FIFA World Cup, making history as the first Middle Eastern country to host the tournament."
  },
  {
    question: "In which year did Hamad International Airport open to passengers?",
    correct: "2014",
    incorrect: ["2010", "2018", "2006"],
    explanation: "Hamad International Airport opened in 2014, replacing the old Doha International Airport."
  },
  {
    question: "When did Qatar nationalize its oil industry?",
    correct: "1977",
    incorrect: ["1965", "1985", "1990"],
    explanation: "In 1977, Qatar nationalized its oil industry, taking control of its oil reserves from foreign companies."
  },
  {
    question: "In what year did the Al Jazeera news channel launch?",
    correct: "1996",
    incorrect: ["2000", "1990", "1985"],
    explanation: "Al Jazeera was launched in 1996 and has since become one of the most influential news channels globally."
  }
]
};

export default qatarQuestions;
